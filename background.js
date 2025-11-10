async function sendCommandToContent(tabId, command) {
  try {
    await chrome.tabs.sendMessage(tabId, { command });
    return true; // success
  } catch (err) {
    if (err?.message?.includes("Receiving end does not exist")) {
      console.info("Content script not found. Injecting and retrying...");
      await injectContentScript(tabId);
      await chrome.tabs.sendMessage(tabId, { command });
      return true;
    }
    // rethrow unexpected errors
    throw err;
  }
}

async function injectContentScript(tabId) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["content.js"],
    });
  } catch (err) {
    console.error("Content script injection failed.", err);
    throw err; // important for SonarQube: don't swallow it
  }
}

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "increase_speed" && command !== "decrease_speed") return;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url.includes("youtube.com")) return;

  try {
    await sendCommandToContent(tab.id, command);
  } catch (err) {
    console.error("YouTube Speed Controller failed to execute command.", err);
  }
});
