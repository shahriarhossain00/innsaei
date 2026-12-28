const hiddenPages = new Set([
  "/ingredients",
  "/articles",
  "/blogs",
]);

export function isPageVisible(href) {
  return !hiddenPages.has(href);
}
