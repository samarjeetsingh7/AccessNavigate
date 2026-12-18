// Chrome returns the final expression to the side panel. No persistent listeners.
(() => ({
  title: document.title.trim() || "Untitled page",
  count: document.getElementsByTagName("*").length,
  state: document.readyState
}))();
