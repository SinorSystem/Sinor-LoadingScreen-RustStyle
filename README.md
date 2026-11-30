# sinor-LoadingScreen

A Rust-style loading screen for FiveM.

**Standalone** – works with QBCore, Qbox, ESX or no framework.

## Features
- Rust look: dark corners, warm filter, dark bottom fade
- Background image slideshow
- ⚡ welcome message with the player's name, plus rotating messages
- CONNECTING status that follows the real loading progress
- CANCEL button (disconnects back to the FiveM menu)
- Optional background music (Space = mute/unmute)
- Fades out when the player loads in

## Install
1. Put the `sinor-LoadingScreen` folder in your `resources` folder.
2. Add this to `server.cfg`:
   ```
   ensure sinor-LoadingScreen
   ```
3. Remove any other loading screen.

## Images
Put your images in `html/img/` named `1.jpg` to `5.jpg`.
Using other names or more images? Edit the `images` list in `html/config.js`.
1920x1080 or bigger looks best.

## Music (optional)
Put an mp3 in `html/music/` named `music.mp3`.
No file = no music.

## Notes
- The loading screen closes when the player spawns, or when QBCore / Qbox / ESX loads them in.
  If nothing closes it, it closes on its own 45 seconds after joining.
  You can change that in `client.lua` (`FALLBACK_CLOSE_MS`).