# Shoo Monsters

Hides YouTube videos that aren't suitable for children. Parents choose what must not appear, such as monsters, horror or violence. Everything else stays.

| Where | What you use | Folder |
|---|---|---|
| Computer | Chrome or Edge extension | main folder |
| Android, iPhone, tablet | Installable web app | `app/` |
| Samsung TV | TizenBrew module | `tv/` |

All three have been tested with sample data, not yet on real phones, a real TV or a signed-in YouTube account.

## What it filters

- Ready-made categories: monsters, horror, internet horror characters, violence, Halloween, scary clickbait, "brainrot", odd videos and videos made with AI. The last three are off by default.
- Your own words, channels and exceptions.
- In the phone app, parents can also search YouTube and pick videos for the kids' Home screen. Picked videos show even if the filter would hide them.
- The phone app has a daily viewing limit. When the time is over, videos stop until the next day, unless a parent adds more time with the PIN.
- Titles in every list, plus descriptions and tags. The extension and the TV module check descriptions and tags when a video is opened.

The built-in words are mostly Romanian and English. Settings are separate on each device.

## Install

### Computer

Needs Chrome or Edge 114 or newer.

1. Download this project (**Code > Download ZIP**) and unzip it into a folder you will keep.
2. Open `chrome://extensions` or `edge://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that contains `manifest.json`.
4. Open the extension's **Settings**, set a parent PIN, then reload YouTube.

### Phone or tablet

Needs iOS 16.4 or newer on iPhone and iPad.

1. In your public copy of this repository, open **Settings > Pages**, choose **Deploy from a branch**, your main branch and **/ (root)**.
2. On the phone, open `https://your-github-name.github.io/your-repository/app/`.
3. Add it to the Home Screen: from the Chrome menu on Android, or from **Share** in Safari on iPhone.
4. Open it from its icon and follow the setup. You need a free YouTube Data API key; the app shows how to get one.

To set up a second phone, use **Parents > Settings > Set up another phone**.

To stop every phone from asking for the key, put it in `app/config.js`. That file is public, so first limit the key in Google Cloud to your website and to YouTube Data API v3.

### Samsung TV

Needs a 2017 or newer TV, a computer on the same network and a public copy of this repository.

1. On the TV, open **Apps**, enter `12345`, turn on **Developer mode** and enter your computer's IP address as **Host PC IP**. Restart the TV.
2. On the computer, run [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest). Newer TVs ask for a Samsung account.
3. On the TV, change **Host PC IP** to `127.0.0.1` and restart it again.
4. In TizenBrew, press the green button, choose **Add GitHub module** and enter `your-github-name/your-repository`.
5. Start **Shoo Monsters**, then lock the official YouTube app with the TV's PIN.

To change the TV filter, edit `SETTINGS` at the top of `tv/userScript.js`, increase `version` in `package.json` and push. The TV can take up to a day to update.

TizenBrew is an independent project, not made by Samsung or YouTube.

## Filter words

| You type | What it hides |
|---|---|
| `spider` | spider, spiders, spiderweb |
| `"gun"` | only that exact word |
| `siren head` | the whole phrase |
| `👻` | any title with that emoji |

On computers and phones, many common words work in both Romanian and English: `vrăjitoare` also hides `witch`, and the other way round. Words in quotes are not translated. The list is `DICTIONARY` in `core.js`. On the TV, add both words.

Accents and capital letters don't matter. Words of up to 3 letters always match exactly.

## Limitations

- It reads text, not images. A video with no hint in its title, description or tags gets through.
- AI videos are found only when their title, description or tags say so. YouTube's own AI label isn't available to apps.
- It sometimes hides good videos. In the extension, allow them under **What was hidden**; in the phone app, under **Hidden by the filter**. On the TV, add an exception.
- The official YouTube apps can't be filtered. Children need to use the browser with the extension, the phone app or the TV module.
- The phone app can show ads, even with YouTube Premium.
- The phone app stops the player's links from opening YouTube. YouTube's developer policies don't allow blocking these links, so this is meant for private family use, not for a published app. To change it, remove the `sandbox` line in `app/app.js`.
- The viewing limit counts only time in this app, separately on each device. App pinning on Android or Guided Access on iPhone keeps children from opening other apps.
- **Time and stars** (Parents) shows how long videos were watched and the app was open, by day and by hour. It stays on that device for 60 days. A day under the limit wins a star, and a few stars win a prize chosen by the parent. A break (for a grounded child) stops videos; those days win no star and cost none.
- **What do you like?** in the phone app lets a child choose up to 5 of 171 hobbies (`app/hobbies.js`). Home then opens with a mix of videos about them. A hobby hidden by one of your words is not offered. Each chosen hobby uses one or two searches every 3 days.
- **How are you feeling?** in the phone app picks videos by mood: movement when full of energy, one minute of slow breathing and then quiet songs when upset, drawing and crafts when playful, stories and science when calm, lullabies when sleepy. The choices follow these findings, as suggestions and not as medical advice: [one minute of guided slow breathing lowers arousal in young children](https://ed.stanford.edu/node/16428), [movement breaks help preschoolers' self-regulation](https://pmc.ncbi.nlm.nih.gov/articles/PMC7764645), [using devices often to calm upset 3 to 5 year-olds goes together with stronger reactions later](https://jamanetwork.com/journals/jamapediatrics/fullarticle/2799042), and [evening screens go together with sleep problems](https://pmc.ncbi.nlm.nih.gov/articles/PMC3124101).
- When the viewing time is over, the last video may finish if it ends within 10 minutes, and children no longer see a countdown. [Stopping at a natural end goes more smoothly than a two-minute warning](https://www.washington.edu/news/2016/05/05/two-minute-warnings-make-kids-screen-time-tantrums-worse/). You can turn this off under Viewing time.
- The **Channels** list in the phone app (`app/channels.js`) is a hand-picked selection, not every children's channel on YouTube. Ages come from Common Sense Media, or Care.com where it has none; the app says when an age is our own estimate. Videos from these channels still go through the filter. Opening a channel doesn't use up a search.
- The phone app is limited to 100 searches a day per key, shared by all your phones. Each phone uses one per topic every day it is opened, and the rest are for new searches. Scrolling loads more from the same channels and uses a search only when those run out. Shorts and live streams are left out.
- The PIN protects the settings only. The extension can still be removed from the browser.
- Changes made by YouTube can break the filter.

It does not replace adult supervision.

## Privacy

There is no tracking or analytics, and nothing is sent to the author. Settings stay on the device. Videos and their details come directly from YouTube and Google.

## For developers

Plain JavaScript, with no dependencies or build step. The word lists are in `CATEGORIES` in `core.js`, used by the extension and the phone app, and in `LISTS` in `tv/userScript.js`. Keep the two in step. After changing the phone app or `core.js`, raise the `v=` numbers in `app/index.html` so phones load the new files.

Independent project, not affiliated with YouTube, Google or Samsung.
