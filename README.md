# youtube-speed-controller

A Chrome extension (Manifest V3) that sets YouTube playback speed from a popup slider or keyboard shortcuts, remembers the last speed, and reapplies it as you move between videos.

## What it does

- Popup slider from 0.25x to 4x in 0.25 steps. The change applies to the current video immediately.
- Keyboard shortcuts `Alt+Shift+Up` and `Alt+Shift+Down` change the speed by 0.25x without opening the popup.
- Shows a short on-video overlay with the new speed.
- Saves the speed in `chrome.storage.sync` and reapplies it to new videos, including YouTube's in-page navigation.
- Light or dark popup, toggled manually.

## How it works

```
manifest.json
  |-- background.js  (service worker)  chrome.commands -> chrome.tabs.sendMessage(active YouTube tab)
  |                                    on "Receiving end does not exist": inject content.js, retry once
  |-- content.js     (on *.youtube.com) sets video.playbackRate, shows overlay,
  |                                     reapplies saved speed on URL change and on new <video> elements
  `-- popup.html/js                     slider -> sendMessage({action: "setSpeed"}); theme toggle
                          \
                           chrome.storage.sync { speed, theme }
```

Permissions: `storage`, `scripting`, `activeTab`. The content script matches only `*://*.youtube.com/*`.

## Getting started

There is no build step.

1. Clone the repo.
2. Open `chrome://extensions`, turn on Developer mode, click **Load unpacked** and select the repo folder.
3. Open a YouTube video and use the toolbar popup or the shortcuts.

To change the shortcuts, go to `chrome://extensions/shortcuts`.

## Design notes

- **Shortcuts handled in the service worker.** `chrome.commands` fire even when the popup is closed. The worker forwards the command to the tab. If the content script is missing (for example, a tab opened before the extension was installed or updated), it injects `content.js` with `chrome.scripting` and retries once, instead of failing silently.
- **Handling YouTube's single-page navigation.** YouTube swaps videos without a full page load, so the content script watches for URL changes (reapplying after 1.5 s) and for newly inserted `<video>` elements, which it marks with `data-speedHandled` so each is handled once.
- **One global preference, synced.** Speed is stored in `chrome.storage.sync`, so it follows the user across Chrome installs signed in to the same profile. There is no per-channel or per-video speed.
- **Small permission set.** `activeTab` plus a youtube.com-only content script, with no broad host permissions.

## Limitations / next steps

- Targets the first `<video>` on the page (`document.querySelector("video")`).
- The popup sends to whatever tab is active, without checking that it is YouTube.
- The popup does not update if the speed changes by shortcut while it is open.
- The 1.5 s reapply delay after navigation is a heuristic. Listening for the video's `loadedmetadata` event would be more reliable.
- The theme does not follow the system light or dark setting.
