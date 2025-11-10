async function setSpeed(rate) {
  const video = document.querySelector("video");
  if (video) {
    video.playbackRate = rate;
    showOverlay(rate);
  }
}

function showOverlay(rate) {
  let overlay = document.getElementById("yt-speed-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "yt-speed-overlay";
    overlay.style.position = "fixed";
    overlay.style.top = "50%";
    overlay.style.left = "50%";
    overlay.style.transform = "translate(-50%, -50%)";
    overlay.style.background = "rgba(0,0,0,0.7)";
    overlay.style.color = "#fff";
    overlay.style.fontSize = "28px";
    overlay.style.fontWeight = "bold";
    overlay.style.padding = "12px 20px";
    overlay.style.borderRadius = "12px";
    overlay.style.zIndex = "999999";
    overlay.style.opacity = "0";
    overlay.style.transition = "opacity 0.3s";
    document.body.appendChild(overlay);
  }

  overlay.textContent = `${rate.toFixed(2)}x`;
  overlay.style.opacity = "1";
  clearTimeout(overlay.fadeTimeout);
  overlay.fadeTimeout = setTimeout(() => {
    overlay.style.opacity = "0";
  }, 1000);
}

// Adjust speed via command
async function adjustSpeed(command) {
  const video = document.querySelector("video");
  if (!video) return;

  const { speed } = await chrome.storage.sync.get("speed");
  let newSpeed = speed || video.playbackRate || 1;

  if (command === "increase_speed") newSpeed = Math.min(newSpeed + 0.25, 4);
  else if (command === "decrease_speed")
    newSpeed = Math.max(newSpeed - 0.25, 0.25);

  await chrome.storage.sync.set({ speed: newSpeed });
  setSpeed(newSpeed);
}

// Listen for commands and messages
chrome.runtime.onMessage.addListener((message) => {
  if (
    message.command === "increase_speed" ||
    message.command === "decrease_speed"
  ) {
    adjustSpeed(message.command);
  } else if (message.action === "setSpeed") {
    setSpeed(message.value);
    chrome.storage.sync.set({ speed: message.value });
  }
});

// Apply saved speed on load
async function applySavedSpeed() {
  const { speed } = await chrome.storage.sync.get("speed");
  if (speed) setSpeed(speed);
}
applySavedSpeed();
