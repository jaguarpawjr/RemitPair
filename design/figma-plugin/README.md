# RemitPair importer for Figma

A small plugin that builds the RemitPair design in your Figma file. It runs only on your computer and makes no network requests.

## Import

You need the **Figma desktop app**. The browser version cannot load a plugin from a manifest file.

1. Open the RemitPair file, or any new design file.
2. In the menu, choose **Plugins → Development → Import plugin from manifest…**
3. Select `manifest.json` in this folder. Keep `code.js` beside it.
4. Choose **Plugins → Development → RemitPair importer**.

Wait for the message at the bottom of the screen. It can take a minute.

## What it creates

| Page | Contents |
|---|---|
| Foundations and components | 15 colour variables, text styles, and the Button, Choice, Badge and Select components |
| Screens | 13 screens: five at desktop size, five at phone size, and three special cases |

Colours on the screens are linked to the variables, and text to the text styles. Buttons, choices, badges and selects are instances of the components.

## Good to know

- It adds to the file and never deletes anything. To run it again, first delete the two pages it made.
- If it stops part-way, delete those pages and run it again.
- Screens keep exact positions. Only the components use auto layout.
- It is a snapshot of the app on 27 December 2026. Later code changes are not included.
