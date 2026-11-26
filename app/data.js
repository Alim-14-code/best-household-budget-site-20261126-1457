/* DompetKeluarga — data keluarga Santoso.
   Semua angka pengeluaran dihitung dari daftar transaksi di bawah,
   jadi total kategori selalu sama dengan jumlah transaksinya. */
'use strict';

const DK = {};

DK.family = {
  name: 'Keluarga Santoso',
  city: 'Jakarta',
  members: 4,
  head: 'Budi Santoso',
  income: 8500000,
  currency: 'Rp',
};

DK.categories = [
  { id: 'makanan', label: 'Makanan', color: '#d97706', budget: 2000000 },
  { id: 'transportasi', label: 'Transportasi', color: '#0284c7', budget: 800000 },
  { id: 'tagihan', label: 'Tagihan & Utilitas', color: '#7c3aed', budget: 1200000 },
  { id: 'belanja', label: 'Belanja Rumah', color: '#059669', budget: 900000 },
  { id: 'hiburan', label: 'Hiburan', color: '#db2777', budget: 600000 },
  { id: 'kesehatan', label: 'Kesehatan', color: '#dc2626', budget: 500000 },
  { id: 'pendidikan', label: 'Pendidikan', color: '#4d7c0f', budget: 500000 },
];

DK.months = [
  {
    id: '2026-09', label: 'September 2026', short: 'Sep',
    saved: 1000000,
    tx: [
      { d: 2, desc: 'Belanja mingguan', cat: 'makanan', amt: 400000 },
      { d: 8, desc: 'Makan malam keluarga', cat: 'makanan', amt: 170000 },
      { d: 12, desc: 'Belanja mingguan', cat: 'makanan', amt: 385000 },
      { d: 19, desc: 'Belanja mingguan', cat: 'makanan', amt: 395000 },
      { d: 26, desc: 'Jajan anak sekolah', cat: 'makanan', amt: 90000 },
      { d: 28, desc: 'Belanja bulanan', cat: 'makanan', amt: 280000 },
      { d: 3, desc: 'Bensin motor', cat: 'transportasi', amt: 115000 },
      { d: 9, desc: 'Tol & parkir', cat: 'transportasi', amt: 80000 },
      { d: 14, desc: 'Bensin motor', cat: 'transportasi', amt: 120000 },
      { d: 20, desc: 'Ojek online', cat: 'transportasi', amt: 135000 },
      { d: 26, desc: 'Bensin motor', cat: 'transportasi', amt: 110000 },
      { d: 29, desc: 'Cuci motor', cat: 'transportasi', amt: 130000 },
      { d: 3, desc: 'Listrik PLN', cat: 'tagihan', amt: 372000 },
      { d: 5, desc: 'Internet & TV kabel', cat: 'tagihan', amt: 299000 },
      { d: 8, desc: 'Air PDAM', cat: 'tagihan', amt: 138000 },
      { d: 12, desc: 'Iuran RT & keamanan', cat: 'tagihan', amt: 150000 },
      { d: 19, desc: 'Pulsa & paket data', cat: 'tagihan', amt: 161000 },
      { d: 5, desc: 'Sabun & deterjen', cat: 'belanja', amt: 195000 },
      { d: 13, desc: 'Peralatan dapur', cat: 'belanja', amt: 290000 },
      { d: 21, desc: 'Tisu & kebutuhan rumah', cat: 'belanja', amt: 140000 },
      { d: 27, desc: 'Gorden baru', cat: 'belanja', amt: 185000 },
      { d: 6, desc: 'Langganan streaming', cat: 'hiburan', amt: 149000 },
      { d: 14, desc: 'Nonton bioskop keluarga', cat: 'hiburan', amt: 165000 },
      { d: 24, desc: 'Buku & majalah anak', cat: 'hiburan', amt: 76000 },
      { d: 10, desc: 'Vitamin & obat', cat: 'kesehatan', amt: 140000 },
      { d: 22, desc: 'Periksa dokter umum', cat: 'kesehatan', amt: 170000 },
      { d: 2, desc: 'Les matematika anak', cat: 'pendidikan', amt: 250000 },
      { d: 15, desc: 'Alat tulis sekolah', cat: 'pendidikan', amt: 130000 },
    ],
  },
  {
    id: '2026-10', label: 'Oktober 2026', short: 'Okt',
    saved: 1000000,
    tx: [
      { d: 2, desc: 'Belanja mingguan', cat: 'makanan', amt: 410000 },
      { d: 7, desc: 'Makan malam keluarga', cat: 'makanan', amt: 175000 },
      { d: 11, desc: 'Belanja mingguan', cat: 'makanan', amt: 400000 },
      { d: 18, desc: 'Belanja mingguan', cat: 'makanan', amt: 385000 },
      { d: 24, desc: 'Jajan anak sekolah', cat: 'makanan', amt: 95000 },
      { d: 29, desc: 'Belanja bulanan', cat: 'makanan', amt: 345000 },
      { d: 3, desc: 'Bensin motor', cat: 'transportasi', amt: 118000 },
      { d: 8, desc: 'Tol & parkir', cat: 'transportasi', amt: 82000 },
      { d: 13, desc: 'Bensin motor', cat: 'transportasi', amt: 122000 },
      { d: 19, desc: 'Ojek online', cat: 'transportasi', amt: 148000 },
      { d: 25, desc: 'Bensin motor', cat: 'transportasi', amt: 125000 },
      { d: 30, desc: 'Ganti oli motor', cat: 'transportasi', amt: 125000 },
      { d: 3, desc: 'Listrik PLN', cat: 'tagihan', amt: 378000 },
      { d: 5, desc: 'Internet & TV kabel', cat: 'tagihan', amt: 299000 },
      { d: 9, desc: 'Air PDAM', cat: 'tagihan', amt: 142000 },
      { d: 12, desc: 'Iuran RT & keamanan', cat: 'tagihan', amt: 150000 },
      { d: 21, desc: 'Pulsa & paket data', cat: 'tagihan', amt: 171000 },
      { d: 6, desc: 'Sabun & deterjen', cat: 'belanja', amt: 205000 },
      { d: 14, desc: 'Peralatan dapur', cat: 'belanja', amt: 310000 },
      { d: 22, desc: 'Tisu & kebutuhan rumah', cat: 'belanja', amt: 150000 },
      { d: 28, desc: 'Rak sepatu', cat: 'belanja', amt: 175000 },
      { d: 7, desc: 'Langganan streaming', cat: 'hiburan', amt: 149000 },
      { d: 16, desc: 'Nonton bioskop keluarga', cat: 'hiburan', amt: 175000 },
      { d: 25, desc: 'Buku & majalah anak', cat: 'hiburan', amt: 86000 },
      { d: 9, desc: 'Vitamin & obat', cat: 'kesehatan', amt: 155000 },
      { d: 20, desc: 'Periksa mata anak', cat: 'kesehatan', amt: 185000 },
      { d: 2, desc: 'Les matematika anak', cat: 'pendidikan', amt: 250000 },
      { d: 16, desc: 'Buku pelajaran', cat: 'pendidikan', amt: 100000 },
    ],
  },
  {
    id: '2026-11', label: 'November 2026', short: 'Nov',
    saved: 1000000,
    tx: [
      { d: 1, desc: 'Belanja mingguan Pasar Minggu', cat: 'makanan', amt: 425000 },
      { d: 5, desc: 'Belanja mingguan', cat: 'makanan', amt: 390000 },
      { d: 9, desc: 'Makan malam keluarga', cat: 'makanan', amt: 185000 },
      { d: 14, desc: 'Belanja mingguan', cat: 'makanan', amt: 410000 },
      { d: 19, desc: 'Jajan anak sekolah', cat: 'makanan', amt: 95000 },
      { d: 23, desc: 'Belanja mingguan', cat: 'makanan', amt: 370000 },
      { d: 2, desc: 'Bensin motor', cat: 'transportasi', amt: 120000 },
      { d: 6, desc: 'Tol & parkir', cat: 'transportasi', amt: 85000 },
      { d: 11, desc: 'Bensin motor', cat: 'transportasi', amt: 125000 },
      { d: 16, desc: 'Ojek online', cat: 'transportasi', amt: 142000 },
      { d: 21, desc: 'Bensin motor', cat: 'transportasi', amt: 130000 },
      { d: 27, desc: 'Servis ringan motor', cat: 'transportasi', amt: 140000 },
      { d: 3, desc: 'Listrik PLN', cat: 'tagihan', amt: 385000 },
      { d: 5, desc: 'Internet & TV kabel', cat: 'tagihan', amt: 299000 },
      { d: 8, desc: 'Air PDAM', cat: 'tagihan', amt: 145000 },
      { d: 12, desc: 'Iuran RT & keamanan', cat: 'tagihan', amt: 150000 },
      { d: 20, desc: 'Pulsa & paket data', cat: 'tagihan', amt: 171000 },
      { d: 4, desc: 'Sabun & deterjen', cat: 'belanja', amt: 210000 },
      { d: 10, desc: 'Peralatan dapur', cat: 'belanja', amt: 325000 },
      { d: 17, desc: 'Tisu & kebutuhan rumah', cat: 'belanja', amt: 145000 },
      { d: 25, desc: 'Sprei & handuk', cat: 'belanja', amt: 185000 },
      { d: 7, desc: 'Langganan streaming', cat: 'hiburan', amt: 149000 },
      { d: 15, desc: 'Nonton bioskop keluarga', cat: 'hiburan', amt: 180000 },
      { d: 22, desc: 'Buku & majalah anak', cat: 'hiburan', amt: 96000 },
      { d: 6, desc: 'Vitamin & obat', cat: 'kesehatan', amt: 165000 },
      { d: 18, desc: 'Periksa gigi anak', cat: 'kesehatan', amt: 215000 },
      { d: 2, desc: 'Les matematika anak', cat: 'pendidikan', amt: 250000 },
      { d: 13, desc: 'Buku pelajaran', cat: 'pendidikan', amt: 170000 },
    ],
  },
];

DK.goals = [
  { id: 'darurat', name: 'Dana Darurat', note: 'Jaring pengaman 3 bulan pengeluaran', target: 12000000, saved: 7250000 },
  { id: 'liburan', name: 'Liburan Keluarga', note: 'Liburan akhir tahun ke Yogyakarta', target: 6000000, saved: 3800000 },
  { id: 'motor', name: 'DP Motor', note: 'Uang muka motor baru untuk Budi', target: 8000000, saved: 4150000 },
];

DK.bills = [
  { id: 'listrik', name: 'Listrik PLN', due: 10, month: 'Nov', amt: 385000, paid: true },
  { id: 'internet', name: 'Internet & TV kabel', due: 5, month: 'Nov', amt: 299000, paid: true },
  { id: 'air', name: 'Air PDAM', due: 15, month: 'Nov', amt: 145000, paid: true },
  { id: 'iuran', name: 'Iuran RT & keamanan', due: 12, month: 'Nov', amt: 150000, paid: true },
  { id: 'pulsa', name: 'Pulsa & paket data', due: 21, month: 'Nov', amt: 171000, paid: true },
  { id: 'bpjs', name: 'BPJS Kesehatan', due: 20, month: 'Nov', amt: 280000, paid: false },
  { id: 'cicilan', name: 'Cicilan motor', due: 25, month: 'Nov', amt: 650000, paid: false },
  { id: 'asuransi', name: 'Asuransi kendaraan', due: 28, month: 'Nov', amt: 320000, paid: false },
  { id: 'sampah', name: 'Iuran sampah & kebersihan', due: 30, month: 'Nov', amt: 75000, paid: false },
];

DK.report = [
  { m: 'Jun', spent: 5310000 },
  { m: 'Jul', spent: 5480000 },
  { m: 'Agu', spent: 5350000 },
  { m: 'Sep', spent: 5420000 },
  { m: 'Okt', spent: 5610000 },
  { m: 'Nov', spent: 5857000 },
];

/* ---- hitung-hitungan: selalu diturunkan dari transaksi ---- */
DK.categoryActual = function (month, catId) {
  let sum = 0;
  for (const t of month.tx) if (t.cat === catId) sum += t.amt;
  return sum;
};

DK.totalSpent = function (month) {
  let sum = 0;
  for (const t of month.tx) sum += t.amt;
  return sum;
};

DK.totalBudget = function () {
  let sum = 0;
  for (const c of DK.categories) sum += c.budget;
  return sum;
};

DK.remaining = function (month) {
  return DK.family.income - DK.totalSpent(month) - month.saved;
};

DK.unpaidBills = function () {
  return DK.bills.filter(function (b) { return !b.paid; });
};

DK.unpaidTotal = function () {
  let sum = 0;
  for (const b of DK.unpaidBills()) sum += b.amt;
  return sum;
};

DK.formatIDR = function (n) {
  return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

DK.formatShort = function (n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 2).replace('.', ',') + ' jt';
  return 'Rp ' + (n / 1000) + ' rb';
};

DK.pct = function (part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
};
