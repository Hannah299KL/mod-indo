/* DAFTAR MOD. Nambah mod baru: copy satu blok { ... }, ganti isinya, taruh paling atas.
   nexus: link halaman mod. Kosongkan ("") kalau belum publish: tombolnya otomatis mati.
   lain: tempat download selain Nexus, dipakai selama nexus masih kosong. Contoh: { nama: "Google Drive", link: "https://..." }.
   gambar: nama file di folder img (ukuran 16:9). */
const MODS = [
  {
    id: "just-cause-3", judul: "Just Cause 3", gambar: "jc3.jpg",
    nexus: "https://www.nexusmods.com/justcause3/mods/51",
    isi: "Subtitle cerita utama, side mission, radio, celotehan warga, menu, HUD, tujuan misi, dan 3 DLC.",
    untuk: "Steam, build 20206564", versi: "1.0", ukuran: "7,9 MB",
    penting: "Wajib isi Launch Options di Steam. Tanpa itu mod nggak kebaca dan game tetap English.",
    pasang: ["Tutup game.", "Ekstrak zip, copy folder indo_win64 ke folder game, sejajar dengan JustCause3.exe.", "Di Steam: klik kanan Just Cause 3 > Properties > General > Launch Options, lalu isi (titik di ujung ikut): --vfs-archive indo_win64 --vfs-archive patch_win64 --vfs-archive archives_win64 --vfs-fs .", "Main pakai bahasa English, nyalakan Subtitles."],
    copot: "Kosongkan Launch Options, lalu hapus folder indo_win64. File asli game nggak diubah."
  },
  {
    id: "alan-wake-2", judul: "Alan Wake 2", gambar: "aw2.jpg",
    nexus: "https://www.nexusmods.com/alanwake2/mods/109",
    isi: "Cerita utama sampai tamat, DLC Night Springs dan The Lake House, halaman naskah, dokumen, dan menu.",
    untuk: "Epic Games, game v1.2.11", versi: "1.0", ukuran: "1,7 MB",
    penting: "Di game, Text Language harus diganti ke Italian. Teks Indonesianya numpang di slot itu.",
    pasang: ["Tutup game.", "Backup base-it.rmdtoc dan base-it-000.rmdblob dari AlanWake2\\data_pack2\\pc.", "Copy folder data_pack2 dari zip ke folder AlanWake2, pilih Replace.", "Options > Language: Text Language = Italian, Dialogue Language = English, Subtitles = ON."],
    copot: "Ganti Text Language ke English, atau timpa lagi pakai file backup."
  },
  {
    id: "lego-marvel", judul: "LEGO Marvel Super Heroes", gambar: "marvel.jpg",
    nexus: "https://www.nexusmods.com/legomarvelsuperheroes/mods/240",
    isi: "Subtitle cerita, dialog saat main, dialog warga, misi, petunjuk, dan menu.",
    untuk: "Steam", versi: "1.0", ukuran: "1,3 MB",
    penting: "Jangan langsung timpa GAME.DAT. Ganti nama yang asli jadi GAME11.DAT dulu, kalau nggak game-nya nggak bisa jalan.",
    pasang: ["Tutup game, buka folder yang ada LEGOMARVEL.exe.", "Ganti nama GAME.DAT asli (sekitar 850 MB) jadi GAME11.DAT.", "Copy GAME.DAT dari mod (sekitar 3 MB) ke folder itu.", "Main pakai bahasa English, nyalakan Subtitles di Options."],
    copot: "Hapus GAME.DAT yang kecil, lalu ganti nama GAME11.DAT jadi GAME.DAT lagi."
  },
  {
    id: "evil-west", judul: "Evil West", gambar: "evilwest.jpg",
    nexus: "https://www.nexusmods.com/evilwest/mods/34",
    isi: "Subtitle cerita, celetukan Jesse, menu, tutorial, misi, upgrade, lore, dan bestiari.",
    untuk: "PC", versi: "1.0", ukuran: "123 KB",
    penting: "Bahasanya kasar dan banyak umpatan, ngikutin dialog aslinya.",
    pasang: ["Tutup game.", "Ekstrak zip, copy folder HighMoon ke folder instalasi Evil West.", "Main pakai bahasa English, nyalakan Subtitle."],
    copot: "Hapus EvilWest_Indonesia_P.pak."
  },
  {
    id: "god-eater-3", judul: "GOD EATER 3", gambar: "ge3.jpg",
    nexus: "https://www.nexusmods.com/godeater3/mods/51",
    isi: "Semua cerita dan cutscene, dialog NPC, menu, misi, deskripsi item dan skill, sampai radio tempur.",
    untuk: "Steam, game v2.51", versi: "1.0", ukuran: "2,7 MB",
    penting: "Copot dulu sebelum main online.",
    pasang: ["Tutup game.", "Ekstrak zip.", "Copy folder resource ke folder GOD EATER 3 (sebelah ge3.exe), pilih Replace.", "Main pakai bahasa English dan subtitle ON."],
    copot: "Hapus folder resource\\common, lalu jalankan Verify integrity di Steam."
  },
  {
    id: "recore", judul: "ReCore: Definitive Edition", gambar: "recore.jpg",
    nexus: "https://www.nexusmods.com/recoredefinitiveedition/mods/7",
    isi: "Subtitle dialog dan cutscene, menu, tutorial, misi, deskripsi item, bestiary, dan log audio.",
    untuk: "Steam", versi: "1.0", ukuran: "130 KB",
    pasang: ["Tutup game. Di Steam: klik kanan ReCore > Manage > Browse local files.", "Backup en-us.loc dan en-us-subtitles.loc dari ReCore_Data\\StreamingAssets\\Localization.", "Copy folder ReCore_Data dari zip ke folder game, pilih Replace.", "Main pakai bahasa English, nyalakan Subtitles."],
    copot: "Timpa lagi pakai file backup, atau Verify integrity di Steam."
  },
  {
    id: "trine-3", judul: "Trine 3: The Artifacts of Power", gambar: "trine3.jpg",
    nexus: "https://www.nexusmods.com/trine3theartifactsofpower/mods/2",
    isi: "Subtitle cerita, menu, pengaturan, petunjuk, deskripsi pencapaian, dan tutorial level editor.",
    untuk: "Steam, game v1.12", versi: "1.0", ukuran: "250 KB",
    penting: "Kalau di folder game udah ada patch4.fbq, jangan ditimpa.",
    pasang: ["Tutup game.", "Copy patch4.fbq ke folder game, sejajar dengan patch3.fbq.", "Main pakai bahasa English, nyalakan Subtitles."],
    copot: "Hapus patch4.fbq."
  },
  {
    id: "lego-star-wars", judul: "LEGO Star Wars: The Skywalker Saga", gambar: "legosw.jpg",
    nexus: "https://www.nexusmods.com/legostarwarstheskywalkersaga/mods/368",
    isi: "Subtitle cutscene Episode I-IX, dialog misi dan NPC, menu, tutorial, tantangan, dan biografi karakter.",
    untuk: "PC", versi: "1.0", ukuran: "37 MB",
    penting: "Nggak bisa dipasang bareng mod lain yang juga pakai GAME7.DAT.",
    pasang: ["Tutup game.", "Ekstrak zip, copy GAME7.DAT ke folder game (tempat GAME.DAT berada).", "Main pakai bahasa teks English, nyalakan subtitle."],
    copot: "Hapus GAME7.DAT."
  },
  {
    id: "lake", judul: "Lake", gambar: "lake.jpg",
    nexus: "",
    lain: { nama: "Google Drive", link: "https://drive.google.com/file/d/1wB8wqi2sLXAdI6H19TYSiHLw4a684UzG/view?usp=sharing" },
    isi: "Dialog, subtitle, pilihan jawaban, menu, tutorial, dan agenda. Termasuk DLC Season's Greetings.",
    untuk: "PC, dengan atau tanpa DLC", versi: "1.1", ukuran: "875 KB",
    penting: "Download-nya lewat Google Drive karena game Lake nggak ada di Nexus Mods. Zip-nya berisi file .dll dari BepInEx (alat pemasang mod), jadi Google atau antivirus bisa aja kasih peringatan.",
    pasang: ["Buka folder game Lake (yang ada Lake.exe).", "Copy semua isi zip ke situ.", "Main pakai bahasa English, nyalakan subtitle."],
    copot: "Hapus winhttp.dll, doorstop_config.ini, .doorstop_version, dan folder BepInEx."
  }
];

/* Layar besar di atas: screenshot asli yang ada teks Indonesianya. id harus sama dengan daftar di atas. */
const LAYAR = [
  { id: "just-cause-3", nama: "Just Cause 3", gambar: "layar-jc3.jpg", teks: "Mario: Ini benar-benar gila!" },
  { id: "god-eater-3", nama: "GOD EATER 3", gambar: "layar-ge3.jpg", teks: "Gw khawatir... Gw dengar lo dan Phym tersesat..." },
  { id: "alan-wake-2", nama: "Alan Wake 2", gambar: "layar-aw2.jpg", teks: "Kita semua datang ke sebuah cerita dengan harapan dan dugaan, mencari jawaban." },
  { id: "lego-marvel", nama: "LEGO Marvel", gambar: "layar-marvel.jpg", teks: "Iron Man: Maaf, bro peselancar, tapi lo bakal jatuh." },
  { id: "lake", nama: "Lake", gambar: "layar-lake.jpg", teks: "Lucu ya, program yang dibuat untuk membantu mengatur hidupmu" }
];
