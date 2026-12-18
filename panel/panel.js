const byId = id => document.getElementById(id);
const statusLine = byId("status");
const result = byId("result");
const button = byId("check");
let revision = 0;
let tabId;
let windowId;

// Keep the M0 connection check separate from the webpage check.
chrome.runtime.sendMessage({ type: "M0_CHECK" }).then(reply => {
  if (!reply?.ready || reply.version !== chrome.runtime.getManifest().version) {
    throw new Error("Unexpected reply");
  }
  byId("worker").textContent = "Service worker connected · v" + reply.version;
}).catch(() => {
  byId("worker").textContent = "Worker unavailable. Reload the extension and reopen this panel.";
});

function reset(message) {
  revision++;
  tabId = undefined;
  result.hidden = true;
  for (const id of ["pageTitle", "count", "state"]) byId(id).textContent = "";
  statusLine.textContent = message;
  button.disabled = false;
}

const changed = "Page changed. Use the extension icon on this tab, then select Check page.";
chrome.tabs.onActivated.addListener(info => {
  if (info.windowId === windowId) reset(changed);
});
chrome.tabs.onUpdated.addListener((id, change) => {
  if (id === tabId && (change.status === "loading" || change.url)) reset(changed);
});
chrome.tabs.onRemoved.addListener(id => {
  if (id === tabId) reset(changed);
});

async function checkPage() {
  reset("Reading the active page…");
  const request = revision;
  button.disabled = true;
  let stage = "Finding active tab";
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (request !== revision) return;
    if (!Number.isInteger(tab?.id)) return reset("No active page. Open a webpage and try again.");
    tabId = tab.id;
    windowId = tab.windowId;
    if (tab.url && !/^(https?|file):/.test(tab.url)) {
      return reset("This page is restricted. Try Campus Library or a regular website.");
    }

    if (tab.url?.startsWith("file:")) {
      stage = "Checking local file access";
      const allowed = await chrome.extension.isAllowedFileSchemeAccess();
      if (request !== revision) return;
      if (!allowed) return reset("Chrome reports file access is off. Enable Allow access to file URLs, reload the file and use the toolbar icon.");
    }
    stage = "Running content.js";
    // Inject only our packaged script into the main frame of this specific tab.
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"]
    });
    if (request !== revision) return;
    stage = "Confirming active tab";
    const [current] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (request !== revision) return;
    if (current?.id !== tab.id) return reset(changed);
    const data = injection?.result;
    if (!Number.isInteger(data?.count) || typeof data.title !== "string") {
      return reset("No page information returned. Reload the webpage and retry.");
    }

    // Page titles are untrusted text. Never interpret them as HTML.
    byId("pageTitle").textContent = data.title;
    byId("count").textContent = String(data.count);
    byId("state").textContent = data.state;
    result.hidden = false;
    statusLine.textContent = "Connected — DOM access available. " + data.count + " elements.";
    button.disabled = false;
  } catch (error) {
    if (request !== revision) return;
    // Keep private paths and addresses out of error screenshots.
    const reason = String(error?.message || error)
      .replace(/(?:file|https?):\/\/[^"'\s]+/gi, "[address]");
    let hint = "";
    if (/could not load|failed to load|not found/i.test(reason)) {
      hint = " Check that content.js is beside manifest.json and reload AccessNavigate.";
    } else if (stage === "Running content.js") {
      hint = " Click the AccessNavigate toolbar icon on the target page, then try Check page again.";
    }
    reset(stage + " failed. " + reason + hint);
  }
}

button.addEventListener("click", checkPage);
