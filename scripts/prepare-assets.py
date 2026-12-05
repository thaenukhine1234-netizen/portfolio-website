#!/usr/bin/env python3
"""
Builds the optimised web assets used by the portfolio from the original
"resume and photos" and "Badges and Certificates" folders.

Usage:
    python3 scripts/prepare-assets.py

Requires: Pillow, PyMuPDF (fitz).
"""

from __future__ import annotations

import shutil
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PHOTOS = ROOT / "resume and photos"
CERTS = ROOT / "Badges and Certificates"

IMG = ROOT / "assets" / "images"
GALLERY = IMG / "gallery"
BADGES = IMG / "badges"
PREVIEWS = IMG / "certificates"
FILES = ROOT / "assets" / "files"
CERT_FILES = FILES / "certificates"

for folder in (IMG, GALLERY, BADGES, PREVIEWS, FILES, CERT_FILES):
    folder.mkdir(parents=True, exist_ok=True)


def open_rgb(path: Path) -> Image.Image:
    image = Image.open(path)
    image = ImageOps.exif_transpose(image)
    if image.mode in ("RGBA", "LA", "P"):
        background = Image.new("RGB", image.size, (255, 255, 255))
        background.paste(image.convert("RGBA"), mask=image.convert("RGBA").split()[-1])
        return background
    return image.convert("RGB")


def save_webp(image: Image.Image, destination: Path, max_width: int, quality: int = 82) -> None:
    if image.width > max_width:
        height = round(image.height * max_width / image.width)
        image = image.resize((max_width, height), Image.LANCZOS)
    image.save(destination, "WEBP", quality=quality, method=6)
    print(f"  {destination.relative_to(ROOT)}  {image.width}x{image.height}")


def save_square_webp(image: Image.Image, destination: Path, size: int = 520) -> None:
    image = ImageOps.contain(image, (size, size), Image.LANCZOS)
    image.save(destination, "WEBP", quality=88, method=6)
    print(f"  {destination.relative_to(ROOT)}  {image.width}x{image.height}")


# --------------------------------------------------------------------------
# Portrait + gallery
# --------------------------------------------------------------------------
print("Portrait")
portrait = open_rgb(PHOTOS / "Dr. Thae Nu Khine 1.JPEG")
save_webp(portrait, IMG / "portrait-1600.webp", 1600, 84)
save_webp(portrait, IMG / "portrait-900.webp", 900, 82)

print("Gallery")
gallery_sources = [
    ("Digital initiative launch for PAC and FP among GPs.jpeg", "digital-initiative-launch", "Launch of a digital initiative for post-abortion care and family planning among general practitioners", "work"),
    ("Africa workshop.JPG", "africa-workshop", "Regional workshop in Africa", "work"),
    ("Zambia Field Visit.JPG", "zambia-field-visit", "Field visit in Zambia", "work"),
    ("Zambia Field Visit2.JPG", "zambia-field-visit-2", "Community visit in Zambia", "work"),
    ("Service provision.JPG", "service-provision", "Service provision in the community", "work"),
    ("rural women.JPG", "rural-women", "Reaching rural women", "impact"),
    ("women empowerment.JPG", "women-empowerment", "Women's empowerment in practice", "impact"),
    ("empowering choices.JPG", "empowering-choices", "Empowering choices", "impact"),
    ("inspiring girl.JPG", "inspiring-girl", "Inspiring the next generation", "impact"),
    ("Graduate.JPG", "graduate", "Graduation — University of Medicine 2, Yangon", "life"),
    ("burmese attire.JPG", "burmese-attire", "Roots and heritage", "life"),
    ("ethnic.JPG", "ethnic", "Celebrating ethnic diversity", "life"),
    ("nature lover.JPG", "nature-lover", "A nature lover", "life"),
    ("art creator.jpg", "art-creator", "Art and creativity", "life"),
    ("digital print.JPG", "digital-print", "Digital print", "life"),
    ("creative mindset.JPG", "creative-mindset", "A creative mindset", "life"),
    ("break the boundary.jpg", "break-the-boundary", "Breaking boundaries", "life"),
    ("transformative leadership.jpg", "transformative-leadership", "Transformative leadership", "life"),
]

for source, slug, caption, category in gallery_sources:
    image = open_rgb(PHOTOS / source)
    save_webp(image, GALLERY / f"{slug}.webp", 1400, 82)
    save_webp(image, GALLERY / f"{slug}-thumb.webp", 700, 76)

print("Core values")
save_webp(open_rgb(PHOTOS / "leadership.jpg"), IMG / "values-leadership.webp", 1400, 82)

print("Campaign thumbnails")
CAMPAIGNS = IMG / "campaigns"
CAMPAIGNS.mkdir(parents=True, exist_ok=True)
campaign_sources = {
    "Every stage of women.jpg": "every-stage-of-women",
    "PAC.jpg": "pac",
    "Mhealth_DEI.jpg": "mhealth-dei",
    "Spread your wings.JPG": "spread-your-wings",
    "Cervical Cancer.jpg": "cervical-cancer",
    "Digital initiative launch for PAC and FP among GPs.jpeg": "digital-initiative-pac-fp",
}
for source, slug in campaign_sources.items():
    save_webp(open_rgb(PHOTOS / source), CAMPAIGNS / f"{slug}.webp", 1400, 82)

# Keep captions in a tiny manifest so the HTML and the script cannot drift apart.
import json

gallery_manifest = [
    {"src": f"assets/images/gallery/{slug}.webp", "thumb": f"assets/images/gallery/{slug}-thumb.webp", "caption": caption, "category": category}
    for _, slug, caption, category in gallery_sources
]
(ROOT / "scripts" / "gallery.json").write_text(json.dumps(gallery_manifest, indent=2) + "\n")

# --------------------------------------------------------------------------
# Badges
# --------------------------------------------------------------------------
print("Badges")
badge_sources = {
    "google-ai-professional-certificate.png": "google-ai-professional-certificate",
    "google-ai-for-app-building.png": "google-ai-app-building",
    "google-ai-for-data-analysis.png": "google-ai-data-analysis",
    "google-ai-for-content-creation.png": "google-ai-content-creation",
    "google-ai-for-writing-and-communicating.png": "google-ai-writing-communicating",
    "google-ai-for-brainstorming-and-planning.1.png": "google-ai-brainstorming-planning",
    "google-ai-fundamentals.png": "google-ai-fundamentals",
    "google-ai-essentials.png": "google-ai-essentials",
    "hmm_innovation_and_creativity_badge.png": "innovation-creativity-badge",
}
for source, slug in badge_sources.items():
    image = Image.open(CERTS / source).convert("RGBA")
    save_square_webp(image, BADGES / f"{slug}.webp")

# --------------------------------------------------------------------------
# Certificate previews rendered from the PDFs (and the one JPG certificate)
# --------------------------------------------------------------------------
print("Certificate previews")


def pdf_preview(source: Path, slug: str) -> None:
    document = fitz.open(source)
    page = document[0]
    pixmap = page.get_pixmap(matrix=fitz.Matrix(1.6, 1.6), alpha=False)
    image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
    save_webp(image, PREVIEWS / f"{slug}.webp", 1100, 82)
    document.close()


def image_preview(source: Path, slug: str) -> None:
    save_webp(open_rgb(source), PREVIEWS / f"{slug}.webp", 1100, 84)


certificate_previews = {
    "Thae Nu Khine.pdf": "ai-for-msme",
    "DEI at MSI_Completion certificate.pdf": "dei-at-msi",
    "Coursera _ Online Courses & Credentials From Top Educators.pdf": "foundations-data",
    "FAB Training for Contact Center Staff_Completion certificate.pdf": "value-based-selling",
    "certificate_UNDP_Women Entrepreneurship.pdf": "women-entrepreneurship",
    "innovation_and_creativity.pdf": "innovation-creativity",
    "Certificate_Mobile First Fundamentals Learn new skills to build your brand or business.pdf": "mobile-first-fundamentals",
    "IRC practicalmarketanalysis EN_Certificate of Completion.pdf": "market-analysis",
    "Digital marketing certificate.pdf": "digital-garage",
}
for source, slug in certificate_previews.items():
    pdf_preview(CERTS / source, slug)

image_preview(CERTS / "Thae Nu Khine.png", "mmdt-build-a-real-product-with-ai")

meta_certificate = open_rgb(CERTS / "Meta certificate- foundation of marketing analytics.jpg")
save_webp(meta_certificate, PREVIEWS / "marketing-analytics-foundation.webp", 1100, 84)

# --------------------------------------------------------------------------
# Downloadable PDFs
# --------------------------------------------------------------------------
print("Downloadable files")
shutil.copy2(PHOTOS / "DrThaeNuKhineResume.pdf", FILES / "Dr-Thae-Nu-Khine-CV.pdf")

certificate_files = {
    "Thae Nu Khine.pdf": "ai-for-msme.pdf",
    "DEI at MSI_Completion certificate.pdf": "dei-at-msi.pdf",
    "Coursera _ Online Courses & Credentials From Top Educators.pdf": "foundations-data.pdf",
    "FAB Training for Contact Center Staff_Completion certificate.pdf": "value-based-selling.pdf",
    "certificate_UNDP_Women Entrepreneurship.pdf": "women-entrepreneurship.pdf",
    "innovation_and_creativity.pdf": "innovation-creativity.pdf",
    "Certificate_Mobile First Fundamentals Learn new skills to build your brand or business.pdf": "mobile-first-fundamentals.pdf",
    "IRC practicalmarketanalysis EN_Certificate of Completion.pdf": "market-analysis.pdf",
    "Digital marketing certificate.pdf": "digital-garage.pdf",
    "GoogleAIProfessionalCertificate_Badge20260606-31-c7auaa.pdf": "google-ai-professional-certificate.pdf",
    "GoogleAIforAppBuilding_Badge20260606-31-8ovikw.pdf": "google-ai-app-building.pdf",
    "GoogleAIforDataAnalysis_Badge20260531-32-3di3eh.pdf": "google-ai-data-analysis.pdf",
    "GoogleAIforContentCreation_Badge20260531-31-e57tkd.pdf": "google-ai-content-creation.pdf",
    "GoogleAIforWritingandCommunicating_Badge20260530-31-zcdwd8.pdf": "google-ai-writing-communicating.pdf",
    "GoogleAIforBrainstormingandPlanning_Badge20260524-31-4pfv7l.pdf": "google-ai-brainstorming-planning.pdf",
    "GoogleAIFundamentals_Badge20260524-31-w1xuei.pdf": "google-ai-fundamentals.pdf",
    "GoogleAIEssentials_Badge20240903-8-t9wjen.pdf": "google-ai-essentials.pdf",
}
for source, destination in certificate_files.items():
    shutil.copy2(CERTS / source, CERT_FILES / destination)

# --------------------------------------------------------------------------
# Social share image + favicon
# --------------------------------------------------------------------------
print("Social image")
og = Image.new("RGB", (1200, 630), (247, 243, 234))
photo = Image.open(IMG / "portrait-1600.webp").convert("RGB")
photo = ImageOps.fit(photo, (1200, 630), Image.LANCZOS)
# Darken the photo so the type stays legible.
overlay = Image.new("RGBA", og.size, (10, 39, 29, 0))
draw = ImageDraw.Draw(overlay)
for x in range(1200):
    alpha = int(232 * (1 - x / 1200) ** 0.55)
    draw.line([(x, 0), (x, 630)], fill=(12, 46, 33, alpha))
og = Image.alpha_composite(photo.convert("RGBA"), overlay).convert("RGB")

draw = ImageDraw.Draw(og)
try:
    serif = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia.ttf", 78)
    serif_small = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia Italic.ttf", 34)
    sans = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 26)
    sans_bold = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 24)
except OSError:
    serif = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia.ttf", 78)
    serif_small = serif
    sans = serif
    sans_bold = serif

draw.rectangle([(72, 78), (128, 84)], fill=(201, 162, 39))
draw.text((72, 112), "Dr. Thae Nu Khine", font=serif, fill=(250, 247, 240))
draw.text((72, 214), "Healthcare marketing, business intelligence", font=serif_small, fill=(233, 224, 205))
draw.text((72, 256), "and AI transformation.", font=serif_small, fill=(233, 224, 205))
draw.text((72, 508), "YANGON, MYANMAR  ·  OPEN TO GLOBAL COLLABORATIONS", font=sans_bold, fill=(201, 162, 39))
og.save(IMG / "og-image.jpg", "JPEG", quality=88, optimize=True)
print("  assets/images/og-image.jpg  1200x630")

print("\nDone.")
