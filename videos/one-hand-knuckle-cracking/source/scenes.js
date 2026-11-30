// One doctor cracked the knuckles of only one hand (Unger 1998; Ig Nobel 2009): fully drawn
const SKIN = "#F0B48A", SKIN_D = "#D8946A", OUTL = "#3A1D14";
const S2 = C.l2 - 0.3, S3 = C.l3 - 0.3, S4 = C.l4 - 0.3, S5 = C.l5 - 0.3, S6 = C.l6 - 0.3, S7 = C.l7 - 0.3, S8 = C.l8 - 0.3, S9 = C.l9 - 0.3;

// ---------- comic burst ----------
function jag(cx, cy, R, p, color, text, rot = 0) {
  if (p <= 0) return;
  const s = p < 1 ? eo(p) * (1 + 0.25 * Math.sin(Math.PI * p)) : 1;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath();
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = i % 2 ? R * 0.62 : R * (1 + 0.08 * Math.sin(i * 1.7)); i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  ctx.closePath(); ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 30; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 7; ctx.strokeStyle = DARK; ctx.lineJoin = "round"; ctx.stroke();
  if (text) { ctx.fillStyle = DARK; ctx.font = `${Math.round(R * 0.42)}px Righteous`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, 0, 3); }
  ctx.restore();
}

// ---------- a cartoon hand, back facing us, fingers up; thumb points toward the middle of the screen ----------
const FING = [[80, 175], [27, 200], [-27, 186], [-80, 146]];   // [x from the thumb side, length]: index, middle, ring, pinky
function handParts(m, flex) {
  const parts = [];
  FING.forEach(([x, L], i) => { const len = L * (1 - 0.32 * flex * (i < 3 ? 1 : 0.8)); parts.push(["cap", m * x, -40, m * x * 1.04, -40 - len, 26]); });
  parts.push(["cap", m * 100, 120, m * 182, -2, 31]);
  parts.push(["rect", -112, -55, 224, 225, 62]); parts.push(["rect", -78, 140, 156, 130, 30]);
  return parts;
}
function partPath(c, pt) {
  if (pt[0] === "cap") { const [, x1, y1, x2, y2, r] = pt, a = Math.atan2(y2 - y1, x2 - x1);
    c.moveTo(x1 + Math.cos(a + Math.PI / 2) * r, y1 + Math.sin(a + Math.PI / 2) * r);
    c.arc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2); c.arc(x2, y2, r, a - Math.PI / 2, a + Math.PI / 2); c.closePath(); }
  else { const [, x, y, w, h, r] = pt; c.roundRect(x, y, w, h, r); }
}
function hand(cx, cy, s, m, p, flex = 0, glow = null) {
  if (p <= 0) return;
  const parts = handParts(m, flex);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s * (0.6 + 0.4 * eo(p)), s * (0.6 + 0.4 * eo(p))); ctx.globalAlpha = clamp(p * 1.5);
  const path = new Path2D(); parts.forEach(pt => partPath(path, pt));
  if (glow) { ctx.save(); ctx.shadowColor = glow; ctx.shadowBlur = 50; ctx.fillStyle = glow; ctx.fill(path); ctx.restore(); }
  ctx.lineJoin = "round"; ctx.strokeStyle = OUTL; ctx.lineWidth = 14;
  for (const pt of parts) { const q = new Path2D(); partPath(q, pt); ctx.stroke(q); }
  const g = ctx.createLinearGradient(0, -260, 0, 270); g.addColorStop(0, "#F7C9A4"); g.addColorStop(1, SKIN_D); ctx.fillStyle = g;
  for (const pt of parts) { const q = new Path2D(); partPath(q, pt); ctx.fill(q); }
  // nails and knuckle creases
  FING.forEach(([x, L], i) => { const len = L * (1 - 0.32 * flex * (i < 3 ? 1 : 0.8)), tx = m * x * 1.04, ty = -40 - len;
    ctx.fillStyle = "#FBE0CC"; ctx.beginPath(); ctx.roundRect(tx - 14, ty - 18, 28, 30, 10); ctx.fill();
    ctx.strokeStyle = "rgba(90,40,25,0.45)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tx - 12, ty + len * 0.45); ctx.lineTo(tx + 12, ty + len * 0.45); ctx.stroke(); });
  FING.forEach(([x]) => { ctx.fillStyle = "rgba(255,230,210,0.75)"; ctx.beginPath(); ctx.ellipse(m * x, -40, 20, 13, 0, 0, Math.PI * 2); ctx.fill(); });
  ctx.restore();
}
const knuckle = (cx, cy, s, m, i) => [cx + m * FING[i][0] * s, cy - 40 * s];
// crack timing: a quick flex plus a POP burst on one knuckle
function crackFlex(t, pops) { let f = 0; for (const tp of pops) { const d = t - tp; if (d > -0.14 && d < 0.3) f = Math.max(f, d < 0 ? 1 + d / 0.14 : 1 - d / 0.3); } return clamp(f); }
function popBursts(t, pops, cx, cy, s, m) {
  pops.forEach((tp, k) => { const d = t - tp; if (d < -0.02 || d > 0.55) return; const [x, y] = knuckle(cx, cy, s, m, k % 4);
    jag(x + (k % 2 ? 40 : -40) * s, y - 70 * s, 70 * s, io(t, tp - 0.02, 0.12, tp + 0.3, 0.25), YEL, "POP", (k % 2 ? 0.2 : -0.2)); });
}
const POPS_HOOK = [0.3, 1.0, 1.7, 2.4];
function twoHands(t, p, pops, y = 900, s = 1) {
  hand(300, y, s, 1, p, crackFlex(t, pops), "rgba(255,214,64,0.55)");
  hand(780, y, s, -1, p, 0, "rgba(46,230,197,0.45)");
  popBursts(t, pops, 300, y, s, 1);
}
function hook(t, p, t0 = 0) {
  title("ONE HAND CRACKED", 540, T1, 110, WHITE, p);
  title("FOR 50 YEARS", 540, T2 + 10, 96, YEL, p);
  twoHands(t, p, POPS_HOOK.map(x => x + t0));
  label("CRACKED", 300, 1260, 46, YEL, p, "center", 700);
  label("LEFT ALONE", 780, 1260, 46, TEAL, p, "center", 700);
}

// ---------- mum's warning ----------
function bubble(x, y, w, h, tx, ty, p) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(x + w / 2, y + h / 2); ctx.scale(0.7 + 0.3 * eo(p), 0.7 + 0.3 * eo(p)); ctx.translate(-(x + w / 2), -(y + h / 2));
  ctx.fillStyle = WHITE; ctx.strokeStyle = OUTL; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 40); ctx.moveTo(x + 90, y + h - 4); ctx.lineTo(tx, ty); ctx.lineTo(x + 190, y + h - 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = WHITE; ctx.fillRect(x + 92, y + h - 14, 96, 14);
  ctx.restore();
}
function mom(x, y, a, t) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = "#7A3D2A"; ctx.beginPath(); ctx.ellipse(x, y - 250, 92, 100, 0, 0, Math.PI * 2); ctx.fill();   // hair
  disc(x, y - 235, 72, SKIN); ctx.fillStyle = "#7A3D2A"; ctx.beginPath(); ctx.ellipse(x, y - 290, 80, 36, 0, Math.PI, 0); ctx.fill();
  disc(x - 24, y - 240, 7, OUTL); disc(x + 24, y - 240, 7, OUTL);
  ctx.strokeStyle = OUTL; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - 38, y - 268); ctx.lineTo(x - 12, y - 260); ctx.moveTo(x + 38, y - 268); ctx.lineTo(x + 12, y - 260); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y - 200, 14, 10 + 4 * Math.abs(Math.sin(t * 9)), 0, 0, Math.PI * 2); ctx.fillStyle = OUTL; ctx.fill();
  ctx.fillStyle = PINK; ctx.beginPath(); ctx.moveTo(x - 70, y - 150); ctx.lineTo(x + 70, y - 150); ctx.lineTo(x + 120, y + 130); ctx.lineTo(x - 120, y + 130); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PINK; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(x + 60, y - 120); ctx.lineTo(x + 140, y - 200 + 14 * Math.sin(t * 7)); ctx.stroke();   // wagging finger arm
  disc(x + 148, y - 210 + 14 * Math.sin(t * 7), 22, SKIN);
  ctx.restore();
}

// ---------- the joint ----------
function joint(t, out) {
  const p = io(t, C.l7 - 0.2, 0.5, out), cx = 540, cy = 900, g = 40 * eo(P(t, C.bubble - 0.45, 0.25)), br = 46 * eo(P(t, C.bubble - 0.4, 0.2));
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = "rgba(90,175,255,0.30)"; ctx.strokeStyle = "#7FB8FF"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(cx, cy + g / 2, 175, 130 + g / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  const bone = (y1, y2, endTop) => { ctx.fillStyle = "#EDE6D6"; ctx.strokeStyle = "#9C8F78"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(cx - 62, Math.min(y1, y2), 124, Math.abs(y2 - y1), 20); ctx.fill(); ctx.stroke();
    const ey = endTop ? y1 : y2; ctx.beginPath(); ctx.ellipse(cx, ey, 92, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); };
  bone(470, 850, false); bone(950 + g, 1330, true);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(cx - 40, 500, 18, 320);
  ctx.restore();
  if (br > 0) { disc(cx, cy + g / 2, br, "#E8FFFF", p, 30); arcP(cx, cy + g / 2, br, 1, "#BFF6FF", 4); }
  jag(810, 760, 95, io(t, C.bubble - 0.4, 0.15, C.bubble + 0.5, 0.3), YEL, "POP!", 0.15);
  label("BONE", 330, 650, 40, WHITE, p, "center", 700); label("BONE", 330, 1180, 40, WHITE, p, "center", 700);
  const pf = io(t, C.fluid - 0.4, 0.4, out); lineP(700, 990, 820, 1080, pf, "#7FB8FF", 5); label("JOINT FLUID", 800, 1105, 40, "#7FB8FF", pf, "left", 700);
  const pb = io(t, C.bubble - 0.1, 0.4, out); lineP(600, 905, 760, 905, pb, YEL, 5); label("GAS BUBBLE", 770, 908, 42, YEL, pb, "left", 700);
  label("SEEN IN AN MRI SCANNER IN 2015", 540, 1420, 30, DIM, io(t, C.joint - 0.3, 0.4, out), "center", 700);
}

// ---------- the trophy ----------
function trophy(cx, cy, p, t) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(cx, cy); const s = 0.7 + 0.3 * eo(p); ctx.scale(s, s);
  const g = ctx.createLinearGradient(-160, -260, 160, 120); g.addColorStop(0, "#FFF2A6"); g.addColorStop(0.5, "#F2B71C"); g.addColorStop(1, "#B07A00");
  ctx.shadowColor = YEL; ctx.shadowBlur = 50 + 12 * Math.sin(t * 3);
  ctx.strokeStyle = "#E2A50E"; ctx.lineWidth = 30;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 165, -150, 70, sx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sx < 0 ? Math.PI * 1.5 : Math.PI * 0.5, false); ctx.stroke(); }
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-190, -260); ctx.lineTo(190, -260); ctx.quadraticCurveTo(185, 20, 30, 60); ctx.lineTo(-30, 60); ctx.quadraticCurveTo(-185, 20, -190, -260); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillRect(-32, 55, 64, 110); ctx.beginPath(); ctx.roundRect(-150, 160, 300, 70, 14); ctx.fill();
  ctx.fillStyle = "#3A2600"; ctx.font = "40px Righteous"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("IG NOBEL", 0, -150); ctx.font = "36px Righteous"; ctx.fillText("2009", 0, -95);
  ctx.font = "700 34px Oswald"; ctx.fillText("MEDICINE", 0, 196);
  ctx.restore();
}

function render(t) {
  background(t);

  // ===== 1. Hook: complete from frame one =====
  camera(t, -0.3, S2, () => hook(t, ON(t, S2)));

  // ===== 2. Mum's warning, so he tested it =====
  camera(t, S2, S3, () => {
    const out = S3;
    title("HIS MOTHER WARNED HIM", 540, T1, 92, WHITE, io(t, C.l2 - 0.05, 0.5, out));
    title("CRACKING = ARTHRITIS?", 540, T2, 76, PINK, io(t, C.arthritis2 - 0.4, 0.5, out));
    mom(270, 1170, io(t, C.l2 - 0.2, 0.5, out), t);
    bubble(400, 540, 600, 260, 330, 880, io(t, C.mother - 0.1, 0.4, out));
    const pb = io(t, C.mother + 0.1, 0.4, out);
    label("CRACKING YOUR KNUCKLES", 700, 630, 46, OUTL, pb, "center", 700);
    label("WILL GIVE YOU ARTHRITIS!", 700, 700, 46, RED, pb, "center", 700);
    stamp("SO HE TESTED IT", 700, 1120, io(t, C.tested - 0.25, 0.35, out), YEL, 540, 64, -0.06);
  });

  // ===== 3. Left hand twice a day, right hand left alone =====
  camera(t, S3, S4, () => {
    const out = S4, p = io(t, C.l3 - 0.2, 0.5, out);
    title("TWICE A DAY, EVERY DAY", 540, T1, 88, YEL, io(t, C.l3 - 0.05, 0.5, out));
    title("RIGHT HAND: LEFT ALONE", 540, T2, 66, TEAL, io(t, C.right3 - 0.3, 0.5, out));
    const pops = []; for (let k = 0; k < 14; k++) pops.push(C.every + 0.15 + Math.floor(k / 2) * 0.7 + (k % 2) * 0.28);
    twoHands(t, p, pops, 930);
    const day = Math.max(1, Math.min(7, Math.floor((t - C.every) / 0.7) + 1));
    label(`DAY ${day}`, 540, 540, 48, WHITE, p, "center", 700);
    label("2 CRACKS A DAY", 300, 1290, 44, YEL, io(t, C.twice - 0.3, 0.4, out), "center", 700);
    label("LEFT ALONE", 780, 1290, 44, TEAL, io(t, C.alone - 0.4, 0.4, out), "center", 700);
  });

  // ===== 4. At least 36,500 cracks vs almost none =====
  camera(t, S4, S5, () => {
    const out = S5, p = io(t, C.l4 - 0.2, 0.5, out), f = eo(P(t, C.n36 - 0.5, 1.6));
    title("36,500+ CRACKS", 540, T1, 112, WHITE, io(t, C.l4 - 0.05, 0.5, out));
    title("ON ONE HAND", 540, T2, 80, YEL, io(t, C.cracks4 - 0.3, 0.5, out));
    panel(110, 480, 860, 300, 40, p);
    label("LEFT-HAND KNUCKLE CRACKS", 540, 540, 34, DIM, p, "center", 700);
    led(fmt(36500 * f) + (f > 0.99 ? "+" : ""), 540, 645, 118, YEL, p);
    label("2 A DAY × 365 DAYS × 50 YEARS", 540, 740, 32, WHITE, io(t, C.n36 + 0.4, 0.4, out), "center", 700);
    label("LEFT HAND", 120, 880, 42, YEL, p, "left", 700); label(fmt(36500 * f) + "+", 960, 880, 42, YEL, p, "right", 700);
    hbar(120, 915, 840, 80, f, YEL, p, 24);
    const pr = io(t, C.none - 0.5, 0.4, out);
    label("RIGHT HAND", 120, 1080, 42, TEAL, pr, "left", 700); label("ALMOST NONE", 960, 1080, 42, TEAL, pr, "right", 700);
    hbar(120, 1115, 840, 80, 0.012, TEAL, pr, 10);
    hand(300, 1390, 0.38, 1, p, crackFlex(t, [C.n36, C.n36 + 0.5, C.n36 + 1.0, C.cracks4 + 0.2]), "rgba(255,214,64,0.5)");
    hand(780, 1390, 0.38, -1, pr, 0, "rgba(46,230,197,0.4)");
  });

  // ===== 5. The result: no arthritis in either hand =====
  camera(t, S5, S6, () => {
    const out = S6, p = io(t, C.l5 - 0.2, 0.5, out);
    title("THE RESULT", 540, T1, 124, WHITE, io(t, C.l5 - 0.05, 0.5, out));
    title("NO ARTHRITIS IN EITHER HAND", 540, T2, 62, TEAL, io(t, C.noarth - 0.3, 0.5, out));
    twoHands(t, p, [], 900);
    tick(300, 1290, 70, io(t, C.noarth - 0.2, 0.35, out)); tick(780, 1290, 70, io(t, C.either5 - 0.2, 0.35, out));
    label("NO ARTHRITIS", 300, 1400, 40, WHITE, io(t, C.noarth - 0.1, 0.4, out), "center", 700);
    label("NO ARTHRITIS", 780, 1400, 40, WHITE, io(t, C.either5 - 0.1, 0.4, out), "center", 700);
    stamp("NO DIFFERENCE", 540, 1060, io(t, C.diff - 0.2, 0.35, out), YEL, 620, 70, -0.07);
  });

  // ===== 6. Bigger studies agree =====
  camera(t, S6, S7, () => {
    const out = S7, p = io(t, C.l6 - 0.2, 0.5, out);
    title("BIGGER STUDIES", 540, T1, 116, WHITE, io(t, C.l6 - 0.05, 0.5, out));
    title("NO LINK TO ARTHRITIS", 540, T2, 72, TEAL, io(t, C.link - 0.4, 0.5, out));
    panel(70, 500, 430, 760, 34, p); panel(580, 500, 430, 760, 34, p);
    label("KNUCKLE CRACKERS", 285, 560, 34, YEL, p, "center", 700); label("NON-CRACKERS", 795, 560, 34, TEAL, p, "center", 700);
    for (let i = 0; i < 20; i++) { const c = i % 4, r = Math.floor(i / 4), q = io(t, C.l6 + i * 0.03, 0.25, out);
      icon(150 + c * 90, 680 + r * 125, 1.15, YEL, q); icon(660 + c * 90, 680 + r * 125, 1.15, TEAL, q); }
    const pe = io(t, C.link - 0.3, 0.4, out); shadowed(() => { lineP(510, 860, 570, 860, pe, WHITE, 18); lineP(510, 910, 570, 910, pe, WHITE, 18); });
    label("NO LINK FOUND", 540, 1330, 46, WHITE, io(t, C.link - 0.2, 0.4, out), "center", 700);
  });

  // ===== 7. What the pop is =====
  camera(t, S7, S8, () => {
    title("SO WHAT'S THE POP?", 540, T1, 100, WHITE, io(t, C.l7 - 0.05, 0.5, S8));
    title("A GAS BUBBLE IN THE JOINT", 540, T2, 66, YEL, io(t, C.bubble - 0.4, 0.5, S8));
    joint(t, S8);
  });

  // ===== 8. The Ig Nobel Prize =====
  camera(t, S8, S9, () => {
    const out = S9;
    title("AN IG NOBEL PRIZE", 540, T1, 108, YEL, io(t, C.l8 - 0.05, 0.5, out));
    title("AFTER 60+ YEARS OF CRACKING", 540, T2, 60, WHITE, io(t, C.n60 - 0.4, 0.5, out));
    trophy(540, 880, io(t, C.ig - 0.6, 0.6, out), t);
    label("FOR SCIENCE THAT MAKES YOU LAUGH, THEN THINK", 540, 1200, 32, DIM, io(t, C.ig, 0.4, out), "center", 700);
    const pn = io(t, C.n60 - 0.3, 0.4, out);
    bigNumber(`${Math.round(60 * eo(P(t, C.n60 - 0.3, 0.8)))}+ YEARS`, 540, 1320, 86, WHITE, pn);
  });

  // ===== 9. Loop back to the opening =====
  camera(t, S9, TL.total, () => { hook(t, io(t, C.l9 - 0.1, 0.4, null), C.l9 - 0.25); });
  subscribePill(t, C.l9 + 0.3, 1330);

  for (const ts of [S2, S3, S4, S5, S6, S7, S8, S9]) sweep(t, ts);
  finishFrame(t);
  captions(Math.max(t, TL.captions[0].s));
}
