# jaguh-kosa-kata
Permainan Kosa Kata

## Mod ujian (admin)

Untuk uji peringatan simpan dan ikon **!** tanpa perlu jawab 50 soalan:

- Buka game dengan `?ujian=3` di hujung pautan, contoh `https://…/index.html?ujian=3`.
- Had ikon **!** dan peringatan simpan jadi **3 soalan** (boleh tukar nombor, maksimum 50).
- Lencana oren **🧪 MOD UJIAN** muncul di penjuru kiri atas.
- Mod ujian kekal sehingga tab ditutup. Untuk keluar: tekan lencana, buka `?ujian=0`, atau tutup tab.
- Tiada data pemain diubah. Kemajuan yang dijawab semasa ujian tetap direkodkan seperti biasa.

### Uji mod jimat data

- Buka game dengan `?jimat=1` untuk berlakon seolah-olah telefon dalam mod jimat data.
- Kekal sehingga tab ditutup. Untuk keluar: buka `?jimat=0` atau tutup tab.

## Memuatkan & muat awal video (v11.8.0)

- **Soalan (data.json):** skrin "Memuatkan soalan…" muncul jika ambil masa lebih 0.5 saat, dengan bar % (atau bar bergerak jika saiz fail tidak diketahui) dan kiraan "Sudah menunggu N saat". Had **15 saat**. Jika gagal, game cuba salinan tersimpan dahulu; jika tiada, skrin ralat + **Cuba lagi** dipapar (cuba sendiri bila internet kembali).
- **Video:** petunjuk "Memuatkan video…" dengan bar % dan kiraan saat. Had **20 saat**, kemudian kad "Video tidak dapat dimuatkan" + Cuba lagi.
- **Muat awal video seterusnya:** hanya dengan kebenaran pemain.
  - Ditanya sekali, kali pertama video soalan dimainkan (Benarkan / Tidak). Boleh ditukar dalam **Tetapan → Muat awal video**.
  - Dalam mod jimat data atau sambungan perlahan (2G/3G), game tanya semula **sekali bagi setiap sesi**.
  - Disimpan dalam `jaguh_preload` (ikut sekali dalam fail simpanan).
  - Nota: video datang dari `video.pixeldovestudio.com` dan tidak disimpan oleh sw.js, jadi kesan muat awal bergantung pada cache pelayar.

## Peranan Superadmin (v11.9.0)

Mod di mana **semua soalan dikira sudah dijawab** — semua kepingan puzzle terbuka dan galeri penuh.

- **Masuk:** taip kod `JAGUHADMIN` di halaman akses, atau buka `index.html?superadmin=JAGUHADMIN` (kod dibuang dari bar alamat selepas dibuka).
- Lencana ungu **👑 SUPERADMIN** muncul di penjuru kanan atas.
- **Keluar:** tekan lencana, atau buka `?superadmin=0`.
- Kemajuan sebenar pemain (`jaguh_solved`) **tidak diubah** — hanya paparan. Mod ini kekal selepas tutup tab, dan tidak masuk dalam fail/kod simpanan.
- Tukar kod di `SUPERADMIN_CODE` dalam index.html.
