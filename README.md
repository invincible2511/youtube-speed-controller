# 🎬 YouTube Playback Speed Controller Chrome Extension

A Chrome extension that lets you **control YouTube video playback speed** with:
- A **slider** for smooth speed adjustment.
- Persistent settings saved automatically using `chrome.storage`.
- **Keyboard shortcuts** (`Shift + Alt + ↑` / `Shift + Alt + ↓`) to adjust speed without opening the extension.
- **Dark & Light themes** that adapt to your browser or manual preference.
- **On-screen indicator** showing the current playback speed when changed via shortcut.

---

## 🚀 Features

✅ Adjust video speed using a slider.  
✅ Save your preferred speed (auto-applied next time).  
✅ Keyboard shortcuts for quick speed control.  
✅ Works even when the extension popup is closed.  
✅ On-screen floating display for real-time speed changes.  
✅ Supports both **dark** and **light** themes.

---

## 🧠 How It Works

The extension injects a content script into YouTube pages that:
1. Detects video elements on load.
2. Syncs with stored speed preferences.
3. Listens for global keyboard shortcuts.
4. Updates playback rate and shows a small floating overlay (speed indicator).

