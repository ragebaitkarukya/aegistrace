/**
 * Breakers: the kill list as a breaker panel. Four breakers, one per agent;
 * the third has tripped, its lever thrown to the near end, and is the bright
 * mark at rest. Pointing at a breaker previews throwing it the other way: a
 * running agent would be killed, the tripped one revived. The slider is the
 * lever's throw, in world units.
 */
const {
  Cam, fit, proj, facing, rings, prism, tween, tset, tval, tdone,
  disposer, mk, solid, put, pointer, register, flatDot, place,
} = HL;

const N = 4, PX = 156, PY = 74, PZ = 14, BW = 26, BZ = 9, LZ = 12, GAP = 12;
const TRIPPED = 2;
const bx = (i) => 14 + i * (BW + GAP);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let leverH = value;

  const C = Cam(45, 0.5, 1.7);
  fit(C, [[0, 0, 0], [PX, PY, 0], [PX, 0, 0], [0, PY, 0], [bx(0), 10, PZ + BZ + 20]], 200, 170);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const [pr, pi] = rings(0, 0, PX, PY, 9, 2);
  put(solid(g), prism(P, front, pr, pi, 0, PZ));

  const brk = [];
  for (let i = 0; i < N; i++) {
    const body = solid(g);
    const [r, ir] = rings(bx(i), 10, bx(i) + BW, PY - 10, 4, 1.4);
    put(body, prism(P, front, r, ir, PZ, PZ + BZ));
    // the slot the lever travels in
    const [sr] = rings(bx(i) + 8, 16, bx(i) + BW - 8, PY - 16, 3, 1);
    mk("path", { d: prism(P, front, sr, sr, PZ + BZ, PZ + BZ).sil, class: "nf lo" }, g);
    const dot = flatDot(g, C, 1.6, "dot off");
    place(dot, P(bx(i) + BW / 2, 13.5, PZ + BZ));
    const lever = solid(g);
    brk.push({ lever, dot, p: tween(i === TRIPPED ? 1 : 0), h: tween(0) });
  }

  function drawLever(i, p, h) {
    const b = brk[i];
    const key = p + ":" + h + ":" + leverH;
    if (b.last === key) return;
    b.last = key;
    const y0 = 14 + p * (PY - 28 - 22);
    const [r, ir] = rings(bx(i) + 4, y0, bx(i) + BW - 4, y0 + 22, 3, 1.2);
    // the lever in hand is pulled up out of its slot as it is thrown
    put(b.lever, prism(P, front, r, ir, PZ + BZ, PZ + BZ + leverH * (1 + 3.2 * h)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    brk.forEach((b, i) => { drawLever(i, tval(b.p, now), tval(b.h, now)); if (!tdone(b.p, now) || !tdone(b.h, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  // Hit test against each breaker's rest centre, which never moves (rule 01).
  const centres = brk.map((_, i) => P(bx(i) + BW / 2, PY / 2, PZ + BZ));
  function hit([x, y]) {
    let best = -1, d = 34;
    centres.forEach((c, i) => { const dd = Math.hypot(x - c[0], (y - c[1]) * 1.2); if (dd < d) { d = dd; best = i; } });
    return best;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now();
    act = a;
    const lit = a < 0 ? TRIPPED : a;
    brk.forEach((b, i) => {
      const rest = i === TRIPPED ? 1 : 0;
      tset(b.p, i === a ? 1 - rest : rest, now, 0);
      tset(b.h, i === a ? 1 : 0, now, 0);
      b.lever.sil.classList.toggle("hi", i === lit);
      b.dot.setAttribute("class", "dot " + (i === lit ? "" : "off"));
    });
    read.textContent = a < 0 ? "rest" : a === TRIPPED ? `0${a + 1} revive` : `0${a + 1} kill`;
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { leverH = v; B.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "breakers",
  means: "The kill list as a breaker panel: one breaker per agent, one tripped; point at one to see it thrown the other way.",
  rules: [1, 4, 5, 9],
  range: [8, 11, 14],
  tour: [[139, 130], [185, 152], [230, 175], [276, 198]],
  mount,
});
