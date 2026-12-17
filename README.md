# Juice Rush

A landscape fruit-slicing roguelite. Slice fresh fruit, parry bombs, beat the Rot.

## Play fullscreen on iPhone
1. Open the game's GitHub Pages address in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Launch it from the new icon. It opens without the Safari bar and works offline.

On Android (Chrome), tap **Install app** on the title screen or use the menu's **Install app**.

## Files
- `src/game.html`: the game. Edit this file.
- `tools/build_pwa.py`: builds `index.html` and `sw.js` (the installable app) from `src/game.html`. Run `python3 tools/build_pwa.py` after every change.
- `manifest.webmanifest`, `icons/`, `fonts/`: app name, icons and the bundled fonts.
- `tools/make_icons.js`: regenerates the icons (needs Playwright).

Fonts: Lilita One and Nunito, both under the SIL Open Font License.
