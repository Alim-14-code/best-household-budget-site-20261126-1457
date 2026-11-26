/* DompetKeluarga — router hash + penghubung kontrol ke tampilan.
   Satu berkas ini yang mengatur: rute, ganti bulan, tambah/hapus
   pengeluaran, setor tabungan, dan tandai lunas tagihan. */
'use strict';

const DKApp = {};

DKApp.routes = {
  '/': { title: 'Dasbor', render: DKViews.renderDashboard, after: DKViews.afterDashboard },
  '/pengeluaran': { title: 'Pengeluaran', render: function () { return DKViews.renderPengeluaran(DKApp.filterCat); }, after: null },
  '/tabungan': { title: 'Tabungan', render: DKViews.renderTabungan, after: null },
  '/tagihan': { title: 'Tagihan', render: DKViews.renderTagihan, after: null },
  '/laporan': { title: 'Laporan', render: DKViews.renderLaporan, after: DKViews.afterLaporan },
};

DKApp.filterCat = '';

DKApp.currentRoute = function () {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  return DKApp.routes[path] ? path : '/';
};

DKApp.render = function () {
  const path = DKApp.currentRoute();
  const route = DKApp.routes[path];
  const app = document.getElementById('app');
  app.innerHTML = route.render();
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + path);
  });
  document.title = 'DompetKeluarga — ' + route.title;
  if (route.after) route.after();
  window.scrollTo(0, 0);
};

DKApp.addExpense = function (form) {
  const desc = form.desc.value.trim();
  const cat = form.cat.value;
  const amt = Math.round(Number(form.amt.value));
  if (!desc || !cat || !(amt >= 1000)) return;
  const month = DKViews.currentMonth();
  DKState.extraTx.push({
    key: 'own-' + Date.now(),
    monthId: month.id,
    d: 26,
    desc: desc,
    cat: cat,
    amt: amt,
    own: true,
  });
  DKApp.render();
};

DKApp.bind = function () {
  window.addEventListener('hashchange', function () {
    DKApp.filterCat = '';
    DKApp.render();
  });
  document.getElementById('app').addEventListener('click', function (ev) {
    const monthBtn = ev.target.closest('[data-month]');
    if (monthBtn) {
      DKState.monthIdx = Number(monthBtn.getAttribute('data-month'));
      DKApp.render();
      return;
    }
    const delBtn = ev.target.closest('[data-del]');
    if (delBtn) {
      const key = delBtn.getAttribute('data-del');
      DKState.extraTx = DKState.extraTx.filter(function (t) { return t.key !== key; });
      DKApp.render();
      return;
    }
    const goalBtn = ev.target.closest('[data-goal]');
    if (goalBtn) {
      const id = goalBtn.getAttribute('data-goal');
      DKState.goalAdded[id] = (DKState.goalAdded[id] || 0) + Number(goalBtn.getAttribute('data-amt'));
      DKApp.render();
      return;
    }
    const billBtn = ev.target.closest('[data-bill]');
    if (billBtn) {
      const id = billBtn.getAttribute('data-bill');
      const bill = DK.bills.find(function (b) { return b.id === id; });
      if (bill) bill.paid = !bill.paid;
      DKApp.render();
    }
  });
  document.getElementById('app').addEventListener('change', function (ev) {
    if (ev.target.id === 'filter-cat') {
      DKApp.filterCat = ev.target.value;
      DKApp.render();
    }
  });
  document.getElementById('app').addEventListener('submit', function (ev) {
    if (ev.target.id === 'add-form') {
      ev.preventDefault();
      DKApp.addExpense(ev.target);
    }
  });
  window.addEventListener('resize', function () {
    const path = DKApp.currentRoute();
    const after = DKApp.routes[path].after;
    if (after) after();
  });
};

document.addEventListener('DOMContentLoaded', function () {
  DKApp.bind();
  DKApp.render();
});
