/* Tiny dependency-free 3D renderer: flat-shaded meshes on a 2D canvas. */
(function () {
  const TAU = Math.PI * 2;

  function star(points, R, r, t) {
    const v = [], f = [], n = points * 2;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU - Math.PI / 2, rad = i % 2 ? r : R;
      v.push([Math.cos(a) * rad, Math.sin(a) * rad, 0]);
    }
    v.push([0, 0, t], [0, 0, -t]);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      f.push([n, i, j], [n + 1, j, i]);
    }
    return { v, f };
  }
  function cube(s) {
    const v = [], f = [];
    for (let i = 0; i < 8; i++) v.push([(i & 1 ? 1 : -1) * s, (i & 2 ? 1 : -1) * s, (i & 4 ? 1 : -1) * s]);
    [[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]].forEach(q => { f.push([q[0],q[1],q[2]],[q[0],q[2],q[3]]); });
    return { v, f };
  }
  function octa(s) {
    const v = [[s,0,0],[-s,0,0],[0,s,0],[0,-s,0],[0,0,s],[0,0,-s]];
    const f = [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]];
    return { v, f };
  }
  function ico(s) {
    const p = (1 + Math.sqrt(5)) / 2, v = [];
    [[-1,p,0],[1,p,0],[-1,-p,0],[1,-p,0],[0,-1,p],[0,1,p],[0,-1,-p],[0,1,-p],[p,0,-1],[p,0,1],[-p,0,-1],[-p,0,1]]
      .forEach(a => { const l = Math.hypot(...a); v.push(a.map(x => x / l * s)); });
    const f = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
               [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
    return { v, f };
  }

  const SHAPES = {
    shuriken:  () => star(4, 1.0, 0.28, 0.16),
    shuriken6: () => star(6, 1.0, 0.45, 0.2),
    cube:      () => cube(0.62),
    octa:      () => octa(0.95),
    ico:       () => ico(0.95)
  };

  function rot(p, ax, ay, az) {
    let [x, y, z] = p, c, s, t;
    c = Math.cos(ax); s = Math.sin(ax); t = y * c - z * s; z = y * s + z * c; y = t;
    c = Math.cos(ay); s = Math.sin(ay); t = x * c + z * s; z = -x * s + z * c; x = t;
    c = Math.cos(az); s = Math.sin(az); t = x * c - y * s; y = x * s + y * c; x = t;
    return [x, y, z];
  }
  const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
  const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const norm = a => { const l = Math.hypot(...a) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };

  /* Scene: one canvas, one mesh. opts: {shape, scale, spin, interactive} */
  window.Nexora3D = function (canvas, opts) {
    opts = Object.assign({ shape: "shuriken", scale: 0.36, spin: 0.012, interactive: false }, opts);
    const mesh = SHAPES[opts.shape](), ctx = canvas.getContext("2d");
    const light = norm([-0.5, -0.7, 1]);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, ax = 0.5, ay = 0.4, az = 0, mx = 0, my = 0, run = false, raf;

    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
    }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const S = Math.min(w, h) * opts.scale * 2, cx = w / 2, cy = h / 2;
      // glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.5);
      g.addColorStop(0, "rgba(225,6,19,.28)"); g.addColorStop(1, "rgba(225,6,19,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

      const P = mesh.v.map(p => {
        const q = rot(p, ax + my * 0.4, ay + mx * 0.4, az);
        const k = 3.2 / (3.2 - q[2] * 0.5);                 // perspective
        return { x: cx + q[0] * S * k, y: cy + q[1] * S * k, z: q[2], q };
      });
      const faces = mesh.f.map(fc => {
        const a = P[fc[0]], b = P[fc[1]], c = P[fc[2]];
        const n = norm(cross(sub(b.q, a.q), sub(c.q, a.q)));
        const lum = Math.max(0, n[0]*light[0] + n[1]*light[1] + n[2]*light[2]);
        return { fc, z: (a.z + b.z + c.z) / 3, lum: Math.abs(lum) };
      }).sort((p, q) => p.z - q.z);

      ctx.lineJoin = "round";
      faces.forEach(o => {
        const [a, b, c] = o.fc.map(i => P[i]);
        const l = 0.18 + o.lum * 0.82;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.closePath();
        ctx.fillStyle = `rgb(${Math.round(20 + 215 * l)},${Math.round(4 + 14 * l)},${Math.round(8 + 22 * l)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255,${Math.round(70 + 90 * l)},${Math.round(70 + 90 * l)},${0.25 + 0.5 * l})`;
        ctx.lineWidth = 1; ctx.stroke();
      });
    }
    function tick() {
      if (!run) return;
      ay += opts.spin; ax += opts.spin * 0.45; az += opts.spin * 0.2;
      draw(); raf = requestAnimationFrame(tick);
    }
    size(); draw();
    addEventListener("resize", () => { size(); draw(); });
    if (opts.interactive && !reduce) {
      addEventListener("pointermove", e => {
        mx += ((e.clientX / innerWidth - 0.5) * 2 - mx) * 0.08;
        my += ((e.clientY / innerHeight - 0.5) * 2 - my) * 0.08;
      });
    }
    if (!reduce) {
      new IntersectionObserver(es => {
        const on = es[0].isIntersecting;
        if (on && !run) { run = true; tick(); } else if (!on) { run = false; cancelAnimationFrame(raf); }
      }).observe(canvas);
    }
  };
})();
