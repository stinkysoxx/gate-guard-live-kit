# Gate Guard LIVE: panduan streamer

**Bahasa:** Bahasa Melayu | [English](README.en.md)

Selamat datang! Gate Guard LIVE ialah game Roblox yang dimainkan semasa **TikTok LIVE**. Anda menjaga rumah daripada raksasa yang keluar dari portal, dan **penonton TikTok anda boleh ubah permainan**:

- **Like** menambah raksasa. Lagi banyak like, lagi kuat raksasa yang keluar.
- **Follow** dan **Share** memanggil ular api.
- **Gift** boleh membantu anda (perisai, roket, meteor, nuke) atau membantu raksasa (Papa Dino, Mama Dino, slime, bos).
- Setiap penonton yang tekan like akan dapat **watak sendiri** dalam game. Watak ini tolong anda tembak raksasa. Komen mereka pula terbang menjadi peluru tulisan.

Penonton rasa mereka ikut bermain, jadi mereka lebih suka tekan like, follow dan hantar gift semasa anda live.

Sila ikut panduan ini mengikut urutan: **sediakan sekali**, **cuba dulu**, kemudian barulah **live**.

---

## Isi kandungan

1. [Apa yang anda perlukan](#1-apa-yang-anda-perlukan)
2. [Persediaan (sekali sahaja)](#2-persediaan-sekali-sahaja)
3. [Cuba dulu tanpa live](#3-cuba-dulu-tanpa-live)
4. [Cara live di TikTok](#4-cara-live-di-tiktok)
5. [Cara bermain](#5-cara-bermain)
6. [Senarai gift](#6-senarai-gift)
7. [Gambar senarai gift untuk stream](#7-gambar-senarai-gift-untuk-stream)
8. [Jika ada masalah](#8-jika-ada-masalah)
9. [Jaga keselamatan](#9-jaga-keselamatan)

---

## 1. Apa yang anda perlukan

| Perkara | Keterangan |
|---|---|
| **Private server Gate Guard LIVE** | Beli di halaman game: https://www.roblox.com/games/115246965456372 → tab **Servers** → **Create Private Server**. Butang tetapan ⚙ hanya muncul dalam private server anda sendiri. |
| **Folder Gate Guard LIVE** | Muat turun dari GitHub (langkah 2.1). |
| Komputer Windows | Perlu cukup laju untuk buka Roblox dan TikTok LIVE Studio serentak. |
| Akaun TikTok yang boleh LIVE | Ikut syarat TikTok (umur dan bilangan follower). Akaun juga perlu layak menerima gift. |
| **TikTok LIVE Studio** | Aplikasi TikTok untuk live dari komputer. |
| **Roblox** | Untuk bermain game. |
| **Node.js** | Percuma. Muat turun versi **LTS** dari https://nodejs.org |
| **cloudflared** | Percuma dan tidak perlu daftar akaun. Cara pasang ada dalam langkah 2.2. |
| Internet yang stabil | |

### Bagaimana game ini tahu apa yang berlaku di TikTok?

```
TikTok LIVE  ->  program penyambung (di komputer anda)  ->  link Cloudflare  ->  private server Roblox anda
```

Dalam folder `bridge` ada satu **program penyambung** (kami panggil *bridge*). Program ini membaca like, follow, share, gift, komen dan bilangan penonton dari live anda, kemudian menghantarnya ke game melalui satu link internet daripada Cloudflare.

---

## 2. Persediaan (sekali sahaja)

### 2.1 Muat turun folder game

1. Buka https://github.com/stinkysoxx/gate-guard-live-kit
2. Tekan butang hijau **Code**, kemudian **Download ZIP**.
3. Buka fail ZIP itu dan keluarkan (extract) isinya ke tempat yang mudah dicari, contohnya `D:\Gate Guard LIVE`.
   Folder ini hanya mengandungi program penyambung, fail `.bat` dan gambar overlay. Game itu sendiri berada di Roblox.
4. Jangan tukar nama atau pindahkan folder `LIVE` dan `bridge`. Kedua-duanya mesti berada dalam folder yang sama.

**Bila ada versi baharu:** muat turun ZIP baharu, kemudian salin fail `bridge\config.json` yang lama ke dalam folder baharu. Dengan cara ini token anda tidak berubah.

### 2.2 Pasang Node.js dan cloudflared

1. Pasang **Node.js** versi LTS dari https://nodejs.org. Tekan **Next** sehingga siap.
2. Buka **PowerShell** (taip "PowerShell" dalam menu Start), salin arahan di bawah, kemudian tekan Enter:
   ```powershell
   winget install --id Cloudflare.cloudflared
   ```
3. Tutup PowerShell selepas siap.

### 2.3 Buka program penyambung buat kali pertama

1. Buka folder `LIVE` dan klik dua kali fail **`1 MULA LIVE.bat`**.
2. Kali pertama, ia akan memasang beberapa fail sendiri. Tunggu sebentar.
3. Tunggu sehingga kotak **SEDIA** muncul. Kotak ini menunjukkan dua perkara:
   - **Link** yang bermula dengan `https://` dan berakhir dengan `trycloudflare.com`. Link ini sudah disalin secara automatik, jadi anda hanya perlu tampal (Ctrl+V).
   - **Token**, iaitu kata laluan program penyambung anda. Simpan baik-baik dan jangan tunjuk kepada sesiapa.
4. Biarkan tetingkap hitam itu terbuka.

### 2.4 Masukkan tetapan dalam game

1. Buka Roblox dan masuk ke **private server anda** (halaman game → tab **Servers** → private server anda → **Join**).
2. Tekan butang **⚙** di bahagian atas kiri skrin.
3. Isi tiga ruangan:
   - 🎵 **Nama TikTok** anda, tanpa `@`
   - 🔗 **Link** dari kotak SEDIA (tekan Ctrl+V)
   - 🔑 **Token** dari kotak SEDIA
4. Tekan **💾 SIMPAN & SAMBUNG**.

Game akan ingat nama TikTok dan token anda. Selepas ini, setiap kali hendak live, anda cuma perlu tampal **link baharu**, kerana link Cloudflare bertukar setiap kali program penyambung dibuka.

---

## 3. Cuba dulu tanpa live

Kami cadangkan anda cuba sekurang-kurangnya sekali sebelum live yang sebenar.

1. Tutup tetingkap program penyambung jika masih terbuka.
2. Klik dua kali **`LIVE\2 UJI TANPA LIVE.bat`**. Ia akan menghantar like, follow, gift dan penonton **olok-olok** ke game.
3. Masuk ke private server anda. Tekan **⚙** → padam link lama → **Ctrl+V** → **💾 SIMPAN & SAMBUNG**.
4. Ikon 📡 akan bertukar hijau, watak penonton muncul, dan raksasa mula keluar dari portal.
5. Tutup tetingkap itu apabila selesai mencuba.

**Jangan gunakan mod cubaan ini semasa live sebenar**, kerana penonton akan nampak like dan gift olok-olok.

---

## 4. Cara live di TikTok

Ikut langkah ini setiap kali anda hendak live. Senarai semak yang sama juga ada dalam fail `LIVE\SEMAK SEBELUM LIVE.txt`.

### Sebelum tekan GO LIVE

1. Pastikan laptop dicas dan internet stabil.
2. Klik dua kali **`LIVE\1 MULA LIVE.bat`** dan tunggu kotak **SEDIA**. **Jangan tutup tetingkap hitam ini sepanjang live.**
3. Buka Roblox dan masuk ke **private server anda**. Tekan **F11** untuk skrin penuh.
4. Tekan **⚙** → padam link lama → **Ctrl+V** → **💾 SIMPAN & SAMBUNG** → tutup panel.
   Buat langkah ini **sebelum** GO LIVE supaya penonton tidak nampak link anda.
5. Ikon 📡 akan bertukar **oren**. Ini perkara biasa, kerana ia sedang menunggu anda mula live.

### Susun TikTok LIVE Studio (skrin menegak 9:16)

Semua perkara yang penonton perlu lihat (like, raksasa, wave, masa gift, pengumuman, Game Over) berada di **bahagian tengah** skrin. Butang 📡, ⚙ dan 🔧 berada di luar bahagian tengah, jadi penonton tidak akan nampak.

1. Pilih susun atur **menegak (portrait)**.
2. Tambah sumber **Game Capture** (atau **Window Capture**) dan pilih tetingkap Roblox.
3. **Potong (crop)** bahagian kiri dan kanan supaya tinggal bahagian tengah sahaja, kemudian besarkan sehingga penuh skrin.
   Contoh: jika skrin anda 1920×1080, potong kira-kira **656 piksel** di kiri dan **656 piksel** di kanan.
4. Letakkan gambar senarai gift di tepi kiri dan kanan (lihat bahagian 7).

### Mula live

1. Tekan **GO LIVE** di TikTok.
2. Dalam masa 30 saat, ikon 📡 akan bertukar **hijau**. Semua sudah siap.
3. Tekan **1** untuk pegang senjata, dan mula bermain!

### Maksud warna ikon 📡

| Warna | Maksud | Apa yang perlu dibuat |
|---|---|---|
| 🟢 Hijau | Sudah bersambung dengan TikTok | Teruskan bermain |
| 🟠 Oren | Sedang menyambung, atau anda belum mula live | Tunggu sebentar. Ia akan cuba lagi setiap 30 saat. |
| 🔴 Merah | Program penyambung tertutup, atau link/token salah | Pastikan tetingkap hitam masih terbuka, kemudian ulang langkah 4 |
| ⚪ Kelabu | Tetapan belum diisi | Ikut langkah 2.4 |

### Selepas live

1. Tamatkan live di TikTok.
2. Tutup tetingkap hitam program penyambung.

### Tip untuk dapat lebih banyak gift

- Paparkan gambar senarai gift sepanjang live supaya penonton tahu kesan setiap gift.
- Sebut nama penonton yang menghantar gift. Nama mereka juga muncul di atas raksasa yang mereka panggil, dan di papan **TOP GIFT** pada dinding rumah.
- Penderma dalam TOP GIFT akan dapat haiwan peliharaan dengan nama mereka sendiri dalam game.
- Simpan gift bantuan dalam beg 🎒 dan gunakan pada saat genting. Saat cemas membuatkan penonton terus menonton.

---

## 5. Cara bermain

### Matlamat

Raksasa keluar dari **portal** di hujung setiap lorong dan berjalan menuju rumah di tengah. Setiap pintu dilindungi **perisai kaca**. Jika perisai pecah, raksasa akan menyerang rumah. Jika nyawa rumah habis, **GAME OVER**. Jika anda berjaya habiskan **wave 100**, anda **MENANG**.

### Kawalan

| Kekunci | Fungsi |
|---|---|
| **1** | Pegang atau simpan senjata. Tetikus akan dikunci di tengah skrin, sama seperti game tembak-menembak. |
| **Klik kiri** | Tembak (tekan lama untuk tembak berterusan) |
| **2** | Pegang spana. Tekan lama klik kiri berdekatan perisai untuk membaikinya. |
| **Roda tetikus** | Zum kamera: dekat untuk pandangan mata, jauh untuk pandangan dari atas |
| **Left Alt** | Tekan lama untuk lepaskan tetikus sekejap (untuk tekan butang ⚙, 🎒, 🔧) |
| **Space** | Tekan untuk lompat, tekan lama untuk terbang |
| **Left Ctrl** | Turun semasa terbang |
| **P** | Hidup/matikan main automatik: kamera ikut dan tembak raksasa paling dekat |
| **Z X C V B N M G H J K L** | Gunakan item dalam beg 🎒 mengikut susunan |

### Lorong dan penonton

- Game bermula dengan **1 lorong**. Lorong baharu dibuka apabila penonton bertambah: lebih 200 orang = 2 lorong, lebih 400 = 3 lorong, lebih 600 = 4 lorong.
- Setiap penonton yang tekan like dapat **watak** sendiri di belakang perisai, dengan nama mereka. Watak ini membantu menembak raksasa.
- Rupa watak berubah mengikut sumbangan: follow = topi merah, share = jubah, penderma gift = baju besi (1 coin ke atas), emas (100 coin ke atas) atau legenda (1000 coin ke atas).
- **Komen** penonton akan terbang sebagai peluru tulisan yang meletup.
- Watak akan hilang jika penonton itu tidak tekan like selama 5 minit.

### Raksasa dan wave

- Setiap **20 like** menambah 1 raksasa.
- Setiap 2,000 like, **raksasa jadi lebih kuat**: Slime → Goblin → Orc → Troll → Raja Ogre → Golem Batu → Raksasa Lava → Naga Hijau → Kesatria Tengkorak → Titan Ais → Raja Kegelapan (pada 20,000 like).
- Setiap game bermula dengan slime selama 20 saat.
- Wave seterusnya bermula apabila semua raksasa mati, atau selepas 30 saat.

### Senjata

Setiap 2,000 like, satu senjata yang lebih kuat akan jatuh dengan cahaya emas. **Jalan dan langgar senjata itu** untuk mengambilnya:
Pipe Pistol → Sky Hawk Blaster → Cyclone Ripper → Double Doom → Thunder Zapper → Supernova Destroyer.

### Beg item 🎒 dan tetapan 🔧

- Gift bantuan (meteor, nuke, roket, beku, senjata power) akan **masuk ke beg dulu**. Ikon kecil muncul di tepi kanan skrin.
- Anda boleh gunakan item bila-bila masa: tekan kekuncinya, atau tekan lama Left Alt dan klik ikon item.
- Butang **🔧** (kanan bawah) untuk: tukar kuat bunyi, pilih **AUTO** (terus digunakan bila gift masuk) atau **SIMPAN** untuk setiap item, dan tukar kekunci.
- Isi beg tidak hilang walaupun Game Over atau server tertutup sekejap (sehingga 6 jam).

### Masa kesan gift

Gift yang ada tempoh (roket, beku, hujan meteor, senjata cinta, power semua) bertahan **1 minit**. Kiraan masa dipaparkan di atas skrin. Jika gift yang sama masuk lagi, masanya akan ditambah.

### Game Over

Panel Game Over menunjukkan masa bermain, jumlah like, wave dan bilangan raksasa yang mati. Tekan **GAME BARU** apabila anda sudah bersedia. Like, watak penonton dan lorong akan kekal sepanjang live.

---

## 6. Senarai gift

### 🛡 Gift yang membantu anda

| Gift | Coin | Kesan |
|---|---|---|
| Ice Cream Cone | 1 | Semua perisai +50 HP |
| Finger Heart | 5 | Semua perisai +200 HP |
| Rosa | 10 | Roket 1 minit: anda dan semua watak penonton tembak roket yang meletup |
| Perfume | 20 | Semua raksasa beku 1 minit |
| Doughnut | 30 | Hujan meteor 1 minit |
| Cap | 99 | Semua senjata lebih kuat 1 minit |
| Confetti | 100 | Senjata cinta 1 minit: tembak hati dengan laju, 3 kali ganda kuat |
| Money Gun | 500 | Hujan meteor gergasi 1 minit |
| Galaxy | 1000 | NUKE: semua raksasa mati serta-merta |

### 👾 Gift yang membantu raksasa

| Gift atau aksi | Coin | Kesan |
|---|---|---|
| 20 Like | - | +1 raksasa |
| Follow | - | 1 Ular Api |
| Share | - | 1 Ular Api Biru |
| Rose | 1 | +50 raksasa (+100 semasa peringkat Slime) |
| GG | 1 | 3 Papa Dino |
| Overreact | 5 | 1 Mama Dino |
| Hand Hearts | 100 | Banjir slime: 100 slime di setiap lorong |
| Corgi | 299 | 1 Bos Gergasi |

Gift lain yang tiada dalam senarai akan beri kesan mengikut jumlah coin. Raksasa yang dipanggil dengan gift akan membawa nama penghantar di atas kepalanya.

---

## 7. Gambar senarai gift untuk stream

Folder `overlay` mengandungi gambar senarai gift berlatar lutsinar untuk diletakkan di tepi kiri dan kanan stream:

| Fail | Isi |
|---|---|
| `overlay/overlay-kiri.png` | Panel **BANTU STREAMER** |
| `overlay/overlay-kanan.png` | Panel **BANTU RAKSASA** |

Dalam TikTok LIVE Studio: tekan **Add source → Image**, pilih fail, kemudian letakkan di tepi kiri dan kanan.

---

## 8. Jika ada masalah

| Masalah | Cara selesaikan |
|---|---|
| Butang ⚙ tidak muncul | Anda bukan berada dalam private server anda. Masuk melalui tab **Servers** → private server anda. |
| 📡 merah walaupun tetingkap hitam terbuka | Link dalam ⚙ masih link lama. Tampal link baharu dari kotak SEDIA. |
| Keluar mesej "Token salah" | Salin semula token dari kotak SEDIA ke ruangan 🔑 |
| 📡 oren terlalu lama | Anda belum tekan GO LIVE, atau nama TikTok dalam ⚙ salah |
| Keluar mesej "Node.js belum dipasang" | Pasang versi LTS dari https://nodejs.org, kemudian buka semula `1 MULA LIVE.bat` |
| Keluar mesej "cloudflared belum dipasang" | Ulang langkah 2.2, kemudian buka semula `1 MULA LIVE.bat` |
| Keluar mesej "npm install gagal" | Periksa sambungan internet dan cuba lagi |
| Gift masuk tetapi tiada kesan | Item itu masuk ke beg 🎒 (mod SIMPAN). Gunakan dari beg, atau tukar ke AUTO dalam 🔧. |
| Like dan gift dari TikTok tiba-tiba tidak masuk | Tutup dan buka semula `1 MULA LIVE.bat`, kemudian tampal link baharu. Jika masih gagal, muat turun versi terbaru dari GitHub (langkah 2.1). |

---

## 9. Jaga keselamatan

- **Jangan kongsi token** atau fail `bridge\config.json` dengan sesiapa. Orang yang ada token anda boleh menghantar like dan gift palsu ke game anda.
- **Jika token terbocor:** tutup program penyambung, padam fail `bridge\config.json`, kemudian buka semula `1 MULA LIVE.bat`. Token baharu akan dibuat. Masukkan token baharu itu dalam ⚙.
- Tampal link dalam ⚙ **sebelum** tekan GO LIVE.
- Program penyambung menggunakan sambungan TikTok yang tidak rasmi. Ia mungkin berhenti berfungsi jika TikTok menukar sistemnya. Jika ini berlaku, muat turun versi terbaru dari GitHub (langkah 2.1).
