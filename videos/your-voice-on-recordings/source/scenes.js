// Why your voice sounds weird on recordings: air vs bone conduction, fully drawn
const AIRC = "#2EE6C5", BONEC = "#FF4D8D", SKIN = "#F0B48A", OUTL = "#3A1D14";
const S2 = C.l2 - 0.3, S3 = C.l3 - 0.3, S4 = C.l4 - 0.3, S5 = C.l5 - 0.3, S6 = C.l6 - 0.3, S7 = C.l7 - 0.3, S8 = C.l8 - 0.3;

// ---------- phone with a playing voice note, and a cringing face ----------
const WAVE = Array.from({ length: 26 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)));
function phone(cx, cy, p, t) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = "#11152E"; ctx.strokeStyle = "#AEB8E6"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.roundRect(cx - 230, cy - 400, 460, 800, 60); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1E2550"; ctx.beginPath(); ctx.roundRect(cx - 200, cy - 360, 400, 720, 36); ctx.fill();
  ctx.fillStyle = "#0B0F24"; ctx.beginPath(); ctx.roundRect(cx - 50, cy - 385, 100, 18, 9); ctx.fill();
  // voice-note bubble
  ctx.fillStyle = "#2B6BFF"; ctx.beginPath(); ctx.roundRect(cx - 175, cy - 60, 350, 120, 50); ctx.fill();
  disc(cx - 120, cy, 34, WHITE);
  ctx.fillStyle = "#2B6BFF"; ctx.beginPath(); ctx.moveTo(cx - 130, cy - 16); ctx.lineTo(cx - 106, cy); ctx.lineTo(cx - 130, cy + 16); ctx.closePath(); ctx.fill();
  const prog = (t * 0.35) % 1;
  WAVE.forEach((v, i) => { const x = cx - 70 + i * 9.2, h = 70 * v * (0.75 + 0.25 * Math.sin(t * 9 + i));
    ctx.fillStyle = i / WAVE.length < prog ? WHITE : "rgba(255,255,255,0.45)"; ctx.fillRect(x - 3, cy - h / 2, 6, h); });
  label("0:0" + (1 + Math.floor(prog * 8)), cx + 120, cy + 95, 30, DIM, 1, "center", 700);
  ctx.restore();
}
function cringe(cx, cy, r, p, t) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(cx, cy); ctx.rotate(0.06 * Math.sin(t * 5)); const s = 0.7 + 0.3 * eo(p); ctx.scale(s, s);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, "#FFE680"); g.addColorStop(1, "#F5B400");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = OUTL; ctx.lineWidth = 8; ctx.stroke();
  ctx.lineCap = "round"; ctx.lineWidth = 10;
  for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s2 * r * 0.5, -r * 0.32); ctx.lineTo(s2 * r * 0.22, -r * 0.18); ctx.lineTo(s2 * r * 0.5, -r * 0.04); ctx.stroke(); }
  ctx.fillStyle = WHITE; ctx.beginPath(); ctx.roundRect(-r * 0.55, r * 0.2, r * 1.1, r * 0.36, 16); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 5; for (let k = 1; k < 6; k++) { const x = -r * 0.55 + k * r * 1.1 / 6; ctx.beginPath(); ctx.moveTo(x, r * 0.2); ctx.lineTo(x, r * 0.56); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.38); ctx.lineTo(r * 0.55, r * 0.38); ctx.stroke();
  ctx.restore();
}
function hook(t, p) {
  title("THAT'S YOUR REAL VOICE", 540, T1, 94, WHITE, p);
  title("THE ONE EVERYONE HEARS", 540, T2, 68, AIRC, p);
  phone(470, 930, p, t);
  cringe(820, 1210, 135, p, t);
  for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k / 3) % 1; arcP(470, 930, 260 + q * 200, 1, `rgba(46,230,197,${p * (1 - q) * 0.5})`, 5, -0.6, 1.2); }
}

// ---------- a head in profile facing right ----------
function headPath(c) {
  c.moveTo(-120, 260); c.lineTo(-112, 120); c.bezierCurveTo(-200, 80, -205, 0, -200, -60); c.bezierCurveTo(-200, -220, -110, -275, -20, -272);
  c.bezierCurveTo(90, -270, 150, -200, 150, -120); c.lineTo(160, -58); c.lineTo(206, 12); c.lineTo(166, 36); c.lineTo(171, 70); c.lineTo(160, 88);
  c.lineTo(168, 106); c.quadraticCurveTo(166, 150, 130, 162); c.quadraticCurveTo(90, 182, 40, 176); c.lineTo(30, 260); c.closePath();
}
const EAR = [-40, -10], MOUTH = [168, 88], INNER = [-8, -12];
function head(cx, cy, s, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.globalAlpha = clamp(p * 1.4);
  const hp = new Path2D(); headPath(hp);
  ctx.save(); ctx.shadowColor = "rgba(46,230,197,0.35)"; ctx.shadowBlur = 40; ctx.fillStyle = SKIN; ctx.fill(hp); ctx.restore();
  ctx.lineJoin = "round"; ctx.strokeStyle = OUTL; ctx.lineWidth = 9; ctx.stroke(hp);
  if (o.skull) { ctx.save(); ctx.clip(hp); ctx.strokeStyle = `rgba(255,77,141,${0.55 * o.skull})`; ctx.lineWidth = 16;
    ctx.beginPath(); ctx.ellipse(-25, -110, 160, 150, 0, Math.PI * 0.9, Math.PI * 2.15); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = "#6B3A26"; ctx.beginPath(); ctx.moveTo(-200, -60); ctx.bezierCurveTo(-205, -230, -110, -282, -20, -280); ctx.bezierCurveTo(90, -278, 150, -205, 150, -150);
  ctx.quadraticCurveTo(60, -200, -60, -170); ctx.quadraticCurveTo(-150, -140, -170, -40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#E39C72"; ctx.beginPath(); ctx.ellipse(EAR[0], EAR[1], 30, 48, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  disc(105, -60, 10, OUTL);
  ctx.strokeStyle = OUTL; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(150, 88); ctx.lineTo(166, 88); ctx.stroke();
  if (o.finger) { ctx.fillStyle = SKIN; ctx.strokeStyle = OUTL; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(EAR[0] - 40, EAR[1] + 10, 46, 240, 23); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(EAR[0] - 70, EAR[1] + 200, 120, 150, 40); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
const HP = (cx, cy, s, pt) => [cx + pt[0] * s, cy + pt[1] * s];
// sound through the air: dots leave the mouth, loop around the face and reach the ear
function airPath(cx, cy, s) { return [[176, 88], [330, 60], [370, -150], [210, -360], [-80, -380], [-250, -230], [-160, -40], [-52, -10]].map(pt => HP(cx, cy, s, pt)); }
function bonePath(cx, cy, s) { const a = HP(cx, cy, s, [140, 92]), b = HP(cx, cy, s, INNER), pts = [];
  for (let i = 0; i <= 16; i++) { const f = i / 16, n = [-(b[1] - a[1]), b[0] - a[0]], L = Math.hypot(...n), w = (i % 2 ? 1 : -1) * 14 * s * (i > 0 && i < 16 ? 1 : 0);
    pts.push([a[0] + (b[0] - a[0]) * f + n[0] / L * w, a[1] + (b[1] - a[1]) * f + n[1] / L * w]); } return pts; }
function pathPoint(pts, f) { let d = clamp(f) * polyLen(pts); for (let i = 1; i < pts.length; i++) { const sg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  if (d <= sg) { const q = d / sg; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q]; } d -= sg; } return pts[pts.length - 1]; }
function flow(pts, t, rate, color, a, n = 8, r = 10) { if (a <= 0) return; for (let k = 0; k < n; k++) { const q = (t * rate + k / n) % 1, pt = pathPoint(pts, q); disc(pt[0], pt[1], r, color, a * Math.sin(Math.PI * q) * 0.95 + 0.05, 14); } }
function airArcs(x, y, t, a, s = 1) { if (a <= 0) return; for (let k = 0; k < 3; k++) { const q = (t * 1.2 + k / 3) % 1; arcP(x, y, (30 + q * 120) * s, 1, `rgba(46,230,197,${a * (1 - q)})`, 6, -0.7, 1.4); } }

// ---------- waves ----------
function wave(x0, x1, y, amp, len, color, w, a, t, sp = 3) {
  if (a <= 0) return; const pts = []; for (let x = x0; x <= x1; x += 6) pts.push([x, y + amp * Math.sin((x - x0) / len * Math.PI * 2 - t * sp)]);
  ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 18; polyPartial(pts, a, color, w); ctx.restore();
}
function mic(cx, cy, s, p) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = "#C9D2F0"; ctx.strokeStyle = OUTL; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-70, -170, 140, 220, 70); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(40,50,90,0.55)"; ctx.lineWidth = 5; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-60, -130 + k * 32); ctx.lineTo(60, -130 + k * 32); ctx.stroke(); }
  ctx.strokeStyle = "#AEB8E6"; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 105, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 105); ctx.lineTo(0, 200); ctx.moveTo(-70, 200); ctx.lineTo(70, 200); ctx.stroke();
  ctx.restore();
}
function cards(t, p, out, reveal) {
  for (let i = 0; i < 9; i++) { const c = i % 3, r = Math.floor(i / 3), x = 120 + c * 290, y = 520 + r * 250, q = io(t, C.l6 + i * 0.06, 0.3, out), me = i === 4;
    if (q <= 0) continue;
    ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = me && reveal > 0 ? "rgba(255,214,64,0.18)" : "#1A2148"; ctx.strokeStyle = me && reveal > 0 ? YEL : "rgba(255,255,255,0.6)"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(x, y, 260, 210, 28); ctx.fill(); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 12; k++) { const h = 60 * WAVE[(k + i * 3) % WAVE.length]; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = me && reveal > 0 ? YEL : AIRC; ctx.fillRect(x + 50 + k * 15, y + 85 - h / 2, 8, h); ctx.restore(); }
    label(me && reveal > 0.5 ? "YOU" : `VOICE ${i + 1}`, x + 130, y + 170, 34, me && reveal > 0.5 ? YEL : WHITE, q, "center", 700);
  }
}
function starRow(x, y, n, color, a, size = 30) { if (a <= 0) return; for (let k = 0; k < n; k++) { const cx = x + k * size * 2.3;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = color; ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? size * 0.45 : size, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(cx + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); } }

function render(t) {
  background(t);

  // ===== 1. Hook: complete from frame one =====
  camera(t, -0.3, S2, () => hook(t, ON(t, S2)));

  // ===== 2. Two ways to your ears =====
  camera(t, S2, S3, () => {
    const out = S3, p = io(t, C.l2 - 0.2, 0.5, out), cx = 500, cy = 960, s = 1.35;
    title("TWO WAYS TO YOUR EARS", 540, T1, 92, WHITE, io(t, C.l2 - 0.05, 0.5, out));
    head(cx, cy, s, p, { skull: io(t, C.bones - 0.3, 0.5, out) });
    const pa = io(t, C.air2 - 0.4, 0.5, out), pb = io(t, C.bones - 0.4, 0.5, out);
    const ap = airPath(cx, cy, s), bp = bonePath(cx, cy, s);
    polyPartial(ap, pa, "rgba(46,230,197,0.35)", 6, [14, 16]); flow(ap, t, 0.45, AIRC, pa, 9, 11);
    airArcs(...HP(cx, cy, s, MOUTH), t, pa, s);
    ctx.save(); ctx.shadowColor = BONEC; ctx.shadowBlur = 20; polyPartial(bp, pb, BONEC, 8); ctx.restore(); flow(bp, t, 1.1, "#FFD0E0", pb, 5, 9);
    title("1. THROUGH THE AIR", 540, T2, 62, AIRC, pa);
    label("2. THROUGH YOUR SKULL", 540, 1440, 50, BONEC, pb, "center", 700);
  });

  // ===== 3. The skull boosts the low notes =====
  camera(t, S3, S4, () => {
    const out = S4, p = io(t, C.l3 - 0.2, 0.5, out);
    title("YOUR SKULL BOOSTS", 540, T1, 104, WHITE, io(t, C.l3 - 0.05, 0.5, out));
    title("THE LOW NOTES", 540, T2, 84, BONEC, io(t, C.low - 0.3, 0.5, out));
    panel(90, 480, 900, 520, 36, p);
    label("WHAT YOU HEAR WHEN YOU TALK", 540, 540, 32, DIM, p, "center", 700);
    const base = [0.55, 0.62, 0.7, 0.66, 0.6, 0.52, 0.44, 0.36], boost = [0.38, 0.32, 0.24, 0.14, 0.06, 0, 0, 0], pbst = eo(P(t, C.boosts - 0.2, 0.9));
    base.forEach((v, i) => { const x = 160 + i * 98, hb = 330 * v, hx = 330 * boost[i] * pbst;
      ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = AIRC; ctx.fillRect(x, 930 - hb, 70, hb); ctx.fillStyle = BONEC; ctx.shadowColor = BONEC; ctx.shadowBlur = 20 * pbst; ctx.fillRect(x, 930 - hb - hx, 70, hx); ctx.restore(); });
    label("LOW NOTES", 230, 970, 34, BONEC, p, "center", 700); label("HIGH NOTES", 850, 970, 34, AIRC, p, "center", 700);
    const pw = io(t, C.deeper - 0.4, 0.5, out);
    label("SO TO YOU, IT SOUNDS:", 540, 1100, 36, WHITE, pw, "center", 700);
    wave(140, 940, 1240, 70, 330, BONEC, 14, pw, t, 3);
    label("DEEPER AND RICHER", 540, 1390, 50, BONEC, pw, "center", 700);
  });

  // ===== 4. A microphone only hears the air =====
  camera(t, S4, S5, () => {
    const out = S5, p = io(t, C.l4 - 0.2, 0.5, out), cx = 330, cy = 820, s = 0.95;
    title("A MIC ONLY HEARS", 540, T1, 108, WHITE, io(t, C.l4 - 0.05, 0.5, out));
    title("THE AIR", 540, T2, 90, AIRC, io(t, C.air4 - 0.3, 0.5, out));
    head(cx, cy, s, p);
    const bp = bonePath(cx, cy, s); polyPartial(bp, p, "rgba(255,77,141,0.35)", 7);
    const px = io(t, C.mic - 0.2, 0.4, out), mp = HP(cx, cy, s, [90, -20]);
    lineP(mp[0] - 40, mp[1] - 40, mp[0] + 40, mp[1] + 40, px, BONEC, 12); lineP(mp[0] + 40, mp[1] - 40, mp[0] - 40, mp[1] + 40, px, BONEC, 12);
    mic(850, 860, 0.95, io(t, C.mic - 0.4, 0.5, out));
    const m = HP(cx, cy, s, [176, 88]), air = [m, [600, 900], [790, 820]];
    polyPartial(air, p, "rgba(46,230,197,0.4)", 6, [14, 16]); flow(air, t, 0.9, AIRC, p, 6, 11); airArcs(m[0], m[1], t, p, 0.9);
    const pw = io(t, C.thinner - 0.4, 0.5, out);
    label("SO THE RECORDING SOUNDS:", 540, 1130, 36, WHITE, pw, "center", 700);
    wave(140, 940, 1250, 34, 110, AIRC, 6, pw, t, 6);
    label("THINNER AND HIGHER", 540, 1390, 50, AIRC, pw, "center", 700);
  });

  // ===== 5. Try it: plug your ears =====
  camera(t, S5, S6, () => {
    const out = S6, p = io(t, C.l5 - 0.2, 0.5, out), cx = 520, cy = 930, s = 1.3;
    stamp("TRY IT", 540, T1, io(t, C.l5 - 0.1, 0.35, out), YEL, 420, 96, -0.05);
    title("PLUG YOUR EARS AND TALK", 540, T2 + 30, 66, WHITE, io(t, C.plug - 0.3, 0.5, out));
    head(cx, cy, s, p, { skull: io(t, C.boomy - 0.4, 0.5, out) * (0.7 + 0.3 * Math.sin(t * 9)), finger: io(t, C.plug - 0.2, 0.3, out) > 0 });
    const pb = io(t, C.boomy - 0.4, 0.5, out), ie = HP(cx, cy, s, INNER);
    for (let k = 0; k < 4; k++) { const q = (t * 0.9 + k / 4) % 1; arcP(ie[0], ie[1], 40 + q * 300, 1, `rgba(255,77,141,${pb * (1 - q) * 0.8})`, 10 * (1 - q) + 3); }
    const bp = bonePath(cx, cy, s); ctx.save(); ctx.shadowColor = BONEC; ctx.shadowBlur = 20; polyPartial(bp, pb, BONEC, 8); ctx.restore(); flow(bp, t, 1.1, "#FFD0E0", pb, 5, 9);
    label("THAT BOOMY SOUND = THE BONE PART", 540, 1420, 44, BONEC, io(t, C.bone5 - 0.4, 0.4, out), "center", 700);
  });

  // ===== 6. The 2013 study: a secret test =====
  camera(t, S6, S7, () => {
    const out = S7;
    title("THE TWIST", 540, T1, 124, WHITE, io(t, C.l6 - 0.05, 0.5, out));
    title("A SECRET TEST IN 2013", 540, T2, 70, YEL, io(t, C.y2013 - 0.3, 0.5, out));
    const rv = io(t, C.own6 - 0.2, 0.4, out);
    cards(t, io(t, C.l6, 0.4, out), out, rv);
    label("80 PEOPLE RATED VOICE RECORDINGS", 540, 1300, 38, WHITE, io(t, C.rated6 - 0.3, 0.4, out), "center", 700);
    label("THEIR OWN WAS HIDDEN IN THE MIX", 540, 1360, 38, YEL, io(t, C.without - 0.2, 0.4, out), "center", 700);
  });

  // ===== 7. They rated their own voice higher =====
  camera(t, S7, S8, () => {
    const out = S8, p = io(t, C.l7 - 0.2, 0.5, out);
    title("THEY LIKED THEIR OWN", 540, T1, 100, WHITE, io(t, C.l7 - 0.05, 0.5, out));
    title("VOICE MORE", 540, T2, 90, YEL, io(t, C.attractive - 0.4, 0.5, out));
    panel(90, 500, 900, 760, 36, p);
    label("HOW ATTRACTIVE THEIR VOICE SOUNDED", 540, 565, 32, DIM, p, "center", 700);
    const f1 = eo(P(t, C.own7 - 0.2, 0.9)), f2 = eo(P(t, C.others - 0.4, 0.9));
    label("RATED BY THEMSELVES", 140, 690, 42, YEL, p, "left", 700); hbar(140, 725, 800, 90, 0.8 * f1, YEL, p, 26); starRow(180, 900, 4, YEL, p * f1, 32);
    label("RATED BY OTHER PEOPLE", 140, 1030, 42, AIRC, io(t, C.others - 0.4, 0.4, out), "left", 700); hbar(140, 1065, 800, 90, 0.6 * f2, AIRC, io(t, C.others - 0.4, 0.4, out), 12);
    starRow(180, 1215, 3, AIRC, io(t, C.others, 0.4, out) * f2, 32);
    label("ILLUSTRATION · HUGHES & HARRISON, 2013", 540, 1420, 26, DIM, p, "center", 500);
  });

  // ===== 8. Loop back to the opening =====
  camera(t, S8, TL.total, () => hook(t, io(t, C.l8 - 0.1, 0.5, null)));
  subscribePill(t, C.used, 1430);

  for (const ts of [S2, S3, S4, S5, S6, S7, S8]) sweep(t, ts);
  finishFrame(t);
  captions(Math.max(t, TL.captions[0].s));
}
