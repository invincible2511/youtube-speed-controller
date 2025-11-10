const slider = document.getElementById("speed-slider");
const valueDisplay = document.getElementById("speed-value");
const themeToggle = document.getElementById("theme-toggle");

// Load saved speed and theme
chrome.storage.sync.get(["speed", "theme"], (data) => {
  const savedSpeed = data.speed || 1.0;
  slider.value = savedSpeed;
  valueDisplay.textContent = `${savedSpeed}x`;

  const theme = data.theme || "light";
  document.body.dataset.theme = theme;
  themeToggle.checked = theme === "dark";
});

// Update speed on change
slider.addEventListener("input", async () => {
  const speed = parseFloat(slider.value);
  valueDisplay.textContent = `${speed}x`;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { action: "setSpeed", value: speed });
});

// Theme toggle
themeToggle.addEventListener("change", () => {
  const theme = themeToggle.checked ? "dark" : "light";
  document.body.dataset.theme = theme;
  chrome.storage.sync.set({ theme });
});
