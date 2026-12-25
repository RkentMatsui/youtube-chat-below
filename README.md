# Chat Below for YouTube

Browser extension that puts the YouTube live chat under the video instead of beside it. Made for vertical monitors, where fullscreen leaves the video tiny and most of the screen black.

Press `Alt+C` on a livestream (or a replay with chat) and the page goes fullscreen with the video across the top and the chat filling the rest.

## Install

Chrome, Edge, Brave:

1. Open `chrome://extensions` (`edge://extensions` on Edge)
2. Turn on Developer mode
3. Click "Load unpacked" and pick this folder
4. Reload any YouTube tabs that were already open

## Usage

- `Alt+C` toggles the layout. There is also a button for it in the player controls, left of the settings gear.
- `Esc` or `Alt+C` again goes back to the normal page.
- Drag the line between the video and the chat to resize. The height is remembered. Double-click the line to reset it.
- Works from both default and theater view.
- Does nothing on videos without a chat.

## Notes

- By default the video takes the full width at 16:9, capped at 70% of the screen height.
- `Alt+C` is ignored while the chat box has focus, because the chat is a separate frame. Click the video first, or use the button.
- If YouTube changes its page structure the selectors in `content.css` may need updating.
