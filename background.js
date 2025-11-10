chrome.commands.onCommand.addListener((command) => {
  if (command === "increase_speed" || command === "decrease_speed") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length === 0) return;
      const tabId = tabs[0].id;
      chrome.tabs.sendMessage(tabId, { command });
    });
  }
});
