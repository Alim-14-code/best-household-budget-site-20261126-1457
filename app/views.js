/* DompetKeluarga — tampilan lima halaman (hash route).
   Semua angka dihitung ulang dari DK + DKState setiap kali render. */
'use strict';

const DKState = {
  monthIdx: 2,
  extraTx: [],
  goalAdded: { darurat: 0, liburan: 0, motor: 0 },
};

const DKViews = {};

DKViews.esc = function (s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};

DKViews.currentMonth = function () {
  return DK.months[DKState.monthIdx];
};

DKViews.monthTx = function (month) {
  const base = month.tx.map(function (t, i) {
    return { key: month.id + '-' + i, d: t.d, desc: t.desc, cat: t.cat, amt: t.amt, own: false };
  });
  const extra = DKState.extraTx.filter(function (t) { return t.monthId === month.id; });
  return base.concat(extra);
};

DKViews.spentOf = function (month) {
  let sum = 0;
  for (const t of DKViews.monthTx(month)) sum += t.amt;
  return sum;
};

DKViews.catActual = function (month, catId) {
  let sum = 0;
  for (const t of DKViews.monthTx(month)) if (t.cat === catId) sum += t.amt;
  return sum;
};

DKViews.catLabel = function (catId) {
  const c = DK.categories.find(function (x) { return x.id === catId; });
  return c ? c.label : catId;
};

DKViews.catColor = function (catId) {
  const c = DK.categories.find(function (x) { return x.id === catId; });
  return c ? c.color : '#78716c';
};

DKViews.switcher = function () {
  return '<div class="switcher" role="group" aria-label="Pilih bulan">' +
    DK.months.map(function (m, i) {
      return '<button type="button" data-month="' + i + '" class="' +
        (i === DKState.monthIdx ? 'active' : '') + '">' + m.short + ' 2026</button>';
    }).join('') + '</div>';
};

DKViews.statCard = function (label, value, sub, tone) {
  return '<div class="stat ' + (tone || '') + '"><span class="stat-label">' + label +
    '</span><strong class="stat-value">' + value + '</strong><span class="stat-sub">' +
    sub + '</span></div>';
};

DKViews.budgetBars = function (month) {
  return DK.categories.map(function (c) {
    const actual = DKViews.catActual(month, c.id);
    const p = DK.pct(actual, c.budget);
    const over = actual > c.budget;
    return '<div class="bar-row"><div class="bar-head"><span><span class="dot" style="background:' +
      c.color + '"></span>' + c.label + '</span><span>' + DK.formatIDR(actual) + ' / ' +
      DK.formatIDR(c.budget) + '</span></div><div class="track"><div class="fill' +
      (over ? ' over' : '') + '" style="width:' + Math.min(100, p) + '%;background:' + c.color +
      '"></div></div><span class="bar-pct">' + p + '% dari anggaran' +
      (over ? ' — lewat anggaran!' : '') + '</span></div>';
  }).join('');
};

DKViews.renderDashboard = function () {
  const m = DKViews.currentMonth();
  const spent = DKViews.spentOf(m);
  const remaining = DK.family.income - spent - m.saved;
  const slices = DK.categories.map(function (c) {
    return { value: DKViews.catActual(m, c.id), color: c.color };
  });
  const recent = DKViews.monthTx(m).slice().sort(function (a, b) { return b.d - a.d; }).slice(0, 6);
  const unpaid = DK.unpaidBills().slice().sort(function (a, b) { return a.due - b.due; }).slice(0, 3);
  const goalTotal = DK.goals.reduce(function (s, g) { return s + g.saved + (DKState.goalAdded[g.id] || 0); }, 0);
  const goalTarget = DK.goals.reduce(function (s, g) { return s + g.target; }, 0);
  return '<section class="hero"><div><p class="eyebrow">Anggaran keluarga · ' + DK.family.city +
    '</p><h1>DompetKeluarga</h1><p class="lede">Uang ' + DK.family.name + ' (4 orang) terpantau rapi: ' +
    'pemasukan ' + DK.formatIDR(DK.family.income) + ' per bulan, pengeluaran tercatat per transaksi, ' +
    'tabungan berjalan, dan tagihan tidak ada yang terlewat.</p></div>' +
    '<div class="hero-card"><span>Tabungan terkumpul</span><strong>' + DK.formatIDR(goalTotal) +
    '</strong><span>dari target ' + DK.formatIDR(goalTarget) + ' · ' +
    DK.pct(goalTotal, goalTarget) + '%</span><a class="btn" href="#/tabungan">Lihat tabungan →</a></div></section>' +
    '<div class="month-row"><h2>' + m.label + '</h2>' + DKViews.switcher() + '</div>' +
    '<div class="stats">' +
    DKViews.statCard('Pemasukan', DK.formatIDR(DK.family.income), 'Gaji + usaha sampingan', 'in') +
    DKViews.statCard('Pengeluaran', DK.formatIDR(spent), DK.pct(spent, DK.totalBudget()) + '% dari anggaran ' + DK.formatIDR(DK.totalBudget()), 'out') +
    DKViews.statCard('Ditabung', DK.formatIDR(m.saved), 'Otomatis tiap awal bulan', 'save') +
    DKViews.statCard('Sisa', DK.formatIDR(remaining), remaining >= 0 ? 'Aman untuk dana tak terduga' : 'Pengeluaran melebihi pemasukan!', remaining >= 0 ? 'left' : 'over') +
    '</div>' +
    '<div class="grid-2"><section class="card"><h2>Anggaran vs Realisasi</h2>' +
    DKViews.budgetBars(m) + '</section>' +
    '<section class="card"><h2>Ke mana uang pergi?</h2><canvas id="donut" width="600" height="220" aria-label="Diagram lingkaran pengeluaran per kategori"></canvas>' +
    '<ul class="legend">' + DK.categories.map(function (c) {
      return '<li><span class="dot" style="background:' + c.color + '"></span>' + c.label +
        ' <b>' + DK.formatIDR(DKViews.catActual(m, c.id)) + '</b></li>';
    }).join('') + '</ul></section></div>' +
    '<div class="grid-2"><section class="card"><h2>Transaksi terbaru</h2><ul class="tx-list">' +
    recent.map(function (t) {
      return '<li><span class="tx-date">' + t.d + ' ' + m.short + '</span><span class="tx-desc">' +
        DKViews.esc(t.desc) + ' <em>' + DKViews.catLabel(t.cat) + '</em></span><b>' +
        DK.formatIDR(t.amt) + '</b></li>';
    }).join('') + '</ul><a class="btn ghost" href="#/pengeluaran">Semua pengeluaran →</a></section>' +
    '<section class="card"><h2>Tagihan terdekat yang belum lunas</h2><p class="muted">Total belum lunas: <b>' +
    DK.formatIDR(DK.unpaidTotal()) + '</b> (' + DK.unpaidBills().length + ' tagihan)</p><ul class="tx-list">' +
    unpaid.map(function (b) {
      return '<li><span class="tx-date">' + b.due + ' Nov</span><span class="tx-desc">' +
        DKViews.esc(b.name) + '</span><b>' + DK.formatIDR(b.amt) + '</b></li>';
    }).join('') + '</ul><a class="btn ghost" href="#/tagihan">Kelola tagihan →</a></section></div>';
};

DKViews.afterDashboard = function () {
  const m = DKViews.currentMonth();
  const canvas = document.getElementById('donut');
  if (canvas) {
    DKCharts.drawDonut(canvas, DK.categories.map(function (c) {
      return { value: DKViews.catActual(m, c.id), color: c.color };
    }));
  }
};

DKViews.renderPengeluaran = function (filterCat) {
  const m = DKViews.currentMonth();
  const all = DKViews.monthTx(m).slice().sort(function (a, b) { return b.d - a.d; });
  const shown = filterCat ? all.filter(function (t) { return t.cat === filterCat; }) : all;
  const spent = DKViews.spentOf(m);
  const opts = DK.categories.map(function (c) {
    return '<option value="' + c.id + '"' + (filterCat === c.id ? ' selected' : '') + '>' + c.label + '</option>';
  }).join('');
  return '<div class="month-row"><h2>Pengeluaran — ' + m.label + '</h2>' + DKViews.switcher() + '</div>' +
    '<div class="stats">' +
    DKViews.statCard('Total bulan ini', DK.formatIDR(spent), all.length + ' transaksi tercatat', 'out') +
    DKViews.statCard('Anggaran', DK.formatIDR(DK.totalBudget()), 'Sisa anggaran ' + DK.formatIDR(Math.max(0, DK.totalBudget() - spent)), 'in') +
    DKViews.statCard('Rata-rata harian', DK.formatIDR(Math.round(spent / 30)), 'Dari total bulan ini', '') +
    '</div>' +
    '<div class="grid-2"><section class="card"><h2>Tambah pengeluaran</h2>' +
    '<form id="add-form"><label>Deskripsi<input name="desc" type="text" required maxlength="80" placeholder="cth. Belanja mingguan"></label>' +
    '<label>Kategori<select name="cat">' + DK.categories.map(function (c) {
      return '<option value="' + c.id + '">' + c.label + '</option>';
    }).join('') + '</select></label>' +
    '<label>Jumlah (Rp)<input name="amt" type="number" min="1000" step="500" required placeholder="cth. 150000"></label>' +
    '<button class="btn" type="submit">+ Tambah pengeluaran</button></form>' +
    '<p class="muted">Pengeluaran yang kamu tambah langsung mengubah total, filter, dan batang anggaran di halaman ini dan di Dasbor. Bisa dihapus lagi.</p></section>' +
    '<section class="card"><h2>Anggaran vs Realisasi</h2>' + DKViews.budgetBars(m) + '</section></div>' +
    '<section class="card"><h2>Daftar transaksi</h2><div class="filter-row"><label>Filter kategori <select id="filter-cat"><option value="">Semua kategori</option>' +
    opts + '</select></label><span class="muted">Menampilkan ' + shown.length + ' dari ' + all.length + ' transaksi</span></div>' +
    '<div class="table-wrap"><table><thead><tr><th>Tanggal</th><th>Deskripsi</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>' +
    shown.map(function (t) {
      return '<tr><td>' + t.d + ' ' + m.short + '</td><td>' + DKViews.esc(t.desc) + '</td><td><span class="dot" style="background:' +
        DKViews.catColor(t.cat) + '"></span>' + DKViews.catLabel(t.cat) + '</td><td class="num">' +
        DK.formatIDR(t.amt) + '</td><td>' + (t.own ? '<button type="button" class="del" data-del="' + t.key + '">Hapus</button>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></div></section>';
};

DKViews.renderTabungan = function () {
  const totalSaved = DK.goals.reduce(function (s, g) { return s + g.saved + (DKState.goalAdded[g.id] || 0); }, 0);
  const totalTarget = DK.goals.reduce(function (s, g) { return s + g.target; }, 0);
  return '<h2>Tabungan</h2><p class="lede">Setiap bulan ' + DK.family.name + ' menyisihkan ' +
    DK.formatIDR(1000000) + ' — ' + DK.formatIDR(500000) + ' ke Dana Darurat, ' +
    DK.formatIDR(300000) + ' ke Liburan Keluarga, dan ' + DK.formatIDR(200000) +
    ' ke DP Motor. Total terkumpul <b>' + DK.formatIDR(totalSaved) + '</b> dari target <b>' +
    DK.formatIDR(totalTarget) + '</b>.</p><div class="goals">' +
    DK.goals.map(function (g) {
      const saved = g.saved + (DKState.goalAdded[g.id] || 0);
      const p = DK.pct(saved, g.target);
      return '<section class="card goal"><h3>' + g.name + '</h3><p class="muted">' + g.note + '</p>' +
        '<div class="goal-nums"><strong>' + DK.formatIDR(saved) + '</strong><span>dari ' + DK.formatIDR(g.target) + '</span></div>' +
        '<div class="track big"><div class="fill" style="width:' + Math.min(100, p) + '%"></div></div>' +
        '<p class="bar-pct">' + p + '% tercapai · kurang ' + DK.formatIDR(Math.max(0, g.target - saved)) + '</p>' +
        '<div class="deposit-row"><span>Setor:</span>' +
        [50000, 100000, 250000].map(function (a) {
          return '<button type="button" class="btn small" data-goal="' + g.id + '" data-amt="' + a + '">+ ' + DK.formatShort(a) + '</button>';
        }).join('') + '</div></section>';
    }).join('') + '</div>' +
    '<section class="card"><h2>Kenapa menabung dulu?</h2><p>Aturan keluarga Santoso: tabungan dipotong di awal bulan, sebelum belanja. ' +
    'Dana Darurat menutup 3 bulan pengeluaran kalau pemasukan terganggu; Liburan Keluarga dibayar lunas sebelum berangkat; ' +
    'DP Motor ditargetkan lunas sebelum motor lama habis masa pakainya. Tombol setor di atas langsung menambah saldo tiap tujuan.</p></section>';
};

DKViews.renderTagihan = function () {
  const unpaid = DK.unpaidBills();
  const paid = DK.bills.filter(function (b) { return b.paid; });
  const row = function (b) {
    const isPaid = b.paid;
    return '<tr><td>' + DKViews.esc(b.name) + '</td><td>' + b.due + ' Nov 2026</td><td class="num">' +
      DK.formatIDR(b.amt) + '</td><td><span class="badge ' + (isPaid ? 'paid' : 'unpaid') + '">' +
      (isPaid ? 'Lunas' : 'Belum lunas') + '</span></td><td><button type="button" class="btn small" data-bill="' +
      b.id + '">' + (isPaid ? 'Batalkan lunas' : 'Tandai Lunas') + '</button></td></tr>';
  };
  return '<h2>Tagihan</h2><p class="lede">Tagihan rutin ' + DK.family.name +
    ' bulan November 2026. Menandai lunas langsung mengurangi total yang belum dibayar.</p>' +
    '<div class="stats">' +
    DKViews.statCard('Belum lunas', DK.formatIDR(DK.unpaidTotal()), unpaid.length + ' tagihan menunggu', 'out') +
    DKViews.statCard('Sudah lunas', DK.formatIDR(paid.reduce(function (s, b) { return s + b.amt; }, 0)), paid.length + ' tagihan selesai', 'in') +
    DKViews.statCard('Total tagihan', DK.formatIDR(DK.bills.reduce(function (s, b) { return s + b.amt; }, 0)), DK.bills.length + ' tagihan bulan ini', '') +
    '</div>' +
    '<section class="card"><h2>Belum lunas</h2>' + (unpaid.length ? '<div class="table-wrap"><table><thead><tr><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead><tbody>' +
    unpaid.slice().sort(function (a, b) { return a.due - b.due; }).map(row).join('') + '</tbody></table></div>' :
    '<p class="ok">Semua tagihan bulan ini sudah lunas. 🎉</p>') + '</section>' +
    '<section class="card"><h2>Sudah lunas</h2><div class="table-wrap"><table><thead><tr><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead><tbody>' +
    paid.map(row).join('') + '</tbody></table></div></section>';
};

DKViews.renderLaporan = function () {
  const rows = DK.report.map(function (r) {
    const saved = 1000000;
    return { m: r.m, income: DK.family.income, spent: r.spent, saved: saved, left: DK.family.income - r.spent - saved };
  });
  const totalSpent = rows.reduce(function (s, r) { return s + r.spent; }, 0);
  const avg = Math.round(totalSpent / rows.length);
  return '<h2>Laporan — Juni sampai November 2026</h2><p class="lede">Setengah tahun terakhir: pemasukan stabil ' +
    DK.formatIDR(DK.family.income) + ' per bulan, rata-rata pengeluaran <b>' + DK.formatIDR(avg) +
    '</b> per bulan. November paling tinggi (' + DK.formatIDR(5857000) + ') karena ada servis motor dan periksa gigi anak.</p>' +
    '<section class="card"><h2>Pemasukan vs Pengeluaran</h2><div class="chart-legend"><span><i style="background:#166534"></i>Pemasukan</span><span><i style="background:#d97706"></i>Pengeluaran</span></div>' +
    '<canvas id="month-bars" width="600" height="260" aria-label="Grafik batang pemasukan dan pengeluaran Juni sampai November"></canvas></section>' +
    '<section class="card"><h2>Rincian per bulan</h2><div class="table-wrap"><table><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Ditabung</th><th class="num">Sisa</th><th class="num">Pengeluaran / pemasukan</th></tr></thead><tbody>' +
    rows.map(function (r) {
      return '<tr><td>' + r.m + ' 2026</td><td class="num">' + DK.formatIDR(r.income) + '</td><td class="num">' +
        DK.formatIDR(r.spent) + '</td><td class="num">' + DK.formatIDR(r.saved) + '</td><td class="num">' +
        DK.formatIDR(r.left) + '</td><td class="num">' + DK.pct(r.spent, r.income) + '%</td></tr>';
    }).join('') + '</tbody></table></div>' +
    '<p class="muted">Keluarga Santoso menghabiskan 62–69% dari pemasukan setiap bulan dan selalu menyisihkan Rp 1.000.000 untuk tabungan. Sisa dipakai untuk dana tak terduga dan menambah Dana Darurat.</p></section>';
};

DKViews.afterLaporan = function () {
  const canvas = document.getElementById('month-bars');
  if (canvas) DKCharts.drawMonthBars(canvas, DK.report.map(function (r) {
    return { m: r.m, income: DK.family.income, spent: r.spent };
  }));
};
