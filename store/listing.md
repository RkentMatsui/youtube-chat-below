# Chrome Web Store listing

Text to paste into the Developer Dashboard. Upload `dist/youtube-chat-below-<version>.zip`.

## Store listing tab

**Name** (comes from `manifest.json`)

Chat Below for YouTube

**Summary** (comes from the manifest description, 132 characters max)

Puts the YouTube live chat under the video in fullscreen. Alt+C or the player button toggles it, drag the divider to resize.

**Description**

Chat Below for YouTube stacks the live chat under the video instead of beside it or on top of it.

It is made for vertical monitors and narrow windows, where normal fullscreen leaves the video small and most of the screen black, and for anyone who wants to follow chat without it covering the picture.

How it works
• Press Alt+C on a livestream, or on a replay that has chat. The page goes fullscreen with the video across the top and the chat filling the rest.
• Press Alt+C again, or Esc, to go back to the normal page.
• There is also a button for it in the player controls, next to the settings gear.

Resizing
• Drag the line between the video and the chat to change how much room each one gets.
• The height is remembered for next time.
• Double-click the line to reset it.

Good to know
• Works from both the default view and theater view.
• Does nothing on videos that have no chat.
• Alt+C is ignored while you are typing in the chat box. Click the video first, or use the player button.
• By default the video takes the full width at 16:9, capped at 70% of the screen height.

Privacy
The extension collects nothing and sends nothing anywhere. It needs no account and has no settings page. The only thing it stores is the divider height, kept in your browser.

This extension is not affiliated with or endorsed by YouTube or Google.

**Category**

Tools (alternative: Entertainment)

**Language**

English

**Graphics**

- Store icon: `icons/icon128.png`
- Screenshots (1280x800, in `store/screenshots/`, upload in this order):
  1. `1-chat-below.png`: the chat-below layout on a livestream.
  2. `2-resize-divider.png`: the divider being dragged, showing the blue line.
  3. `3-player-button.png`: the player button in the control bar.

## Privacy practices tab

**Single purpose**

Changes the layout of YouTube watch pages so the live chat is shown below the video in a fullscreen view.

**Permission justification**

The extension requests no permissions. If the dashboard asks about host access for the content script:

The content script runs only on https://www.youtube.com/ pages. It needs this to add the toggle button to the video player and to apply the CSS that repositions the video and the live chat.

**Remote code**

No, the extension does not use remote code. All JavaScript and CSS is included in the package.

**Data usage**

- Tick none of the data categories. The extension does not collect or transmit any user data.
- Tick all three certifications (no selling data, no use unrelated to the single purpose, no use for creditworthiness or lending).

**Privacy policy URL**

Not required when no user data is collected. Leave blank.

## Distribution tab

- Visibility: Public
- Regions: All regions
- Pricing: Free
