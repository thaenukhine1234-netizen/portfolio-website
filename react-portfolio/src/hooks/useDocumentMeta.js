import { useEffect } from "react";

export function useDocumentMeta(title, description, { noindex = false } = {}) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name, content) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    if (description) setMeta("description", description);
    if (noindex) setMeta("robots", "noindex, follow");
  }, [title, description, noindex]);
}
