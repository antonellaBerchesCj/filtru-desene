# Filtru Desene

Hides YouTube videos unsuitable for children: monsters, horror, violence, or any other topic a parent chooses. The name is Romanian for "Cartoon Filter".

It comes in three parts:

- **A Chrome and Edge extension** for computers.
- **An app for Android phones, iPhones and tablets**, installed from a web link. Tested in simulated phone browsers with sample data, not yet on real phones.
- **A Samsung TV module** that runs in [TizenBrew](https://github.com/reisxd/TizenBrew) and filters YouTube's own TV interface. It is new and has been tested only with simulated TV data so far, not on a real TV.

The usual YouTube feed stays in place. Parents don't have to pick what **may** appear, only what **must not**.

> The interface is in English. The built-in word lists are mostly Romanian and English, with a few words in other languages.

## Features of the extension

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

## Installing the extension

You need Chrome or Edge on a computer, version 114 or newer.

1. Download the project (**Code > Download ZIP**) and unzip it into a folder you will keep.
2. Open `chrome://extensions` (in Edge, `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the folder that contains `manifest.json`.
5. Open **Filtru Desene > Settings** and set a code under **Parent PIN**.
6. Reload any YouTube pages that are already open.

After changing any files, click the reload button on the extension's card, then reload YouTube.

## Installing the phone app

The app in `app/` has its own simple screens: colored topic bars and large thumbnails for children, and a PIN-protected settings page for parents. It is a web app, so there is nothing to download from an app store.

1. Make this repository public, then open **Settings > Pages** on GitHub. Choose **Deploy from a branch**, your main branch and **/ (root)**, and save.
2. After a few minutes, open `https://your-github-name.github.io/filtru-desene/app/` on the phone.
3. Install it. On Android, in Chrome: menu, then **Add to Home screen**, then **Install**. On iPhone, in Safari: **Share**, then **Add to Home Screen**.
4. Open the app from its icon and follow the setup. It asks for a free YouTube Data API key and a PIN.
5. For a second phone, use **Parents > Set up another phone** and paste the link there.

Good to know:

- It needs iOS 16.4 or newer on iPhone.
- Google allows 100 free searches a day per key. The app keeps each list for 24 hours to save them.
- Videos play in YouTube's own player, so ads can appear even if you have YouTube Premium. The player also has a link to YouTube. Android's app pinning or the iPhone's Guided Access keeps a child inside the app.
- Shorts and live streams are left out.
- The key is stored only on the phone and is sent only to Google. Don't put it in this repository.

## Installing on a Samsung TV

You need a 2017 or newer Samsung TV, a computer on the same network, and this repository public on GitHub. The official YouTube app can't be modified, so the filter runs in a separate app, TizenBrew, which opens the same YouTube TV interface.

1. On the TV, open **Apps**, enter `12345`, turn **Developer mode** on and enter your computer's IP address as **Host PC IP**. Restart the TV.
2. On the computer, run [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) and choose **Install TizenBrew**. On newer TVs it asks for a Samsung account sign-in to create a certificate.
3. On the TV, change **Host PC IP** to `127.0.0.1` and restart the TV again.
4. Open TizenBrew, press the green button, choose **Add GitHub module** and enter `your-github-name/filtru-desene`.
5. Start **Filtru Desene**. "Filtru Desene is on" appears in the corner for a few seconds.
6. Lock the official YouTube app with the TV's PIN, so children use only the filtered one.

The TV module has no settings screen. To change categories, words, channels or exceptions, edit the `SETTINGS` block at the top of `tv/userScript.js`, increase `version` in `package.json`, and push to GitHub. The TV can take up to a day to pick up the change.

TizenBrew is an independent project, not made by Samsung or YouTube. Use it at your own risk.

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
- The extension works only on `www.youtube.com`, in the browser where it is installed.
- The TV module works only when YouTube is started from TizenBrew, not in the official YouTube app.
- The YouTube apps for phones and tablets can't be filtered. The phone app replaces them.
- The PIN protects the settings, not the browser: the extension can still be removed, and it doesn't run in incognito mode unless you allow it.
- If YouTube changes its page structure, the filter may need an update.

It does not replace adult supervision.

## Privacy

Settings, the log and the PIN (stored as a hash) stay on the device. The project has no server, sends no data to its author, and contains no analytics or ads. Requests go only to YouTube and Google, to find videos, read their details and play them.

The extension asks for the `storage` permission and access to `www.youtube.com` pages, nothing else.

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
| `app/` | the phone app, which also uses `core.js` |
| `package.json` | TizenBrew module description |
| `tv/userScript.js` | the whole TV module, with its settings at the top |

To change the built-in lists, edit `CATEGORIES` in `core.js` and `LISTS` in `tv/userScript.js`. The project has no dependencies and no build step.

---

Independent project, not affiliated with YouTube or Google.
