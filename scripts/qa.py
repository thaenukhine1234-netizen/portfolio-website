#!/usr/bin/env python3
"""Quick headless-Chrome smoke test for the static site."""
import json
import os
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = os.environ.get(
    "CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
)

DIAG_SCRIPT = r"""
<script>
window.addEventListener('load', function () {
  setTimeout(function () {
    var result = {};
    result.title = document.title;
    result.viewport = { w: window.innerWidth, h: window.innerHeight };
    result.scrollWidth = document.documentElement.scrollWidth;
    result.overflow = document.documentElement.scrollWidth - window.innerWidth;
    result.errors = window.__errors || [];
    result.brokenImages = Array.from(document.images)
      .filter(function (i) { return i.complete && i.naturalWidth === 0; })
      .map(function (i) { return i.getAttribute('src'); });
    result.imagesWithoutAlt = Array.from(document.images)
      .filter(function (i) { return !i.hasAttribute('alt'); }).length;
    var h1 = document.querySelector('h1');
    result.h1 = h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : null;
    result.font = h1 ? getComputedStyle(h1).fontFamily : null;
    result.bodyBg = getComputedStyle(document.body).backgroundColor;
    result.reveals = {
      total: document.querySelectorAll('.reveal').length,
      visible: document.querySelectorAll('.reveal.is-visible').length
    };
    var menu = document.querySelector('#mobile-menu');
    var toggle = document.querySelector('#menu-toggle');
    var menuResult = { supported: !!menu && !!toggle };
    if (menu && toggle) {
      toggle.click();
      menuResult.opens = !menu.classList.contains('hidden');
      var close = document.querySelector('#menu-close');
      if (close) close.click();
      menuResult.closes = menu.classList.contains('hidden');
    }
    result.menu = menuResult;

    var item = document.querySelector('.gallery-item');
    var dialog = document.querySelector('#lightbox');
    var lbResult = { supported: !!item && !!dialog };
    if (item && dialog) {
      item.click();
      lbResult.opens = !!dialog.open;
      lbResult.src = (document.querySelector('#lightbox-image') || {}).getAttribute
        ? document.querySelector('#lightbox-image').getAttribute('src') : null;
      var closeLb = document.querySelector('#lightbox-close');
      if (closeLb) closeLb.click();
      lbResult.closes = !dialog.open;
    }
    result.lightbox = lbResult;

    var more = document.querySelector('#gallery-more');
    if (more) {
      more.click();
      result.galleryMore = {
        hiddenExtras: document.querySelectorAll('.gallery-extra.is-hidden').length,
        buttonHidden: more.classList.contains('is-hidden')
      };
    }

    var grid = document.querySelector('#credentials-grid');
    if (grid) {
      var cards = document.querySelectorAll('.credential-card');
      var visible = Array.from(cards).filter(function (c) { return !c.classList.contains('is-hidden'); }).length;
      var filterData = document.querySelector('[data-filter="data"]');
      if (filterData) filterData.click();
      var afterFilter = Array.from(cards).filter(function (c) { return !c.classList.contains('is-hidden'); }).length;
      var search = document.querySelector('#credential-search');
      if (search) {
        search.value = 'google';
        search.dispatchEvent(new Event('input', { bubbles: true }));
      }
      var afterSearch = Array.from(cards).filter(function (c) { return !c.classList.contains('is-hidden'); }).length;
      var clear = document.querySelector('#clear-filters');
      if (clear) clear.click();
      var afterClear = Array.from(cards).filter(function (c) { return !c.classList.contains('is-hidden'); }).length;
      result.credentials = {
        total: cards.length,
        initialVisible: visible,
        dataFilterVisible: afterFilter,
        dataSearchVisible: afterSearch,
        afterClear: afterClear,
        countLabel: (document.querySelector('#credential-count') || {}).textContent,
        emptyVisible: !(document.querySelector('#credentials-empty') || {}).classList.contains('is-hidden')
      };
    }

    var first = document.createElement('pre');
    first.id = '__diag';
    first.textContent = JSON.stringify(result);
    document.body.appendChild(first);
  }, 900);
});
</script>
"""

ERROR_SCRIPT = r"""
<script>
window.__errors = [];
window.addEventListener('error', function (e) { window.__errors.push(String(e.message || e)); });
window.addEventListener('unhandledrejection', function (e) { window.__errors.push('promise: ' + String(e.reason)); });
(function () { var original = console.error; console.error = function () { window.__errors.push(Array.prototype.join.call(arguments, ' ')); original.apply(console, arguments); }; })();
</script>
"""


class DiagParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_diag = False
        self.data = []

    def handle_starttag(self, tag, attrs):
        if tag == "pre" and dict(attrs).get("id") == "__diag":
            self.in_diag = True

    def handle_endtag(self, tag):
        if tag == "pre" and self.in_diag:
            self.in_diag = False

    def handle_data(self, data):
        if self.in_diag:
            self.data.append(data)


def run(page, width, height, label):
    source = (ROOT / page).read_text()
    source = source.replace("<head>", "<head>\n" + ERROR_SCRIPT, 1)
    source = source.replace("</body>", DIAG_SCRIPT + "\n</body>", 1)
    test_file = ROOT / f"__qa_{Path(page).stem}_{width}.html"
    test_file.write_text(source)

    profile = ROOT / f".chrome-qa-{width}"
    command = [
        CHROME,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        f"--user-data-dir={profile}",
        f"--window-size={width},{height}",
        "--hide-scrollbars",
        "--virtual-time-budget=6000",
        "--run-all-compositor-stages-before-draw",
        "--dump-dom",
        test_file.as_uri(),
    ]
    output = subprocess.run(command, capture_output=True, text=True, timeout=120).stdout
    parser = DiagParser()
    parser.feed(output)
    test_file.unlink(missing_ok=True)
    if not parser.data:
        print(f"FAIL {label}: no diagnostics captured")
        print(output[:800])
        return False

    result = json.loads("".join(parser.data))
    print(f"\n=== {label} ({width}x{height}) ===")
    print(json.dumps(result, indent=2))

    ok = True
    if result["overflow"] > 1:
        print(f"!! horizontal overflow: {result['overflow']}px")
        ok = False
    if result["errors"]:
        print(f"!! JS errors: {result['errors']}")
        ok = False
    if result["brokenImages"]:
        print(f"!! broken images: {result['brokenImages']}")
        ok = False
    if result["menu"].get("supported") and not (result["menu"].get("opens") and result["menu"].get("closes")):
        print("!! mobile menu interaction failed")
        ok = False
    if result["lightbox"].get("supported") and not (result["lightbox"].get("opens") and result["lightbox"].get("closes")):
        print("!! lightbox interaction failed")
        ok = False
    if "credentials" in result:
        c = result["credentials"]
        if c["total"] != 19 or c["dataFilterVisible"] != 4 or c["dataSearchVisible"] != 2 or c["afterClear"] != 19:
            print("!! credential filtering produced unexpected counts")
            ok = False
    return ok


def main():
    checks = [
        ("index.html", 1440, 900, "Home desktop"),
        ("index.html", 390, 844, "Home mobile"),
        ("certifications.html", 1440, 900, "Credentials desktop"),
        ("certifications.html", 390, 844, "Credentials mobile"),
        ("404.html", 1440, 900, "404 desktop"),
        ("404.html", 390, 844, "404 mobile"),
    ]
    results = [run(*check) for check in checks]
    for path in ROOT.glob(".chrome-qa-*"):
        subprocess.run(["rm", "-rf", str(path)], check=False)
    print("\n" + ("ALL CHECKS PASSED" if all(results) else "SOME CHECKS FAILED"))
    sys.exit(0 if all(results) else 1)


if __name__ == "__main__":
    main()
