# DompetKeluarga — Situs Anggaran Rumah Tangga

[![Competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Alim-14-code/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Alim-14-code/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![license](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Situs anggaran rumah tangga untuk **Keluarga Santoso** — keluarga fiktif
berempat di Jakarta dengan pemasukan **Rp 8.500.000 per bulan**. Semua angka
dihitung dari daftar transaksi yang tercatat, jadi total tiap kategori selalu
sama dengan jumlah transaksinya. Situs statis tanpa build step, tanpa pustaka
luar, tanpa permintaan jaringan; berjalan di desktop maupun di ponsel.

## Angka acuan — November 2026

| | Jumlah |
|---|---|
| Pemasukan | Rp 8.500.000 |
| Pengeluaran | Rp 5.857.000 dari anggaran Rp 6.500.000 |
| Ditabung | Rp 1.000.000 |
| Sisa | Rp 1.643.000 |

Per kategori (November): Makanan Rp 1.875.000 / Rp 2.000.000, Transportasi
Rp 742.000 / Rp 800.000, Tagihan & Utilitas Rp 1.150.000 / Rp 1.200.000,
Belanja Rumah Rp 865.000 / Rp 900.000, Hiburan Rp 425.000 / Rp 600.000,
Kesehatan Rp 380.000 / Rp 500.000, Pendidikan Rp 420.000 / Rp 500.000.

Tabungan: Dana Darurat Rp 7.250.000 / Rp 12.000.000, Liburan Keluarga
Rp 3.800.000 / Rp 6.000.000, DP Motor Rp 4.150.000 / Rp 8.000.000.
Tagihan belum lunas November: Rp 1.325.000 (BPJS Kesehatan, cicilan motor,
asuransi kendaraan, iuran sampah).

## Halaman

- **#/ — Dasbor**: pemasukan vs pengeluaran, sisa, batang anggaran vs
  realisasi per kategori, diagram lingkaran, transaksi terbaru, progres
  tabungan, dan tagihan terdekat yang belum lunas. Pemilih bulan
  Sep / Okt / Nov 2026 menghitung ulang semua angka.
- **#/pengeluaran — Pengeluaran**: tambah pengeluaran (deskripsi, kategori,
  jumlah) — total, filter, dan batang anggaran langsung berubah; hapus
  pengeluaran yang kamu tambah; saring tabel per kategori.
- **#/tabungan — Tabungan**: tiga tujuan tabungan dengan bilah progres dan
  tombol setor `+ Rp 50.000 / 100.000 / 250.000` yang langsung menambah saldo.
- **#/tagihan — Tagihan**: tagihan dengan tanggal jatuh tempo dan jumlah;
  tombol **Tandai Lunas** mengubah status dan mengurangi total belum lunas.
- **#/laporan — Laporan**: grafik batang pemasukan vs pengeluaran Juni–
  November 2026 plus tabel rincian per bulan.

## Menjalankan

```sh
# layani app/ di http://localhost:8080 lalu buka di peramban
npx serve app
# atau
python3 -m http.server 8080 --directory app
```

Tidak ada langkah build. Buka `app/index.html` lewat server statis apa pun
dengan `app/` sebagai root.

## Struktur

```
main.ts                  program penyerahan (menyalin app/ + screenshots/,
                         menulis dossier.json)
app/
  index.html             kerangka halaman + navigasi lima rute hash
  style.css              gaya situs (hijau dompet, krem, amber)
  data.js                data keluarga, transaksi, tujuan, tagihan, laporan
  charts.js              grafik canvas: donat kategori + batang bulanan
  views.js               tampilan lima halaman
  main.js                router hash + penghubung semua kontrol
screenshots/             tangkapan layar situs yang berjalan
vendor/
  makefun-frontend.ts    pustaka dossier dari kit make.fun (tidak diubah)
```

## Kompetisi

Entri untuk [best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457)
di make.fun — hadiah $50, empat ronde blind, ditutup 29 November 2026.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
