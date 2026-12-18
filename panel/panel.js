const statusLine = document.getElementById("status");
const checkButton = document.getElementById("check");

async function checkSetup() {
  statusLine.textContent = "Checking the service worker…";
  try {
    const reply = await chrome.runtime.sendMessage({ type: "M0_CHECK" });
    if (!reply?.ready || reply.version !== chrome.runtime.getManifest().version) {
      throw new Error("Unexpected reply");
    }
    statusLine.textContent = "M0 ready — service worker connected. Version " + reply.version;
  } catch {
    statusLine.textContent = "Connection failed. Reload AccessNavigate in chrome://extensions and reopen the panel.";
  }
}

checkButton.addEventListener("click", checkSetup);
checkSetup();
