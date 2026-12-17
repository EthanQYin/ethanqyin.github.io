// Keep the two slots visible until the preprint and its citation are available.
const reviewLinks = document.querySelector("#yin2027betterreviews > .links");
if (reviewLinks) {
  const placeholder = (label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-sm z-depth-0";
    button.disabled = true;
    button.textContent = label;
    button.style.cssText = "margin-left: 0; padding: .25rem 1rem; border-color: currentColor; opacity: .55; cursor: default";
    return button;
  };

  if (!reviewLinks.querySelector('a[href*="arxiv.org/abs/"]')) {
    reviewLinks.querySelector("a.abstract")?.after(" ", placeholder("arXiv"));
  }
  if (!reviewLinks.querySelector("a.bibtex")) {
    reviewLinks.append(" ", placeholder("Bib"));
  }
}
