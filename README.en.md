# Gate Guard LIVE: streamer guide

**Language:** [Bahasa Melayu](README.md) | English

Welcome! Gate Guard LIVE is a Roblox game you play during a **TikTok LIVE**. You guard a house against monsters that come out of portals, and **your TikTok viewers can change the game**:

- **Likes** add monsters. The more likes, the stronger the monsters.
- **Follow** and **Share** summon fire snakes.
- **Gifts** can help you (shields, rockets, meteors, nuke) or help the monsters (Papa Dino, Mama Dino, slime, boss).
- Every viewer who taps like gets **their own character** in the game. It helps you shoot monsters. Their comments fly across the screen as text bullets.

Viewers feel like they are playing with you, so they are keener to like, follow and send gifts while you are live.

Please follow this guide in order: **set up once**, **try it first**, then **go live**.

> The game itself and the connector program show their text in Malay. This guide gives the Malay words in brackets where you need to recognise them on screen.

---

## Contents

1. [What you need](#1-what-you-need)
2. [Setup (once only)](#2-setup-once-only)
3. [Try it without going live](#3-try-it-without-going-live)
4. [How to go live on TikTok](#4-how-to-go-live-on-tiktok)
5. [How to play](#5-how-to-play)
6. [Gift list](#6-gift-list)
7. [Gift list images for your stream](#7-gift-list-images-for-your-stream)
8. [If something goes wrong](#8-if-something-goes-wrong)
9. [Stay safe](#9-stay-safe)

---

## 1. What you need

| Item | Details |
|---|---|
| **Gate Guard LIVE private server** | Buy it on the game page: https://www.roblox.com/games/115246965456372 → **Servers** tab → **Create Private Server**. The ⚙ settings button only appears in your own private server. |
| **Gate Guard LIVE folder** | Download from GitHub (step 2.1). |
| Windows computer | Fast enough to run Roblox and TikTok LIVE Studio at the same time. |
| TikTok account that can go LIVE | Follow TikTok's rules (age and follower count). The account must also be able to receive gifts. |
| **TikTok LIVE Studio** | TikTok's app for going live from a computer. |
| **Roblox** | To play the game. |
| **Node.js** | Free. Download the **LTS** version from https://nodejs.org |
| **cloudflared** | Free, no account needed. How to install it is in step 2.2. |
| A stable internet connection | |

### How does the game know what happens on TikTok?

```
TikTok LIVE  ->  connector program (on your computer)  ->  Cloudflare link  ->  your Roblox private server
```

The `bridge` folder holds a **connector program** (we call it the *bridge*). It reads likes, follows, shares, gifts, comments and viewer count from your live, then sends them to the game through an internet link from Cloudflare.

---

## 2. Setup (once only)

### 2.1 Download the folder

1. Open https://github.com/stinkysoxx/gate-guard-live-kit
2. Press the green **Code** button, then **Download ZIP**.
3. Open the ZIP file and extract it somewhere easy to find, for example `D:\Gate Guard LIVE`.
   This folder only holds the connector program, the `.bat` files and the overlay images. The game itself lives on Roblox.
4. Do not rename or move the `LIVE` and `bridge` folders. Both must stay in the same folder.

**When a new version comes out:** download the new ZIP, then copy your old `bridge\config.json` into the new folder. That way your token stays the same.

### 2.2 Install Node.js and cloudflared

1. Install **Node.js** LTS from https://nodejs.org. Press **Next** until it finishes.
2. Open **PowerShell** (type "PowerShell" in the Start menu), paste the command below, then press Enter:
   ```powershell
   winget install --id Cloudflare.cloudflared
   ```
3. Close PowerShell when it is done.

### 2.3 Open the connector program for the first time

1. Open the `LIVE` folder and double-click **`1 MULA LIVE.bat`** ("start live").
2. The first time, it installs some files by itself. Wait a moment.
3. Wait until the **SEDIA** ("ready") box appears. It shows two things:
   - A **link** that starts with `https://` and ends with `trycloudflare.com`. It is already copied, so you only need to paste it (Ctrl+V).
   - A **token**, the password for your connector program. Keep it safe and do not show it to anyone.
4. Leave the black window open.

### 2.4 Enter the settings in the game

1. Open Roblox and join **your private server** (game page → **Servers** tab → your private server → **Join**).
2. Press the **⚙** button at the top left of the screen.
3. Fill in three fields:
   - 🎵 Your **TikTok name**, without `@`
   - 🔗 The **link** from the SEDIA box (press Ctrl+V)
   - 🔑 The **token** from the SEDIA box
4. Press **💾 SIMPAN & SAMBUNG** ("save & connect").

The game remembers your TikTok name and token. From now on, each time you go live you only paste the **new link**, because the Cloudflare link changes every time you open the connector program.

---

## 3. Try it without going live

We recommend trying at least once before your real live.

1. Close the connector program window if it is still open.
2. Double-click **`LIVE\2 UJI TANPA LIVE.bat`** ("test without live"). It sends **fake** likes, follows, gifts and viewers to the game.
3. Join your private server. Press **⚙** → delete the old link → **Ctrl+V** → **💾 SIMPAN & SAMBUNG**.
4. The 📡 icon turns green, viewer characters appear, and monsters start coming out of the portal.
5. Close the window when you are done.

**Do not use this test mode during a real live**, because viewers would see the fake likes and gifts.

---

## 4. How to go live on TikTok

Follow these steps every time you go live. The same checklist is in `LIVE\CHECKLIST BEFORE LIVE.txt`.

### Before you press GO LIVE

1. Make sure your laptop is charged and your internet is stable.
2. Double-click **`LIVE\1 MULA LIVE.bat`** and wait for the **SEDIA** box. **Do not close this black window during the live.**
3. Open Roblox and join **your private server**. Press **F11** for full screen.
4. Press **⚙** → delete the old link → **Ctrl+V** → **💾 SIMPAN & SAMBUNG** → close the panel.
   Do this **before** GO LIVE so viewers do not see your link.
5. The 📡 icon turns **orange**. This is normal: it is waiting for you to start the live.

### Set up TikTok LIVE Studio (vertical 9:16 screen)

Everything viewers need to see (likes, monsters, wave, gift timers, announcements, Game Over) is in the **middle** of the screen. The 📡, ⚙ and 🔧 buttons sit outside the middle, so viewers will not see them.

1. Choose the **vertical (portrait)** layout.
2. Add a **Game Capture** (or **Window Capture**) source and pick the Roblox window.
3. **Crop** the left and right sides so only the middle is left, then enlarge it to fill the screen.
   Example: if your screen is 1920×1080, crop about **656 pixels** on the left and **656 pixels** on the right.
4. Put the gift list images on the left and right edges (see section 7).

### Start the live

1. Press **GO LIVE** on TikTok.
2. Within 30 seconds the 📡 icon turns **green**. You are all set.
3. Press **1** to hold your weapon, and start playing!

### What the 📡 icon colours mean

| Colour | Meaning | What to do |
|---|---|---|
| 🟢 Green | Connected to TikTok | Keep playing |
| 🟠 Orange | Connecting, or you have not started the live yet | Wait. It tries again every 30 seconds. |
| 🔴 Red | The connector program is closed, or the link/token is wrong | Make sure the black window is still open, then repeat step 4 |
| ⚪ Grey | Settings not filled in yet | Follow step 2.4 |

### After the live

1. End the live on TikTok.
2. Close the black connector program window.

### Tips for more gifts

- Show the gift list images for the whole live so viewers know what each gift does.
- Say the names of viewers who send gifts. Their names also appear above the monsters they summon, and on the **TOP GIFT** board on the house wall.
- Donors on TOP GIFT get a pet with their own name in the game.
- Keep helpful gifts in the 🎒 bag and use them at a tense moment. Close calls keep viewers watching.

---

## 5. How to play

### Goal

Monsters come out of the **portal** at the end of each lane and walk towards the house in the middle. Each door is protected by a **glass shield**. If a shield breaks, monsters attack the house. If the house runs out of health, it is **GAME OVER**. If you clear **wave 100**, you **WIN**.

### Controls

| Key | Action |
|---|---|
| **1** | Hold or put away your weapon. The mouse locks to the middle of the screen, like a shooter game. |
| **Left click** | Shoot (hold for continuous fire) |
| **2** | Hold the spanner. Hold left click near a shield to repair it. |
| **Mouse wheel** | Zoom the camera: close for first-person view, far for a top-down view |
| **Left Alt** | Hold to free the mouse for a moment (to press the ⚙, 🎒, 🔧 buttons) |
| **Space** | Press to jump, hold to fly |
| **Left Ctrl** | Go down while flying |
| **P** | Turn auto-play on or off: the camera follows and shoots the nearest monster |
| **Z X C V B N M G H J K L** | Use the items in the 🎒 bag, in order |

### Lanes and viewers

- The game starts with **1 lane**. New lanes open as viewers join: over 200 viewers = 2 lanes, over 400 = 3 lanes, over 600 = 4 lanes.
- Every viewer who taps like gets **their own character** behind the shield, with their name. It helps shoot monsters.
- Characters change with what the viewer gives: follow = red hat, share = cape, gift donors = armour (1 coin and up), gold (100 coins and up) or legend (1000 coins and up).
- Viewer **comments** fly as text bullets that explode.
- A character disappears if that viewer has not tapped like for 5 minutes.

### Monsters and waves

- Every **20 likes** adds 1 monster.
- Every 2,000 likes, **monsters get stronger**: Slime → Goblin → Orc → Troll → Raja Ogre (Ogre King) → Golem Batu (Stone Golem) → Raksasa Lava (Lava Giant) → Naga Hijau (Green Dragon) → Kesatria Tengkorak (Skeleton Knight) → Titan Ais (Ice Titan) → Raja Kegelapan (King of Darkness, at 20,000 likes).
- Every game starts with slimes for 20 seconds.
- The next wave starts when all monsters are dead, or after 30 seconds.

### Weapons

Every 2,000 likes, a stronger weapon drops with a golden light. **Walk into it** to pick it up:
Pipe Pistol → Sky Hawk Blaster → Cyclone Ripper → Double Doom → Thunder Zapper → Supernova Destroyer.

### Item bag 🎒 and settings 🔧

- Helpful gifts (meteor, nuke, rocket, freeze, power weapon) **go into the bag first**. A small icon appears on the right edge of the screen.
- You can use an item any time: press its key, or hold Left Alt and click the item icon.
- The **🔧** button (bottom right) lets you change the volume, choose **AUTO** (used as soon as the gift arrives) or **SIMPAN** ("keep") for each item, and change the keys.
- The bag is not lost after Game Over or if the server closes for a short while (up to 6 hours).

### Gift effect timers

Gifts with a duration (rocket, freeze, meteor shower, love weapon, power for everyone) last **1 minute**. A countdown shows at the top of the screen. If the same gift arrives again, time is added.

### Game Over

The Game Over panel shows play time, total likes, wave and monsters killed. Press **GAME BARU** ("new game") when you are ready. Likes, viewer characters and lanes stay for the whole live.

---

## 6. Gift list

### 🛡 Gifts that help you

| Gift | Coins | Effect |
|---|---|---|
| Ice Cream Cone | 1 | All shields +50 HP |
| Finger Heart | 5 | All shields +200 HP |
| Rosa | 10 | Rockets for 1 minute: you and all viewer characters fire exploding rockets |
| Perfume | 20 | All monsters frozen for 1 minute |
| Doughnut | 30 | Meteor shower for 1 minute |
| Cap | 99 | All weapons stronger for 1 minute |
| Confetti | 100 | Love weapon for 1 minute: fires hearts fast, 3 times stronger |
| Money Gun | 500 | Giant meteor shower for 1 minute |
| Galaxy | 1000 | NUKE: all monsters die at once |

### 👾 Gifts that help the monsters

| Gift or action | Coins | Effect |
|---|---|---|
| 20 Likes | - | +1 monster |
| Follow | - | 1 Fire Snake (Ular Api) |
| Share | - | 1 Blue Fire Snake (Ular Api Biru) |
| Rose | 1 | +50 monsters (+100 during the Slime stage) |
| GG | 1 | 3 Papa Dino |
| Overreact | 5 | 1 Mama Dino |
| Hand Hearts | 100 | Slime flood: 100 slimes in every lane |
| Corgi | 299 | 1 Giant Boss (Bos Gergasi) |

Gifts not in this list have an effect based on their coin value. Monsters summoned by a gift carry the sender's name above their head.

---

## 7. Gift list images for your stream

The `overlay` folder holds gift list images with a transparent background, to place on the left and right edges of your stream:

| File | Contents |
|---|---|
| `overlay/overlay-kiri.png` | Left panel **BANTU STREAMER** ("help the streamer") |
| `overlay/overlay-kanan.png` | Right panel **BANTU RAKSASA** ("help the monsters") |

In TikTok LIVE Studio: press **Add source → Image**, choose the file, then place it on the left or right edge.

---

## 8. If something goes wrong

| Problem | Fix |
|---|---|
| The ⚙ button does not appear | You are not in your own private server. Join through the **Servers** tab → your private server. |
| 📡 is red even though the black window is open | The link in ⚙ is still the old one. Paste the new link from the SEDIA box. |
| A "Token salah" ("wrong token") message appears | Copy the token from the SEDIA box into the 🔑 field again |
| 📡 stays orange too long | You have not pressed GO LIVE yet, or the TikTok name in ⚙ is wrong |
| A "Node.js belum dipasang" ("Node.js not installed") message appears | Install the LTS version from https://nodejs.org, then open `1 MULA LIVE.bat` again |
| A "cloudflared belum dipasang" ("cloudflared not installed") message appears | Repeat step 2.2, then open `1 MULA LIVE.bat` again |
| A "npm install gagal" ("npm install failed") message appears | Check your internet connection and try again |
| A gift arrives but nothing happens | The item went into the 🎒 bag (SIMPAN mode). Use it from the bag, or switch it to AUTO in 🔧. |
| Likes and gifts from TikTok suddenly stop | Close and reopen `1 MULA LIVE.bat`, then paste the new link. If it still fails, download the latest version from GitHub (step 2.1). |

---

## 9. Stay safe

- **Do not share your token** or the `bridge\config.json` file with anyone. Anyone with your token can send fake likes and gifts to your game.
- **If your token leaks:** close the connector program, delete `bridge\config.json`, then open `1 MULA LIVE.bat` again. A new token is made. Enter the new token in ⚙.
- Paste the link in ⚙ **before** you press GO LIVE.
- The connector program uses an unofficial TikTok connection. It may stop working if TikTok changes its system. If that happens, download the latest version from GitHub (step 2.1).
