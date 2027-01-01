# Filtru Desene

A Chrome and Edge extension that hides YouTube videos unsuitable for children: monsters, horror, violence, or any other topic a parent chooses. The name is Romanian for "Cartoon Filter".

The usual YouTube feed stays in place. Parents don't have to pick what **may** appear, only what **must not**.

> The interface is in English. The built-in word lists are mostly Romanian and English, with a few words in other languages.

## Features

- **Ready-made categories** that can be switched on or off:

  | Category | Default |
  |---|---|
  | Monsters and creatures | on |
  | Horror and scares | on |
  | Internet horror characters (Siren Head, Huggy Wuggy, FNAF...) | on |
  | Violence, blood, death | on |
  | Halloween, ghosts, skeletons | on |
  | Pranks and scary clickbait | on |
  | "Brainrot" | off |
  | Injections, pregnancy, toilet humor and other odd videos | off |

- **Custom words and blocked channels**, added from the settings page or the extension popup.
- **Exceptions**, such as `monster truck`, for phrases that are fine even though they contain a blocked word.
- **A second check on opening:** the extension also searches the video's description and tags, and stops the video if it finds a match. This covers autoplay too.
- **Blocked searches** when the search text contains a blocked word.
- **Shorts** filtered like everything else, or hidden completely.
- **A log for parents** showing what was hidden and why, with a button to allow a video.
- **A parent PIN** for the settings page.

## Installation

You need Chrome or Edge on a computer, version 114 or newer.

1. Download the project (**Code > Download ZIP**) and unzip it into a folder you will keep.
2. Open `chrome://extensions` (in Edge, `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the folder that contains `manifest.json`.
5. Open **Filtru Desene > Settings** and set a code under **Parent PIN**.
6. Reload any YouTube pages that are already open.

After changing any files, click the reload button on the extension's card, then reload YouTube.

## Writing filter words

| You type | What it hides |
|---|---|
| `spider` | any word that starts this way: spider, spiders, spiderweb |
| `"gun"` | only the exact word |
| `exe` | words of up to 3 letters are always matched exactly |
| `siren head` | the whole phrase |
| `👻` | any title with that emoji |

Accents and capital letters don't matter: `paianjen` and `PĂIANJEN` give the same result. You can add several words at once, separated by commas.

## Limitations

- It reads **text**, not images. A video with monsters but no hint of them in its title, description or tags will get through.
- It can hide good videos too. You can allow those from the log or with an exception.
- It works only on `www.youtube.com`, in the browser where it is installed. It does not work on TVs or in the YouTube apps for phones and tablets.
- The PIN protects the settings, not the browser: the extension can still be removed, and it doesn't run in incognito mode unless you allow it.
- If YouTube changes its page structure, the filter may need an update.

It does not replace adult supervision.

## Privacy

Settings, the log and the PIN (stored as a hash) stay in the browser. The extension has no server, sends no data to its author, and contains no analytics or ads. The only requests it makes go to YouTube, to read the details of the video being opened.

It asks for the `storage` permission and access to `www.youtube.com` pages, nothing else.

## Project structure

| File | Purpose |
|---|---|
| `manifest.json` | extension configuration (Manifest V3) |
| `core.js` | categories, word lists and matching rules |
| `content.js`, `content.css` | filtering of YouTube pages and the blocking screen |
| `options.html`, `options.js` | settings page |
| `popup.html`, `popup.js` | popup opened from the extension icon |
| `ui.css` | styles for the settings page and popup |
| `icons/` | extension icons |

To change the built-in lists, edit `CATEGORIES` in `core.js`. The project has no dependencies and no build step.

---

Independent project, not affiliated with YouTube or Google.
