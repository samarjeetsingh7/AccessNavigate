// Turn off the previous automatic toggle so toolbar clicks reach onClicked.
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: false })
  .catch(error => console.error("Unable to configure the side panel", error));

// The toolbar click invokes the extension on this tab. Open synchronously
// within the user gesture, even when the panel is already visible.
chrome.action.onClicked.addListener(tab => {
  chrome.sidePanel.open({ windowId: tab.windowId })
    .catch(error => console.error("Unable to open AccessNavigate", error));
});

// Reply only to the setup check from our extension.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (sender.id === chrome.runtime.id && message?.type === "M0_CHECK") {
    sendResponse({ ready: true, version: chrome.runtime.getManifest().version });
  }
});
