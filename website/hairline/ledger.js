/**
 * Ledger: the trace being written. Five plates, one per recorded step, lie
 * stacked on a base, each numbered by dots along its front edge; the newest,
 * on top, is the bright mark at rest. The plate under the pointer slides out:
 * the stack opens above it, staggered by distance, as if pulling one entry
 * out of the log. The slider is the gap the stack opens by, in world units.
 */
const {
  Cam, fit, proj, facing, rings, prism, tween, tset, tval, tdone,
  disposer, mk, solid, put, pointer, register, flatDot, place,
} = HL;

const N = 5, W = 110, D = 70, T = 4, STEP = 6.5, BASE = 8;
const SX = [0, 3, 1, 5, 8], SY = [0, -2, 1, -1, 2];      // a stack set down by hand, not by a machine
const NAMES = ["prompt", "sql", "reason", "sql", "http"];
const restZ = (i) => BASE + 2 + i * STEP;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gap = value;

  const C = Cam(45, 0.5, 1.75);
  fit(C, [[-8, -8, 0], [W + 16, D + 10, 0], [W + 16, -8, 0], [-8, D + 10, 0], [W, 0, restZ(N - 1) + T + 22 * 2]], 200, 170);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const [bRing, bInner] = rings(-8, -8, W + 16, D + 10, 8, 2);
  put(solid(g), prism(P, front, bRing, bInner, 0, BASE));

  const plates = [];
  for (let i = 0; i < N; i++) {
    const s = solid(g);
    const [r, ir] = rings(SX[i], SY[i], SX[i] + W, SY[i] + D, 5, 1.6);
    const dots = [];
    for (let k = 0; k <= i; k++) dots.push(flatDot(g, C, 1.3, "dot off"));
    plates.push({ s, r, ir, dots, z: tween(restZ(i)) });
  }

  function draw(i, z) {
    const p = plates[i];
    if (p.last === z) return;
    p.last = z;
    put(p.s, prism(P, front, p.r, p.ir, z, z + T));
    p.dots.forEach((el, k) => place(el, P(SX[i] + W - 10 - k * 5, SY[i] + D - 6, z + T)));
    // keep each plate's dots painted just after its own plate
    p.dots.forEach((el) => p.s.g.after(el));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    plates.forEach((p, i) => { draw(i, tval(p.z, now)); if (!tdone(p.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  // Hit test against the rest pose of each plate's top centre (rule 01).
  const centres = plates.map((_, i) => P(SX[i] + W / 2, SY[i] + D / 2, restZ(i) + T));
  function hit([x, y]) {
    if (Math.abs(x - centres[0][0]) > 120) return -1;
    let best = -1, d = 40;
    centres.forEach((c, i) => { const dd = Math.abs(y - c[1]); if (dd < d) { d = dd; best = i; } });
    return best;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : Math.max(act, 0);
    act = a;
    const lit = a < 0 ? N - 1 : a;
    plates.forEach((p, i) => {
      const lift = a >= 0 && i > a ? gap * (1 + (i - a - 1) * 0.35) : a === i ? gap * 0.3 : 0;
      tset(p.z, restZ(i) + lift, now, Math.abs(i - from) * 40);
      p.s.sil.classList.toggle("hi", i === lit);
      p.dots.forEach((el) => el.setAttribute("class", "dot " + (i === lit ? "" : "off")));
    });
    read.textContent = a < 0 ? "rest" : `0${a + 1} ${NAMES[a]}`;
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { gap = v; }, destroy: bag.dispose };
}

hairline({
  name: "ledger",
  means: "One agent run as a stack of trace plates, newest on top; point at a step and the stack opens to pull it out.",
  rules: [1, 2, 5, 10],
  range: [12, 18, 22],
  tour: [[200, 168], [200, 150], [200, 130], [200, 112]],
  mount,
});
