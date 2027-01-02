# Shoo Monsters

Hides YouTube videos that aren't suitable for children. Parents choose what must not appear, such as monsters, horror or violence. Everything else stays.

| Where | What you use | Folder |
|---|---|---|
| Computer | Chrome or Edge extension | main folder |
| Android, iPhone, tablet | Installable web app | `app/` |
| Samsung TV | TizenBrew module | `tv/` |

The phone app runs on an iPhone. Most of its features, the extension and the TV module have been tested with sample data only, not on a real TV or a signed-in YouTube account.

## What it filters

- Ready-made categories: monsters, horror, internet horror characters, violence, Halloween, scary clickbait, "brainrot", odd videos and videos made with AI. The last three are off by default.
- Your own words, channels and exceptions.
- Titles in every list, plus descriptions and tags. The extension and the TV module check descriptions and tags when a video is opened.

The built-in words are in English, Romanian, Spanish, Italian, German, French and Hungarian, with a few in Russian. Settings are separate on each device.

## The phone app

The extension and the TV module only filter. The phone app, which also runs in a computer's browser, has more.

### Rules at a glance

| | Children | Parents, with the PIN |
|---|---|---|
| Videos | see only what passes the filter | choose the filter, channels and ages |
| Language of the videos | tap a language on Home: all languages or one of seven | see videos in every language |
| Language of the app | can't change it | choose one of seven |
| Search | can search, results are filtered | can turn searching off |
| Hide | can hide a video or its channel, and undo it for 4 seconds | can hide, choose channels to hide from a list, and bring back anything hidden |
| Age | see the chosen age on Home and videos for it; with no age set, for all ages | enter the ages and correct the age of a video |
| Who is watching | can't change it | choose which children are watching now |
| Viewing time | see a bar with the minutes left, and can stop earlier | set the limit, add 15 minutes or turn the timer off |
| Breaks and bedtime | see when videos come back | set them, end a break or allow tonight |
| Calm mode | see a softer picture | turn it on, change it or reset it |
| Next video | starts by itself, unless calm mode is on | can turn it off |
| Hobbies | from 3 years, choose what they like | hide a hobby by hiding its word |
| Stars and prize | from 3 years, win a star for a day under the limit | choose the prize and give it |
| Grounding | see that they are grounded, for how long, and when it is over | turn it on and off with a switch |
| When I grow up… | from 3 years, videos about jobs | turn the page on or off, keep it open or closed while grounded, look at the videos |
| Classical music | from 3 years, operas, symphonies, ballets and the 25 instruments of the orchestra | turn the page on or off, keep it open or closed while grounded, look at the videos |
| Lullabies | fade out; can turn that off under the video | same |
| Picked for you | see the videos chosen by a parent | add and remove them |
| White noise | shown only with a child under 3 | same |
| Statistics | see stars and the last 7 days as pictures | see all numbers, for this device only |
| Background | light or dark | light, dark or the same as the phone |

When several rules meet, videos stop for the first of these that applies: turned off for under 2, grounded, stopped by the child, time is up, bedtime, break.

A video is shown to children when all of these are true. A video picked by a parent skips them all, unless it was hidden with **Hide**. One allowed by a parent does the same. Videos in **When I grow up…** and **Classical music** have [their own rules](#when-i-grow-up).

1. Nobody hid the video or its channel.
2. Its channel is not switched off, and is checked if it is in the list. In calm mode, channels known as fast are left out.
3. Its title, description and tags have no hidden word.
4. It fits the age of a child who is watching, when an age is set.
5. It is marked "made for kids" on YouTube. This can be turned off. Channels added by a parent and a few listed ones don't need the mark.
6. It is longer than one minute, not live, and can be played outside YouTube.

### For children

- **Which language?** A row of buttons on **For your age** and the tabs after it, such as cartoons and channels, chooses the language of the videos: 🌍 All, English, Română, Italiano, Español, Deutsch, Français and Magyar. All languages is chosen at first. A second tap on the chosen one takes it back. With one language, every topic is searched in that language and the lists, the channels and the child's own searches show only videos in it. The app goes by the channel, by the language set on YouTube and by words in the title. Videos without words stay, and those with an unknown language come last. There are few channels in Hungarian, German, French and Italian, so most videos in these come from searches. Lists for each language are kept for 3 days to save searches.
- **Channels:** children's channels grouped by kind, such as songs, stories and science. Each has a short description and a recommended age, and the list can be narrowed by age. Opening a channel doesn't use up a search.
- **Documentaries:** mini documentaries and facts, by theme: animals, ocean, dinosaurs, space, Earth and nature, history, the human body, how things work. Each theme joins a search with fitting videos from the science and history channels in the list, and is kept for 3 days. From channels about many things, only videos with a fitting title are taken. Six Romanian films chosen by hand come first. Horrible Histories has dark humor and BBC Newsround has news about wars, so they are for 9 to 12. With no age set they are shown too; uncheck them under **Channels** if you don't want them. To link another channel to a theme, add it to `app/channels.js` and its name to `DOCS` in `app/app.js`.
- **When I grow up…:** videos about 51 jobs, [described below](#when-i-grow-up).
- **Classical music:** operas, symphonies, ballets and the instruments of the orchestra, [described below](#classical-music).
- **White noise:** only when a child under 3 is chosen. It is in the row below the tabs on Home, and **Lullabies** is among the first tabs. White noise, rain, waves, fan, heartbeat, shhh and three soft ASMR sounds (brushing, tapping, water drops), made by the app itself: no YouTube, no ads, no internet needed. It starts quiet, stops by itself after 15 to 60 minutes, doesn't use up the viewing time and can be opened when videos are off. [Sound machines can be too loud for babies](https://clinician.nejm.org/nejm-jw.NA34176), so keep it quiet and at least 2 meters away. The app can't measure how loud the phone is.
- **Search:** a box on Home, under the age on phones. By name, filtered like everything else. Recent searches are kept on the device.
- **Hide:** a button under every video hides it or its whole channel. **Undo** is offered for 4 seconds; later only a parent can bring it back.
- **Full screen, light or dark background:** buttons on the screen. The dark **Full screen** button is right under the video, and a small round button in the black strip beside the video makes it small again. So does Back on Android.
- **No zooming:** on phones and tablets the page can't be made bigger with two fingers or a double tap, so children don't do it by accident. The magnifier in the phone's accessibility settings still works.
- **Lullabies fade out:** from the start to the end of each lullaby, the sound gets softer and the picture darker. The next one comes in softly, at half the loudness at most. It is on at first; the **Fade out** button next to **Hide** and **Full screen** turns it off. On iPhone and iPad only the picture changes, because apps can't set the sound there.
- **Age on Home:** a yellow label next to the app's name shows the age the videos are chosen for, or "All ages". A tap leads to the parents' page, behind the PIN.
- **Under 3:** the question about hobbies is left out when only children under 3 are watching. So are the stars and the prize, on Home and on the end screen, and the last 7 days.
- **Age next to videos:** a small yellow label shows the ages a video suits, when the app can tell.
- **What do you like?** The child chooses up to 5 of 172 hobbies, from dinosaurs and LEGO to chess and ballet. The question stands under the videos on **Picked for you**, or on the first tab when a parent picked none. Home then opens with videos about them. **Clear** takes them all out at once, and **Undo** brings them back. A hobby that matches one of the parents' hidden words disappears from the list. Instruments such as the piano or the guitar bring cartoons and songs with them; tutorials and lessons are left out.
- **How are you feeling?** Turned off for now, so it isn't on Home. To bring it back, write `feelings: true` in `SHOW` in `app/app.js` and raise the `v=` numbers in `app/index.html`. It has nine faces in one row, each with fitting videos. A second tap takes the choice back:

| Face | What it shows |
|---|---|
| 🤩 Full of energy | dance, movement and yoga |
| 😆 Playful | riddles, guessing games and funny cartoons |
| 🤔 Curious | why things happen: animals, nature, space, everyday objects |
| 😒 Bored | drawing and crafts to start right away |
| 😢 Sad | warm stories about friendship and care |
| 😤 Upset | one minute of slow breathing with a flower, then quiet songs |
| 😟 Worried | predictable stories, such as the first day of kindergarten |
| 😌 Calm | painting, modelling, slow stories and sea animals |
| 😴 Sleepy | bedtime stories up to 20 minutes; the next one doesn't start by itself |

  The list opens with three videos from different channels, when there are enough. For Sad, Upset, Worried, Calm and Sleepy, the app leaves out fast channels and titles about fights, crying, monsters or witches. It reads only titles, so it can't tell the tone of a video. The choice lasts while the app is open and isn't kept in the statistics. To change a feeling, edit `MOODS` in `app/app.js`.
- **Time bar:** at the top of Home, a green bar and the minutes left today, at every age. It appears when this device has a daily limit, set under **Parents > Viewing time**.
- **Stars:** stopping before the time runs out wins a star. Stars need a daily limit too. Without one, the card on Home asks parents to choose a time and leads to **Viewing time**, behind the PIN.
- **Progress:** a small card on Home shows the stars as a bar that fills up, with the prize. The end screen also shows the last 7 days as pictures: ⭐ star won, 🌙 time ran out, 🔒 grounded. A prize that was won stands out, and the prizes already given are counted.
- **Grounded:** the child sees it clearly, with the day it is ("Day 2 of 3"), when videos come back and the stars that are still theirs.
- When videos stop for the day, the screen suggests three things to do instead.

### For parents

Everything here is behind the PIN. From top to bottom, the **Parents** page has:

1. **Grounded**, while a child is grounded
2. **Filter**, the colored card
3. **Today:** time, statistics, stars and prize
4. **Viewing time**
5. **Your child's age**, and with more children **Who is watching now?**
6. **Calm mode**
7. **Grounded**, while nobody is grounded
8. **When I grow up…**
9. **Classical music**
10. **Channels**
11. **Hidden videos and channels**
12. **Other settings**
13. **Pick videos for your child**, and below it **Videos you picked**

The **Filter** page has, in its frame, only videos "made for kids", what to hide, your words, always allowed phrases and the list of hidden videos. **Other settings**, on the Parents page, has the language of the app, the kids' screen, your own buttons on Home, the setup link, PIN and key, **Reset settings** and the version. Each setting is in one place only.

- **App language:** English at first. Parents can change it on the first setup screen or under **Other settings** to Spanish, Italian, German, French, Romanian or Hungarian. Everything changes at once: buttons, explanations, hobbies, channel descriptions, dates and numbers. Titles of videos and names of channels stay as they are on YouTube. With a language other than English or Romanian, topics are searched in that language while the child's choice is **All**.
- **Channels:** 256 channels in 10 languages, with search and filters for language, kind and age. Parents check the ones they want. Unchecked channels disappear together with their videos. Romanian and English channels are checked at first, and so are those in the language of the app and in the one the child chose on Home. The others are not. **Uncheck all** removes the channel filter: children then see children's videos from all channels, and hidden words still apply. **Clear filters** shows the whole list again.
- **Add a channel:** paste a link to a channel or to one of its videos, or type its name. The parent sets its kind and age and can remove it later. Its videos are shown even without the "made for kids" mark, because a parent chose it, but hidden words still apply. Links don't use up a search, names use one.
- **Christian channels:** three buttons for the 41 Christian channels. **With the others** is chosen at first. **Only Christian** turns off every other listed channel, and the list shows only the Christian ones; your choices for the others are kept and come back. **None** leaves out the Christian channels, their videos and the Bible hobbies. Searches and topics can still bring videos from channels that are not in the list.
- **Hidden videos and channels:** the list of everything hidden with the **Hide** button, with **Unhide** for each. **Hide a channel** lists every channel the children can see now, from the channel list and from their searches, so nothing has to be typed.
- **Pick videos for your child:** optional, because children already get videos by themselves. Search or paste a link, tap the picture to watch first, then **Add**. The video appears first on the kids' Home, under **Picked for you**, even if the filter would hide it. The page shows two rows of ideas; **Show more videos** opens the rest. To take one out, open **Videos you picked** and tap **Remove**. **Choose videos for ages** is a checklist: under 3, 3 to 5, 6 to 8 and 9 to 12. Check one or more, for example two next to each other for a range. It starts with your children's ages. The ideas then come from the channels for those ages, without using up a search, and a search shows only videos for them, with unknown ages last. With nothing checked, videos for all ages are suggested. The age under each video can be tapped to correct it.
- **Viewing time:** a daily limit in minutes, for this device. Choosing a limit starts it from the full amount. When it runs out, videos stop until the next day, unless a parent adds 15 minutes. A last video that ends within 10 minutes may finish; this can be turned off.
- **Only videos marked "made for kids":** on at first. When off, videos for everyone can appear too, and only hidden words, the chosen categories and the age stop them.
- **Kids' screen:** searching by children, playing the next video by itself and a background that follows the phone can each be turned on or off. With searching off, the search box disappears from Home.
- **What to hide:** the ready-made categories, with **Hide all** and **Hide none**, your own words, and phrases that are always allowed. **Hidden by the filter** lists what was left out, grouped by reason, with **Allow** for each video. It changes at once with the filter, and its number counts only hidden topics, your words and the "made for kids" rule. Videos for another age and from channels that are off have their own groups.
- **Buttons on Home:** add your own buttons at the top of the kids' screen.
- **Set up another phone:** a link that copies the settings and the YouTube key. Send it only to your own devices. The PIN, stars, statistics and grounding are not copied.
- **PIN:** at least 4 digits.
- **Background:** the sun or moon button at the top makes it light or dark.

### Age

With no age set, videos for all ages are shown.

Open **Parents** and tap **Your child's age**. Enter the age, and add up to 6 children. Suggested settings are used after you tap **Use these settings**.

| Age | Viewing time a day | One sitting | Calm mode |
|---|---|---|---|
| under 2 | none, videos can be turned off | | |
| 2 | at most 30 min | 10 min | on |
| 3 | at most 45 min | 15 min | on |
| 4 | at most 60 min | 15 min | on |
| 5 to 6 | at most 60 min | 20 min | on |
| 7 to 9 | at most 90 min | 30 min | your choice |
| 10 and over | at most 120 min | 30 min | your choice |

**Clear these settings** at the bottom of the page removes the ages, breaks, bedtime, viewing time and calm mode, with **Undo** right after.

After one sitting, videos pause for 30 minutes. With a bedtime set, videos stop an hour before it and come back at 06:00.

The age also decides which videos are shown:

| Videos for | What they are |
|---|---|
| under 3 | songs, simple pictures and first words, and white noise for sleep |
| 3 to 5 | songs, simple stories, animals, letters and numbers |
| 6 to 8 | experiments, mini documentaries and stories with more detail |
| 9 to 12 | longer documentaries: history, space, the human body and why things happen |

- Each video has its own age, and can fit several groups. A short film about giraffes can be for 3 to 8, and a report about drought from the same channel only for 9 to 12.
- The app estimates the age from the title, the description, the length and the channel. Nobody checks every video, so mistakes happen. Parents can correct one: find the video under **Parents**, tap its age and check one or more groups. The age page lists the videos changed by hand, each with **Undo**.
- When several children watch, videos that fit all of them come first. **Only videos that fit all of them** leaves out the rest, which is good when the ages are far apart.
- Videos without a known age come last, or can be left out.
- **For your age** is a topic with videos from channels for that age. It uses no search.
- Topics follow the age: Experiments from 6, and the History, Human body and How things work themes of Documentaries from 6. Songs, Lullabies and Cars go away from 9, and Learning (colors and digits) from 6.

### Several children

With two or more children, **Who is watching now?** appears under **Parents**. Tap the ages of those who are watching.

- Each child has their own viewing time, breaks, bedtime, calm mode and autoplay. They come back when that child is chosen again. The first time, the suggested settings for the age are used.
- When several watch together, the settings of the youngest apply, from 2 years up. The minutes count for everyone who is there.
- The choice is behind the PIN, so a child can't switch to an older age.
- Hidden words, channels, stars, grounding and statistics are shared by all children on the device.

### Calm mode

It sits right below the age under **Parents**, because the age suggests whether to use it. It also works without an age. Turn it on with the switch. Its settings open right below and close with a tap on their title. **Reset calm mode settings** brings back the suggested ones.

Calm mode changes these, and each can be set separately:

- softer and warmer colors, less contrast, and a dimmer picture in the evening, in the video and in the pictures in the lists
- speed: normal, 0.9x or 0.8x
- softer sound (not on iPhone and iPad, where only the side buttons work)
- a dark screen without other videos beside the one that plays
- no next video by itself, except for lullabies, and a simple "The end" screen instead of YouTube's suggestions
- a **Calm cartoons** topic with channels that parents' guides describe as calm, and without the ones described as fast

It can't change how often scenes cut, remove flashes, even out sudden sounds or remove ads, because YouTube's player doesn't allow it.

### When I grow up…

A page where children look at jobs, for ages 6 to 9. Its button, **🚀 When I grow up…**, is in the row below the tabs on Home. A tap on a job opens its page:

- a question to think about and a clue to look for,
- the video, in the language of the app first, with the English one below it. The clue stays under the video while it plays,
- something to try at home: 5 to 10 minutes without a screen, with things from around the house.

**All jobs** goes back to the list.

The 51 jobs are in 8 groups, starting with Health and rescue. The app keeps no record of what a child did here.

All texts are in the seven languages of the app.

**For parents.** Open **Parents** and tap **When I grow up…**:

- **Children can open this page** turns it on or off. Until you choose, it is on, and hidden when only children under 3 are watching.
- **Keep it open while grounded** is off at first, so being grounded closes the page too. When it is on, the jobs open without their videos, from a button on the grounded screen. The same switch is on the **Grounded** card. When time is up, at bedtime and during breaks the page is always closed.
- **Look at the videos** lists them, with those worth watching first marked 👀. To take one out, tap **Watch**, then **Hide**.

Videos here count toward the viewing time and follow calm mode. They were chosen by hand, so the ready-made filter categories, the child's age and the "made for kids" mark don't apply to them. Your hidden words, videos and channels do, and so do channels you unchecked. A hidden word that matches the name of a job takes that job out. The app asks YouTube about each video before showing it, so a deleted one disappears by itself. If none is left, the page shows only the question and the activity. No searches are used.

#### How the videos were chosen

There are 312 videos for 51 jobs: 51 in English, 48 in German, 47 in French, 45 in Spanish, 45 in Italian, 41 in Hungarian and 35 in Romanian. The average length is 4:21. Where a language has no good video, only the English one is shown.

Each video got a score from 1 to 10:

| What was looked at | Points |
|---|---|
| Shows the job itself, not only something related to it | 0 to 3 |
| Real people at work, instead of drawings or someone only talking | 0 to 2 |
| Easy to follow from the pictures at 6 to 9 years | 0 to 2 |
| Source: children's or public television, museums, schools, institutions | 0 to 2 |
| Between 2 and 5 minutes long | 0 or 1 |

Shorts, videos made with AI, violent pictures, clickbait and videos that can't play outside YouTube were left out. One video is 17 seconds over the limit of 10 minutes.

**What was checked:** title, channel, length, whether it plays in the app, YouTube's family-safe mark, and 8 to 12 pictures spread over the whole video. **What was not:** nobody watched every video to the end or listened to what is said in it. 134 of them are marked 👀, mostly because they were made for adults or teenagers, are news reports or got a low score. The whole list, with scores and reasons, is in [docs/today-i-am-videos.csv](docs/today-i-am-videos.csv), in Romanian.

#### Changing a job

- **Videos:** `app/jobs.js`. Each language has the YouTube id, the length in seconds, the score, and `1` at the end when a parent should look first.
- **Texts:** `app/jobs/`, one file for each language.
- **Groups:** the order of the groups is `WORLDS` in `app/app.js`.

Then raise the `v=` numbers in `app/index.html`. The list of jobs started from the Romanian classification of occupations (COR); `cor` is its code, with the closest name for the jobs added later. Researcher and paleontologist have no code, because no exact name was found.

### Classical music

For ages 6 to 9. Its button, **🎻 Classical music**, is in the row below the tabs on Home. The page has 68 works, each with a short story and the age it suits, and these filters at the top:

- **Search:** by name, composer, orchestra or theater, in the language of the app or in English. It looks only through the music of this page, so it uses no YouTube search. It disappears when searching by children is turned off.
- **Opera, Symphony, Ballet:** 19 operas, 25 works for orchestra and 19 ballets. **All** also has five short pieces.
- **Choose an instrument:** a list of 25 instruments with photos, in 5 families. The chosen one introduces itself, asks a question and has up to three videos: how it is played, children playing it, and a concert.
- **Orchestra:** first in the same list. It shows only videos where the whole orchestra is seen, and works together with Opera, Symphony and Ballet.
- **Music for a feeling:** 6 feelings, such as becoming calm or laughing.

Apart from Orchestra, one filter works at a time. A second tap on what is chosen takes it back.

**The order.** Works with a video made for children come first, then those most recommended for children, then those played by the best orchestras and opera houses, in the order of two lists of 25. With your children's ages set, works for older children come last, under **For when you are older**. 🏛️ shows an orchestra or theater from the lists.

**For parents.** Open **Parents** and tap **Classical music**:

- **Children can open this page** turns it on or off. Until you choose, it is on, and hidden when only children under 3 are watching.
- **Keep it open while grounded** is off at first. When it is on, the page opens without videos: only the instruments with their photos. When time is up, at bedtime and during breaks it is always closed.
- **Look at the videos** lists them, with those worth watching first marked 👀. To take one out, tap **Watch**, then **Hide**.

The videos follow the same rules as those in **When I grow up…**: they count toward the viewing time, use no searches, and only your hidden words, hidden videos and channels you turned off apply to them.

#### How the videos and photos were chosen

There are 151 videos. Those that explain an instrument or tell a story are in English; the others are mostly music, and operas are sung in their own language. For each work the official channel of an orchestra or theater from the lists was preferred. Many are short clips that show a part of the work, not all of it.

**What was checked:** title, channel, length, whether it plays in the app, YouTube's family-safe mark, and 8 to 12 pictures spread over the whole video. **What was not:** nobody watched every video to the end. Videos that looked made with AI and copies of other people's videos were left out. Two works from the lists are missing: the opera *Alice in Wonderland* by Unsuk Chin, whose clip looks frightening, and the ballet *Snow White* by Preljocaj, which has no good clip for children. The gong and the celesta have no video with children. Most woodwinds share one video of a children's orchestra, and some brass and percussion instruments share a school's.

The photos come from Wikimedia Commons, with their authors and licences in [docs/music-photos.md](docs/music-photos.md). Each instrument's page names the author too.

#### Changing the page

- **Works, instruments, videos and photos:** `app/music.js`. `rank` is the place of the orchestra or theater in its list, and `kids` a video made for children. `whole` has the videos for **Orchestra**.
- **Texts:** `app/music/`, one file for each language.

Then raise the `v=` numbers in `app/index.html`.

### Reset

**Parents > Other settings > Reset settings** brings back the first settings: age, calm mode, breaks, bedtime, viewing time, checked channels, categories to hide, background, the kids' screen and the switches of **When I grow up…** and **Classical music**. The PIN, the YouTube key, the language of the app, hidden words, videos and channels, picked videos, added channels, stars and statistics stay. **Undo** is offered right after.

### Statistics

Open **Parents** and tap the **Today** card.

| What | Details |
|---|---|
| Today | time spent watching, time the app was open, and a bar showing how much of the limit is used |
| Last 7 days | watching and open time for each day, next to the limit, with the daily average compared with the week before |
| Time of day | the hours when videos are watched, with a note if more than 5 minutes were after 20:00 |
| Day by day | a table of the last 30 days, with stars, grounded days and days when the limit was reached |

The page names the device that the numbers belong to, for example "Android phone".

- Counted: minutes when a video really plays in Shoo Monsters on this device.
- Not counted: other phones, tablets, computers and the TV, the YouTube app, parents' previews, the parents' pages and white noise.
- Each device has its own numbers, limit, stars and grounding. To know the total, open the page on each device and add them up.
- Another browser on the same device counts separately. On iPhone and iPad, so does the Home Screen icon compared with Safari.
- With several children, the numbers are for all of them together.
- Records are kept for 60 days on the device and are not sent anywhere. Clearing the browser's data deletes them.

### Stars, prize and grounding

The aim is less time on YouTube, so the prize is never more viewing time.

- A day under the limit wins one star, also when the app was not opened at all. After a long absence, at most 7 stars are added.
- **I'm done for today** wins the star at once and closes videos until the next day.
- A day when the limit runs out wins no star. Without a limit there are no stars.
- Parents choose the prize, such as a trip to the park, and how many stars it takes: 3, 5, 7 or 10.
- The **Grounded** switch is under **Parents**. While a child is grounded it moves to the top of the page, and turning it off ends it at once. A message in the middle of the screen says so, the card turns from red to green, and the child sees "You're not grounded any more!" on Home.
- **Grounded** stops videos today, for 3 days, for a week or until a parent ends it. Those days win no star, and stars already won stay.

### What this is based on

These are suggestions, not medical advice.

- [One minute of guided slow breathing](https://ed.stanford.edu/node/16428) lowered arousal in young children.
- [Movement breaks](https://pmc.ncbi.nlm.nih.gov/articles/PMC7764645) helped preschoolers' self-regulation.
- [Often using devices to calm children aged 3 to 5](https://jamanetwork.com/journals/jamapediatrics/fullarticle/2799042) went together with stronger emotional reactions, so the app advises leaving videos for later when a child is crying.
- [Evening screen use](https://pmc.ncbi.nlm.nih.gov/articles/PMC3124101) went together with more sleep problems.
- [Stopping at a natural end](https://www.washington.edu/news/2016/05/05/two-minute-warnings-make-kids-screen-time-tantrums-worse/) went more smoothly than a two-minute warning, so nothing counts down or warns during a video. The minutes left are only on Home.
- The World Health Organization advises [no screen time before 2, and at most 60 minutes a day from 2 to 4](https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more). It gives no number from 5 up. The other values in the age table, and all the picture settings, are our starting points.
- Studies of [fast-paced shows](https://pmc.ncbi.nlm.nih.gov/articles/PMC11044375) have mixed results, so calm mode is a careful choice, not a proven treatment. Which channels are calm or fast comes from parents' guides; nobody measured them for this app.
- The American Academy of Ophthalmology advises [against using screens in a dark room](https://aao.org/newsroom/news-releases/detail/ophthalmologists-anticipate-eye-strain-complaints).
- Recommended ages for channels are a guide put together for this list, not an official rating.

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

To set up a second phone, use **Parents > Other settings > Set up another phone**.

New versions arrive by themselves a little after you push them. The version is under **Other settings**.

An iPhone keeps the icon from the day the app was added. To get a newer icon without losing the settings:

1. In the old app, copy the setup link and keep it in Notes.
2. Open the page in Safari, reload it once and add it to the Home Screen again.
3. Open the new app, paste the link where it asks for the key, and choose a PIN.
4. Delete the old app only after the settings are back. Stars and statistics are not moved.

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

On computers and phones, many common words work in both Romanian and English: `vrăjitoare` also hides `witch`, and the other way round. Words in quotes are not translated. The list is `DICTIONARY` in `core.js`. On the TV, add both words. In the other languages, add the word yourself.

Accents and capital letters don't matter. Words of up to 3 letters always match exactly.

## Limitations

- It reads text, not images. A video with no hint in its title, description or tags gets through.
- AI videos are found only when their title, description or tags say so. YouTube's own AI label isn't available to apps.
- It sometimes hides good videos. In the extension, allow them under **What was hidden**; in the phone app, under **Hidden by the filter**. On the TV, add an exception.
- The official YouTube apps can't be filtered. Children need to use the browser with the extension, the phone app or the TV module.
- The phone app can show ads, even with YouTube Premium.
- The phone app stops the player's links from opening YouTube. YouTube's developer policies don't allow blocking these links, so this is meant for private family use, not for a published app. To change it, remove the `sandbox` line in `app/app.js`.
- The viewing limit counts only time in this app, separately on each device. App pinning on Android or Guided Access on iPhone keeps children from opening other apps.
- The language of a video is an estimate too, when YouTube doesn't say it.
- The translations were written with care but not checked by a native speaker of each language. To correct one, change its line in `app/lang/`.
- The age of a video is an estimate, and some videos show none. Some listed channels are for a wider audience, and the filter may hide most of their videos.
- Eldad Kids doesn't mark most of its videos "made for kids", so the app shows them without the mark. Hidden words still apply.
- Few videos on some hobbies, such as chess or origami, are marked "made for kids" on YouTube. The app then adds videos from the same group of hobbies.
- The phone app is limited to 100 searches a day per key, shared by all your phones. Each phone uses one per topic every day it is opened, and one or two per chosen hobby every 3 days. A language chosen on Home uses one for each topic that is opened in it, every 3 days. The rest are for new searches. Scrolling loads more from the same channels and uses a search only when those run out. Shorts and live streams are left out.
- The PIN protects the settings only. The extension can still be removed from the browser.
- Changes made by YouTube can break the filter.
- The texts and activities of **When I grow up…** were written for this app, not taken from a school program. The activities use no heat, blades or water to swim in, and those with food or flour ask for a grown-up. Scissors and small things such as beans, buttons and coins still need an eye on younger children.
- The photos in **Classical music** need the internet. Without it, a note is shown instead.

It does not replace adult supervision.

## Privacy

There is no tracking or analytics, and nothing is sent to the author. Settings, statistics and stars stay on the device. Videos and their details come directly from YouTube and Google, and the photos of the instruments from Wikimedia Commons, which sees a request from the device as any website does.

## For developers

Plain JavaScript, with no dependencies or build step. The word lists are in `CATEGORIES` in `core.js`, used by the extension and the phone app, and in `LISTS` in `tv/userScript.js`. Keep the two in step. The phone app's channels are in `app/channels.js`, its hobbies in `app/hobbies.js`, its jobs in `app/jobs.js` and `app/jobs/`, its music page in `app/music.js` and `app/music/`, and its moods in `MOODS` in `app/app.js`. The app is written in English; `app/i18n.js` translates the page with the lists in `app/lang/`, which also hold the YouTube searches in each language. A new text needs a line in each of them, otherwise it stays in English. After changing the phone app or `core.js`, raise the `v=` numbers in `app/index.html` so phones load the new files.

Independent project, not affiliated with YouTube, Google or Samsung.
