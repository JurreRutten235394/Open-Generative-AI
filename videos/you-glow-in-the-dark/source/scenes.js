// You glow in the dark (Kobayashi et al. 2009): fully drawn
const GLOWC = "#BFF6FF", WARM = "#FFE9A8";
const S2 = C.l2 - 0.3, S3 = C.l3 - 0.3, S4 = C.l4 - 0.3, S5 = C.l5 - 0.3, S6 = C.l6 - 0.3, S7 = C.l7 - 0.3, S8 = C.l8 - 0.3;

// ---------- glowing body: silhouette, blurred aura, and photons drifting off the skin ----------
const GU = 860, PAD = 110;
const SIL = document.createElement("canvas"); SIL.width = BW; SIL.height = BHh;
{ const c = SIL.getContext("2d"); c.fillStyle = "#FFFFFF"; bodyShapes(c, GU, {}); }
const BFILL = document.createElement("canvas"); BFILL.width = BW; BFILL.height = BHh;
{ const c = BFILL.getContext("2d"); c.drawImage(SIL, 0, 0); c.globalCompositeOperation = "source-in";
  const g = c.createLinearGradient(0, 40, 0, 40 + GU); g.addColorStop(0, "#F4FFFF"); g.addColorStop(0.45, "#9FEFFF"); g.addColorStop(1, "#3FB8D8");
  c.fillStyle = g; c.fillRect(0, 0, BW, BHh);
  c.globalCompositeOperation = "source-atop";
  const hx = BW / 2, hy = 40 + 0.07 * GU;
  for (const [x, y, r, a] of [[hx - 0.026 * GU, hy + 0.012 * GU, 0.03 * GU, 0.95], [hx + 0.026 * GU, hy + 0.012 * GU, 0.03 * GU, 0.95], [hx, hy - 0.03 * GU, 0.03 * GU, 0.6]]) {
    const rg = c.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(255,250,215,${a})`); rg.addColorStop(1, "rgba(255,250,215,0)"); c.fillStyle = rg; c.fillRect(0, 0, BW, BHh); } }
const GLW = document.createElement("canvas"); GLW.width = BW + 2 * PAD; GLW.height = BHh + 2 * PAD;
{ const tmp = document.createElement("canvas"); tmp.width = BW; tmp.height = BHh; const t2 = tmp.getContext("2d");
  t2.drawImage(SIL, 0, 0); t2.globalCompositeOperation = "source-in"; t2.fillStyle = GLOWC; t2.fillRect(0, 0, BW, BHh);
  const c = GLW.getContext("2d"); c.filter = "blur(38px)"; c.drawImage(tmp, PAD, PAD); c.drawImage(tmp, PAD, PAD); c.filter = "blur(12px)"; c.drawImage(tmp, PAD, PAD); }
const PHOT = [];
{ const d = SIL.getContext("2d").getImageData(0, 0, BW, BHh).data, A = (x, y) => (x < 0 || y < 0 || x >= BW || y >= BHh) ? 0 : d[(y * BW + x) * 4 + 3];
  let tries = 0; while (PHOT.length < 150 && tries++ < 40000) { const x = Math.floor(rnd() * BW), y = Math.floor(rnd() * BHh);
    if (A(x, y) > 0 && (A(x + 14, y) === 0 || A(x - 14, y) === 0 || A(x, y - 14) === 0)) {
      const sx = x < BW / 2 ? -1 : 1, ang = -Math.PI / 2 + sx * (0.5 + rnd() * 0.9);
      PHOT.push({ x, y, dx: Math.cos(ang), dy: Math.sin(ang), ph: rnd(), sp: 0.25 + rnd() * 0.3, r: 2 + rnd() * 2.5 }); } } }
function glowBody(x, top, sc, g, t, photons = 1) {
  if (g <= 0) return;
  const ox = x - (BW / 2) * sc, oy = top - 40 * sc;
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = clamp(g * (0.8 + 0.12 * Math.sin(t * 2.2))); ctx.drawImage(GLW, ox - PAD * sc, oy - PAD * sc, GLW.width * sc, GLW.height * sc);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(g); ctx.drawImage(BFILL, ox, oy, BW * sc, BHh * sc); ctx.restore();
  if (photons > 0) for (const p of PHOT) { const q = (t * p.sp + p.ph) % 1;
    disc(ox + (p.x + p.dx * q * 150) * sc, oy + (p.y + p.dy * q * 150) * sc, p.r * sc, "#E8FFFF", g * photons * Math.sin(Math.PI * q) * 0.9, 8); }
}
function hook(t, p) {
  title("YOU GLOW IN THE DARK", 540, T1, 100, WHITE, p);
  title("YOU JUST CAN'T SEE IT", 540, T2, 66, TEAL, p);
  glowBody(540, 520, 1, p, t);
}

// ---------- the dark room and the camera ----------
function camIcon(x, y, a, t) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = "#8A95BF"; ctx.lineWidth = 8; ctx.lineCap = "round";
  for (const dx of [-60, 0, 60]) { ctx.beginPath(); ctx.moveTo(x + 40, y + 70); ctx.lineTo(x + 40 + dx, y + 330); ctx.stroke(); }
  ctx.fillStyle = "#2A3366"; ctx.beginPath(); ctx.roundRect(x - 40, y - 70, 190, 140, 22); ctx.fill();
  ctx.strokeStyle = "#AEB8E6"; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#1A2046"; ctx.beginPath(); ctx.roundRect(x - 110, y - 50, 80, 100, 14); ctx.fill(); ctx.stroke();
  disc(x - 112, y, 46, "#0B0F24"); arcP(x - 112, y, 46, 1, "#AEB8E6", 5); disc(x - 112, y, 22, "#2EE6C5", 0.5 + 0.3 * Math.sin(t * 3), 16);
  disc(x + 120, y - 44, 9, "#FF4D8D", 0.6 + 0.4 * Math.sin(t * 5), 10);
  ctx.restore();
}
function room(t, out) {
  const p = io(t, C.l2 - 0.2, 0.6, out);
  panel(60, 470, 960, 980, 40, p, "#03040C", "#020309", "rgba(150,165,220,0.5)");
  label("PITCH-BLACK ROOM", 100, 520, 34, DIM, io(t, C.pitch - 0.3, 0.4, out), "left", 700);
  stamp("2009 · JAPAN", 790, 540, io(t, C.y2009 - 0.2, 0.35, out), YEL, 360, 48, 0.05);
  const g = 0.07 + 0.93 * eo(P(t, C.glowed - 0.5, 0.9));
  glowBody(330, 640, 0.82, p * g, t, P(t, C.glowed - 0.4, 0.6));
  const pc = io(t, C.camera - 0.4, 0.5, out);
  camIcon(840, 900, pc, t);
  label("SEES SINGLE PHOTONS", 800, 1300, 36, TEAL, io(t, C.single - 0.3, 0.4, out), "center", 700);
  // single particles of light flying into the lens
  if (pc > 0) for (let k = 0; k < 10; k++) { const q = ((t - C.single) * 0.7 + k / 10) % 1; if (t < C.single - 0.3) break;
    const x0 = 420, y0 = 760 + (k % 5) * 70, x1 = 728, y1 = 900; disc(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, 5, "#E8FFFF", pc * Math.sin(Math.PI * q), 12); }
  label("VISIBLE LIGHT", 330, 1395, 44, WHITE, io(t, C.visible - 0.3, 0.4, out), "center", 700);
}

// ---------- 1,000 lights: what your eyes would need ----------
function grid(t, out) {
  const p = io(t, C.l4 - 0.2, 0.5, out), cols = 40, rows = 25, x0 = 120, y0 = 640, cw = 21, ch = 24;
  panel(90, 470, 900, 960, 36, p);
  const n = Math.max(1, Math.floor(1000 * eio(P(t, C.faint - 0.2, 1.3))));
  label("YOUR GLOW", 540, 540, 40, TEAL, p, "center", 700);
  for (let i = 0; i < 1000; i++) { const c = i % cols, r = Math.floor(i / cols), x = x0 + c * cw + cw / 2, y = y0 + r * ch + ch / 2;
    disc(x, y, 6.5, i < n ? (i === 0 ? "#E8FFFF" : WARM) : "#2A3366", p * (i < n ? 1 : 0.7), i === 0 ? 14 : 0); }
  if (n === 1) { arcP(x0 + cw / 2, y0 + ch / 2, 22 + 4 * Math.sin(t * 6), 1, TEAL, 4); }
  bigNumber("×" + fmt(n), 540, 1330, 92, n > 1 ? YEL : TEAL, p);
  label("TO SEE IT, IT WOULD NEED TO BE 1,000× BRIGHTER", 540, 1405, 30, DIM, io(t, C.eyes - 0.3, 0.4, out), "center", 700);
}

// ---------- the face: cheeks brightest ----------
function face(t, out) {
  const p = io(t, C.l5 - 0.2, 0.6, out), cx = 540, cy = 830;
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const head = new Path2D(); head.ellipse(cx, cy, 215, 275, 0, 0, Math.PI * 2);
  const neck = new Path2D(); neck.rect(cx - 95, cy + 210, 190, 190);
  const sh = new Path2D(); sh.ellipse(cx, cy + 520, 400, 160, 0, Math.PI, 0); sh.closePath();
  for (const s of [sh, neck, head]) { ctx.fillStyle = "#1B1440"; ctx.fill(s); }
  ctx.save(); ctx.clip(head);
  const spots = [[cx - 115, cy + 60, 150, 1.0, "cheeks"], [cx + 115, cy + 60, 150, 1.0, "cheeks"], [cx, cy - 170, 140, 0.62, "face"]];
  for (const [x, y, r, k, cue] of spots) { const a = k * io(t, C[cue] - 0.4, 0.5, out) * (0.85 + 0.15 * Math.sin(t * 2.4));
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(255,246,190,${a})`); rg.addColorStop(0.45, `rgba(255,120,90,${a * 0.75})`); rg.addColorStop(1, "rgba(120,40,160,0)");
    ctx.fillStyle = rg; ctx.fillRect(cx - 260, cy - 300, 520, 600); }
  ctx.restore();
  ctx.save(); ctx.clip(neck); { const a = 0.55 * io(t, C.face - 0.2, 0.5, out), rg = ctx.createRadialGradient(cx, cy + 260, 0, cx, cy + 260, 130);
    rg.addColorStop(0, `rgba(255,150,100,${a})`); rg.addColorStop(1, "rgba(120,40,160,0)"); ctx.fillStyle = rg; ctx.fillRect(cx - 100, cy + 200, 200, 200); } ctx.restore();
  ctx.strokeStyle = "rgba(191,246,255,0.8)"; ctx.lineWidth = 5; ctx.stroke(head);
  // simple closed eyes and mouth
  ctx.strokeStyle = "rgba(191,246,255,0.7)"; ctx.lineWidth = 6; ctx.lineCap = "round";
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(cx + s * 80, cy - 30, 30, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(cx, cy + 120, 45, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.restore();
  const pc = io(t, C.cheeks - 0.3, 0.4, out);
  lineP(cx + 178, cy + 75, 780, cy + 205, pc, YEL, 5); label("BRIGHTEST", 790, cy + 210, 42, YEL, pc, "left", 700);
  label("CHEEKS", 790, cy + 258, 36, WHITE, pc, "left", 700);
  label("ILLUSTRATION BASED ON THE 2009 STUDY", 540, 1440, 26, DIM, io(t, C.face, 0.4, out), "center", 500);
}

// ---------- through the day ----------
function dayChart(t, out) {
  const p = io(t, C.l6 - 0.2, 0.5, out), x0 = 150, x1 = 950, yb = 1240, yt = 720;
  panel(80, 470, 920, 960, 36, p);
  label("GLOW BRIGHTNESS THROUGH THE DAY", 540, 535, 32, DIM, p, "center", 700);
  const hrs = [10, 13, 16, 19, 22], val = [0.22, 0.55, 1.0, 0.7, 0.5];
  const X = h => x0 + (h - 10) / 12 * (x1 - x0), Y = v => yb - v * (yb - yt);
  lineP(x0, yb, x1, yb, p, "rgba(255,255,255,0.6)", 4);
  hrs.forEach(h => label(h === 12 ? "12 PM" : h > 12 ? `${h - 12} PM` : `${h} AM`, X(h), yb + 45, 32, WHITE, p, "center", 700));
  const pts = []; for (let i = 0; i <= 60; i++) { const h = 10 + 12 * i / 60, k = Math.min(3, Math.floor((h - 10) / 3)), f = ((h - 10) - 3 * k) / 3;
    const v = val[k] + (val[k + 1] - val[k]) * (0.5 - 0.5 * Math.cos(Math.PI * f)); pts.push([X(h), Y(v)]); }
  const pr = eo(P(t, C.dimmest - 0.4, (C.four + 0.3) - (C.dimmest - 0.4)));
  ctx.save(); ctx.globalAlpha = p * 0.25; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.moveTo(x0, yb);
  const m = Math.max(1, Math.floor(pr * 60)); for (let i = 0; i <= m; i++) ctx.lineTo(...pts[i]); ctx.lineTo(pts[m][0], yb); ctx.closePath(); ctx.fill(); ctx.restore();
  polyPartial(pts, pr * p, TEAL, 9);
  hrs.forEach((h, i) => { if (pr * 12 >= (h - 10) - 0.01) disc(X(h), Y(val[i]), 13, "#E8FFFF", p, 14); });
  const pd = io(t, C.dimmest - 0.3, 0.4, out); label("DIMMEST", X(10) + 12, Y(val[0]) + 52, 38, WHITE, pd, "left", 700);
  const pk = io(t, C.four - 0.3, 0.4, out);
  burst(X(16), Y(1), C.four - 0.1, t, YEL, 14, 110);
  label("PEAK: 4 PM", X(16), Y(1) - 70, 48, YEL, pk, "center", 700);
  label("MEASURED FROM 10 AM TO 10 PM", 540, 1400, 28, DIM, io(t, C.day6, 0.4, out), "center", 500);
}

// ---------- not heat: chemistry inside your cells ----------
function thermo(x, y, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = "#2A3366"; ctx.beginPath(); ctx.roundRect(x - 30, y - 220, 60, 260, 30); ctx.fill(); disc(x, y + 60, 56, "#2A3366");
  ctx.fillStyle = "#E8344E"; ctx.fillRect(x - 13, y - 120, 26, 170); disc(x, y + 60, 38, "#E8344E");
  ctx.restore();
  const s = 110; lineP(x - s, y - s - 40, x + s, y + s - 40, a, "#FF4D8D", 18); lineP(x + s, y - s - 40, x - s, y + s - 40, a, "#FF4D8D", 18);
}
function cell(cx, cy, t, a, sparks) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  const rg = ctx.createRadialGradient(cx - 40, cy - 40, 20, cx, cy, 230); rg.addColorStop(0, "#2B5E77"); rg.addColorStop(1, "#14304A");
  ctx.fillStyle = rg; ctx.beginPath(); for (let i = 0; i <= 64; i++) { const ang = i / 64 * Math.PI * 2, r = 220 + 10 * Math.sin(ang * 5 + t * 1.5); i ? ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r) : ctx.moveTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r); }
  ctx.closePath(); ctx.fill(); ctx.strokeStyle = TEAL; ctx.lineWidth = 6; ctx.stroke();
  disc(cx + 30, cy - 10, 62, "#5B3C8F"); arcP(cx + 30, cy - 10, 62, 1, "#B79CFF", 4);
  for (const [mx, my, rot] of [[cx - 120, cy + 70, 0.4], [cx + 110, cy + 120, -0.3], [cx - 80, cy - 120, -0.8]]) {
    ctx.save(); ctx.translate(mx, my); ctx.rotate(rot); ctx.fillStyle = "#E0734A"; ctx.beginPath(); ctx.ellipse(0, 0, 58, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#FFC08A"; ctx.lineWidth = 3; ctx.beginPath(); for (let k = -4; k <= 4; k++) ctx.lineTo(k * 12, k % 2 ? -12 : 12); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  if (sparks > 0) for (let k = 0; k < 14; k++) { const q = (t * 0.6 + k / 14) % 1, ang = k * 2.39, r0 = 60 + (k * 37) % 120, r = r0 + q * 260;
    disc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 6, "#E8FFFF", a * sparks * Math.sin(Math.PI * q), 14); }
}

function render(t) {
  background(t);

  // ===== 1. Hook: complete from frame one =====
  camera(t, -0.3, S2, () => hook(t, ON(t, S2)));

  // ===== 2-3. The pitch-black room, the camera, and the glow =====
  camera(t, S2, S4, () => {
    title("A PITCH-BLACK ROOM", 540, T1, 100, WHITE, io(t, C.l2 - 0.05, 0.5, S3));
    title("AND A SUPER-SENSITIVE CAMERA", 540, T2, 58, TEAL, io(t, C.camera - 0.4, 0.5, S3));
    title("THEY GLOWED", 540, T1, 124, WHITE, io(t, C.l3 - 0.05, 0.5, S4));
    title("REAL LIGHT FROM THEIR SKIN", 540, T2, 62, TEAL, io(t, C.visible - 0.3, 0.5, S4));
    room(t, S4);
  });

  // ===== 4. 1,000 times too faint =====
  camera(t, S4, S5, () => {
    title("1,000× TOO FAINT", 540, T1, 116, WHITE, io(t, C.l4 - 0.05, 0.5, S5));
    title("FOR YOUR EYES TO SEE", 540, T2, 70, TEAL, io(t, C.faint - 0.3, 0.5, S5));
    grid(t, S5);
  });

  // ===== 5. Brightest on the face =====
  camera(t, S5, S6, () => {
    title("BRIGHTEST ON YOUR FACE", 540, T1, 92, WHITE, io(t, C.l5 - 0.05, 0.5, S6));
    title("ESPECIALLY YOUR CHEEKS", 540, T2, 66, YEL, io(t, C.cheeks - 0.4, 0.5, S6));
    face(t, S6);
  });

  // ===== 6. Through the day =====
  camera(t, S6, S7, () => {
    title("IT CHANGES ALL DAY", 540, T1, 104, WHITE, io(t, C.l6 - 0.05, 0.5, S7));
    title("BRIGHTEST AROUND 4 PM", 540, T2, 70, YEL, io(t, C.brightest6 - 0.3, 0.5, S7));
    dayChart(t, S7);
  });

  // ===== 7. Not heat: chemistry in your cells =====
  camera(t, S7, S8, () => {
    title("NOT BODY HEAT", 540, T1, 118, WHITE, io(t, C.l7 - 0.05, 0.5, S8));
    title("TINY REACTIONS IN YOUR CELLS", 540, T2, 58, TEAL, io(t, C.scientists7 - 0.2, 0.5, S8));
    const ph = io(t, C.l7 - 0.2, 0.5, S8);
    thermo(540, 820, ph * (1 - P(t, C.scientists7 - 0.3, 0.5)));
    label("NOT INFRARED HEAT", 540, 1000, 40, PINK, ph * (1 - P(t, C.scientists7 - 0.3, 0.4)), "center", 700);
    const pcell = io(t, C.scientists7 - 0.2, 0.6, S8);
    cell(540, 1010, t, pcell, P(t, C.reactions - 0.6, 0.5));
    label("CELLS TURNING FOOD INTO ENERGY", 540, 1335, 36, WHITE, io(t, C.burn - 0.5, 0.4, S8), "center", 700);
    label("GIVE OFF TINY FLASHES OF LIGHT", 540, 1385, 36, TEAL, io(t, C.burn - 0.3, 0.4, S8), "center", 700);
  });

  // ===== 8. Loop back to the opening =====
  camera(t, S8, TL.total, () => {
    hook(t, io(t, C.l8 - 0.1, 0.5, null));
    stamp("THEY'RE RIGHT", 540, 960, io(t, C.right - 0.15, 0.3, null), YEL, 460, 56, -0.06);
  });
  subscribePill(t, C.glowing8, 1430);

  for (const ts of [S2, S4, S5, S6, S7, S8]) sweep(t, ts);
  finishFrame(t);
  captions(Math.max(t, TL.captions[0].s));
}
