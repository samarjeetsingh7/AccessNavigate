// Chrome opens our panel when the user clicks the toolbar icon.
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true })
  .catch(error => console.error("Unable to configure the side panel", error));

// Reply only to the setup check from our extension.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (sender.id === chrome.runtime.id && message?.type === "M0_CHECK") {
    sendResponse({ ready: true, version: chrome.runtime.getManifest().version });
  }
});
