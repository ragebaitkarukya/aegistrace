/**
 * Gauge: the run's score on a dial. Ten segments stand round the far half of
 * a round plate, 0.0 to 1.0, each a step taller, with a jump at the 0.8 kill
 * line. A needle on a hub follows the pointer round the arc on a spring, and
 * the segment it points at takes the bright stroke. At rest it reads 0.00, a
 * clean run, and the dial fills as the score rises. The slider scales how steeply the segments rise.
 */
const {
  Cam, fit, proj, facing, circ, rrect, prism, unproj, clamp, spring, stepS,
  disposer, mk, solid, put, pointer, register,
} = HL;

const NSEG = 10, R = 62, RB = 80, PLATE = 6, A0 = 135, SPAN = 180;
const REST = 0;
const deg = (a) => (a * Math.PI) / 180;
const scoreToAng = (s) => A0 + s * SPAN;

/** A ring rotated by a degrees about the origin, then moved to (cx, cy). */
function placeRing(ring, a, cx, cy) {
  const c = Math.cos(deg(a)), s = Math.sin(deg(a));
  return ring.map((q) => ({ u: cx + q.u * c - q.v * s, v: cy + q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c }));
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let steep = value;

  const C = Cam(45, 0.5, 1.55);
  fit(C, [[-RB, -RB, 0], [RB, RB, 0], [RB, -RB, 0], [-RB, RB, 0], [-R, -R, PLATE + 40]], 200, 170);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  put(solid(g), prism(P, front, circ(RB, 40), circ(RB - 2, 40), 0, PLATE));

  const height = (i) => (3 + i * 2.2 * steep) + (i >= 8 ? 8 : 0);
  // Segments sit on the far half, so they are appended far to near by their x + y.
  const segs = [];
  for (let i = 0; i < NSEG; i++) {
    const a = A0 + (i + 0.5) * (SPAN / NSEG);
    const cx = Math.cos(deg(a)) * R, cy = Math.sin(deg(a)) * R;
    segs.push({ i, a, cx, cy });
  }
  segs.sort((p, q) => p.cx + p.cy - (q.cx + q.cy));
  const segEls = [];
  for (const sg of segs) {
    const el = solid(g);
    sg.el = el;
    segEls[sg.i] = sg;
  }
  // Segments up to the needle stand at full height; the rest lie nearly flat,
  // so the dial reads as a level meter filling to the score.
  for (const sg of segs) sg.h = spring(sg.i === 0 ? 1 : 0);
  function drawSegs(force) {
    for (const sg of segs) {
      const k = Math.round(sg.h.x * 1000);
      if (!force && sg.k === k) continue;
      sg.k = k;
      const ring = placeRing(rrect(-4.5, -9, 4.5, 9, 2, 3), sg.a, sg.cx, sg.cy);
      const inner = placeRing(rrect(-3.5, -8, 3.5, 8, 1.4, 3), sg.a, sg.cx, sg.cy);
      put(sg.el, prism(P, front, ring, inner, PLATE, PLATE + 1.5 + (height(sg.i) - 1.5) * sg.h.x));
    }
  }
  drawSegs(true);

  const needle = solid(g), hub = solid(g);
  put(hub, prism(P, front, circ(7, 20), circ(5.6, 20), PLATE, PLATE + 7));
  const ang = spring(scoreToAng(REST));
  let lastA = null, lit = -1;

  function drawNeedle(a) {
    if (a === lastA) return;
    lastA = a;
    const ring = placeRing(rrect(0, -2.2, 52, 2.2, 2, 3), a, 0, 0);
    const inner = placeRing(rrect(1, -1.2, 51, 1.2, 1, 3), a, 0, 0);
    put(needle, prism(P, front, ring, inner, PLATE + 2, PLATE + 5));
    hub.g.after(needle.g);
    const i = clamp(Math.floor((a - A0) / (SPAN / NSEG)), 0, NSEG - 1);
    if (i !== lit) {
      for (const sg of segs) sg.h.t = sg.i <= i ? 1 : 0;
      if (lit >= 0) segEls[lit].el.sil.classList.remove("hi");
      segEls[i].el.sil.classList.add("hi");
      lit = i;
    }
  }
  needle.g.before(hub.g);

  const B = register(stage, (dt) => {
    let moving = stepS(ang, dt);
    drawNeedle(ang.x);
    for (const sg of segs) if (stepS(sg.h, dt)) moving = true;
    drawSegs(false);
    return moving;
  });
  bag.add(B.unregister);

  const label = (s) => (s >= 0.8 ? "kill" : s >= 0.6 ? "high" : s >= 0.3 ? "warn" : "clean");
  function aim(a, text) {
    ang.t = a;
    read.textContent = text;
    B.wake();
  }
  aim(scoreToAng(REST), "rest");

  // The pointer is read on the plate's top plane, which never moves (rule 01).
  bag.add(pointer(stage, {
    move: ([sx, sy]) => {
      const [x, y] = unproj(C, sx, sy, PLATE);
      let a = (Math.atan2(y, x) * 180) / Math.PI;
      if (a < 0) a += 360;
      if (a < A0 - 45 || Math.hypot(x, y) > RB + 10) { aim(scoreToAng(REST), "rest"); return; }
      a = clamp(a, A0, A0 + SPAN);
      const s = (a - A0) / SPAN;
      aim(a, `${s.toFixed(2)} ${label(s)}`);
    },
    leave: () => aim(scoreToAng(REST), "rest"),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { steep = v; drawSegs(true); B.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "gauge",
  means: "A run's risk score on a dial: the needle follows the pointer, and the last two segments past 0.8 are the kill zone.",
  rules: [1, 3, 4, 8],
  range: [0.6, 1, 1.4],
  tour: [[92, 170], [150, 112], [222, 98], [280, 124]],
  mount,
});
