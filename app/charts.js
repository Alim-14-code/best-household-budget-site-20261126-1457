/* DompetKeluarga — grafik canvas tanpa pustaka.
   drawDonut: potongan pengeluaran per kategori.
   drawBars: pemasukan vs pengeluaran Jun–Nov. */
'use strict';

const DKCharts = {};

DKCharts.setupCanvas = function (canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = heightCss;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx, w: w, h: h };
};

DKCharts.drawDonut = function (canvas, slices) {
  const box = DKCharts.setupCanvas(canvas, 220);
  const ctx = box.ctx;
  const cx = box.w / 2;
  const cy = 110;
  const outer = 92;
  const inner = 58;
  let total = 0;
  for (const s of slices) total += s.value;
  if (!total) {
    ctx.fillStyle = '#a8a29e';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada pengeluaran', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const s of slices) {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1c1917';
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(DK.formatShort(total), cx, cy - 2);
  ctx.fillStyle = '#78716c';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('total bulan ini', cx, cy + 18);
};

DKCharts.drawMonthBars = function (canvas, rows) {
  const box = DKCharts.setupCanvas(canvas, 260);
  const ctx = box.ctx;
  const padL = 8, padR = 8, padT = 14, padB = 30;
  const maxV = 9000000;
  const plotW = box.w - padL - padR;
  const plotH = box.h - padT - padB;
  const groupW = plotW / rows.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  const shortJt = function (n) {
    return (n / 1000000).toFixed(2).replace('.', ',') + ' jt';
  };
  ctx.font = '10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  rows.forEach(function (r, i) {
    const gx = padL + i * groupW + groupW / 2;
    const inH = (r.income / maxV) * plotH;
    const spH = (r.spent / maxV) * plotH;
    ctx.fillStyle = '#166534';
    ctx.fillRect(gx - barW - 2, padT + plotH - inH, barW, inH);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(gx + 2, padT + plotH - spH, barW, spH);
    ctx.fillStyle = '#57534e';
    ctx.fillText(r.m, gx, box.h - 10);
    ctx.fillStyle = '#166534';
    ctx.fillText(shortJt(r.income), gx - barW / 2 - 2, padT + plotH - inH - 5);
    ctx.fillStyle = '#92400e';
    ctx.fillText(shortJt(r.spent), gx + barW / 2 + 2, padT + plotH - spH - 5);
  });
  ctx.strokeStyle = '#e7e5e4';
  ctx.beginPath();
  ctx.moveTo(padL, padT + plotH);
  ctx.lineTo(box.w - padR, padT + plotH);
  ctx.stroke();
};
