/* ------------------------------------------------------------------
   Real-time 3D for the portfolio (three.js, WebGL).

   1. Hero: a field of blocks ("the platform") with live traffic running
      through it. Blocks rise and heat up under the pointer.
   2. Approach: the "Refactor, don't rewrite" loop as a 3D model you can
      drag to orbit. It is driven by the same clock as the SVG version,
      so window.seek(seconds) still renders an exact frame.

   This file is an enhancement. If WebGL or three.js is unavailable the
   page keeps its flat hero and the SVG diagram. Add ?flat to the URL to
   force that fallback.
------------------------------------------------------------------- */
import * as THREE from 'three';

const INK = 0x120B08, INK2 = 0x1A110C, CREAM = 0xF6EFE4, HEAT = 0xFD7F2D, HOT = 0xFFC08F;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const frac = (x) => x - Math.floor(x);

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) { return false; }
}

function radialTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.16, 'rgba(255,255,255,.6)');
  r.addColorStop(0.5, 'rgba(255,255,255,.12)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function stripTexture() {
  const c = document.createElement('canvas'); c.width = 8; c.height = 64;
  const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 64);
  l.addColorStop(0, 'rgba(255,255,255,0)');
  l.addColorStop(0.5, 'rgba(255,255,255,1)');
  l.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = l; g.fillRect(0, 0, 8, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* =================================================================
   1. HERO FIELD
================================================================= */
function initHero() {
  const section = document.querySelector('.hero');
  const host = document.querySelector('.hero__bg');
  if (!section || !host) return;
  const canvas = host.querySelector('canvas');
  const small = window.matchMedia('(max-width: 860px)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));

  const cfg = small
    ? { fov: 44, pos: [-1.5, 11, 13], look: [1.2, 0, -5], cols: 22, rows: 50, x0: -9, z0: -42, fog: [12, 36], pulses: 40 }
    : { fov: 34, pos: [-5, 10.5, 17], look: [5.5, 0, -4.5], cols: 54, rows: 46, x0: -12, z0: -36, fog: [15, 44], pulses: 120 };

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(INK, cfg.fog[0], cfg.fog[1]);
  const camera = new THREE.PerspectiveCamera(cfg.fov, 1, 0.1, 90);
  const look = new THREE.Vector3(cfg.look[0], cfg.look[1], cfg.look[2]);

  scene.add(new THREE.HemisphereLight(CREAM, INK, 0.9));
  const key = new THREE.DirectionalLight(0xFFE9D6, 2.4);
  key.position.set(-8, 12, 6);
  scene.add(key);
  const heat = new THREE.PointLight(HEAT, 30, 20, 1.6);
  scene.add(heat);

  /* the field: one instanced mesh, heights and colours rewritten every frame */
  const n = cfg.cols * cfg.rows;
  const geo = new THREE.BoxGeometry(0.86, 1, 0.86); geo.translate(0, 0.5, 0);
  const field = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.56, metalness: 0.22 }), n);
  field.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  field.frustumCulled = false;
  const M = field.instanceMatrix.array;
  const col = new Float32Array(n * 3);
  field.instanceColor = new THREE.InstancedBufferAttribute(col, 3);
  field.instanceColor.setUsage(THREE.DynamicDrawUsage);
  const X = new Float32Array(n), Z = new Float32Array(n), S = new Float32Array(n);
  for (let iz = 0, i = 0; iz < cfg.rows; iz++) {
    for (let ix = 0; ix < cfg.cols; ix++, i++) {
      X[i] = cfg.x0 + ix; Z[i] = cfg.z0 + iz;
      S[i] = frac(Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453);
      M.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, X[i], 0, Z[i], 1], i * 16);
    }
  }
  scene.add(field);

  /* live traffic: glowing points that run along the lanes between blocks */
  const P = cfg.pulses, pp = new Float32Array(P * 3), lanes = [];
  for (let p = 0; p < P; p++) {
    const r1 = frac(Math.sin((p + 1) * 12.9898) * 43758.5453);
    const r2 = frac(Math.sin((p + 1) * 78.233) * 12543.123);
    const r3 = frac(Math.sin((p + 1) * 39.425) * 9453.77);
    lanes.push({ alongX: r3 > 0.3, lane: r1, off: r2, speed: 1.5 + 3.4 * frac(r1 * 7.13 + r2) });
  }
  const pgeo = new THREE.BufferGeometry();
  pgeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const points = new THREE.Points(pgeo, new THREE.PointsMaterial({
    size: 0.62, map: radialTexture(), color: HOT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  points.frustumCulled = false;
  scene.add(points);

  /* pointer: where it meets the ground, the platform swells */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const target = new THREE.Vector2(look.x + 4, look.z + 2), cur = target.clone();
  let lastMove = -1e9, mx = 0, my = 0, mxs = 0, mys = 0;
  if (!reduce) {
    section.addEventListener('pointermove', (ev) => {
      if (ev.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      mx = ndc.x; my = ndc.y;
      ray.setFromCamera(ndc, camera);
      const d = ray.ray.direction, o = ray.ray.origin;
      if (d.y < -0.02) {
        const k = -o.y / d.y;
        target.set(clamp(o.x + d.x * k, cfg.x0, cfg.x0 + cfg.cols), clamp(o.z + d.z * k, cfg.z0, look.z + 6));
        lastMove = performance.now();
      }
    }, { passive: true });
  }

  function draw(t) {
    if (performance.now() - lastMove > 2600) {
      target.set(look.x + 2 + 7 * Math.sin(t * 0.23), look.z - 1 + 5 * Math.cos(t * 0.31));
    }
    cur.lerp(target, reduce ? 1 : 0.07);
    mxs += (mx - mxs) * 0.05; mys += (my - mys) * 0.05;

    for (let i = 0; i < n; i++) {
      const x = X[i], z = Z[i], s = S[i];
      const w = 0.5 + 0.5 * Math.sin(x * 0.31 + t * 0.5) * Math.cos(z * 0.27 - t * 0.37);
      const dx = x - cur.x, dz = z - cur.y;
      const b = Math.exp(-(dx * dx + dz * dz) / 9);
      M[i * 16 + 5] = 0.08 + 0.24 * w + 0.34 * s * s + 1.7 * b;
      const k = Math.min(1, b * 1.1), base = 0.07 + 0.05 * s + 0.06 * w;
      col[i * 3] = lerp(base * 1.3, 0.95, k);
      col[i * 3 + 1] = lerp(base * 0.95, 0.2, k);
      col[i * 3 + 2] = lerp(base * 0.72, 0.03, k);
    }
    field.instanceMatrix.needsUpdate = true;
    field.instanceColor.needsUpdate = true;

    for (let p = 0; p < P; p++) {
      const l = lanes[p];
      if (l.alongX) {
        pp[p * 3] = cfg.x0 - 0.5 + frac(l.off + (t * l.speed) / cfg.cols) * cfg.cols;
        pp[p * 3 + 2] = cfg.z0 + Math.floor(l.lane * cfg.rows) + 0.5;
      } else {
        pp[p * 3] = cfg.x0 + Math.floor(l.lane * cfg.cols) + 0.5;
        pp[p * 3 + 2] = cfg.z0 - 0.5 + frac(l.off + (t * l.speed) / cfg.rows) * cfg.rows;
      }
      pp[p * 3 + 1] = 0.07;
    }
    pgeo.attributes.position.needsUpdate = true;

    heat.position.set(cur.x, 4.2, cur.y);
    camera.position.set(cfg.pos[0] + mxs * 0.55, cfg.pos[1] + mys * 0.25, cfg.pos[2]);
    camera.lookAt(look);
    renderer.render(scene, camera);
  }

  let running = false, t = 2, last = 0, raf = 0, inView = true;
  function tick(now) {
    raf = 0;
    if (!running) return;
    if (last) t += Math.min(0.05, (now - last) / 1000);
    last = now;
    draw(t);
    raf = requestAnimationFrame(tick);
  }
  function setRun(on) {
    running = on && !reduce;
    last = 0;
    if (running && !raf) raf = requestAnimationFrame(tick);
  }
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (!running) draw(t);
  }
  new ResizeObserver(resize).observe(host);
  resize();
  new IntersectionObserver((en) => { inView = en[0].isIntersecting; setRun(inView && !document.hidden); }).observe(host);
  document.addEventListener('visibilitychange', () => setRun(inView && !document.hidden));
  draw(t);
  canvas.classList.add('is-on');
}

/* =================================================================
   2. APPROACH STAGE
================================================================= */
function initStage() {
  const api = window.__refactor;
  if (!api) return;
  const stage = api.stage, view = stage.querySelector('.stage__view');
  if (!view) return;
  const canvas = view.querySelector('.stage__gl');
  const labelHost = view.querySelector('.stage__labels');
  const hint = view.querySelector('.stage__hint');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(INK2, 13, 30);
  const camera = new THREE.PerspectiveCamera(30, 2, 0.1, 100);
  const glow = radialTexture(), strip = stripTexture();

  /* The 2D layout tables are reused: SVG x -> world x, SVG y -> world z (depth). */
  const VIEWS = {
    wide: { ar: 1200 / 520, zs: 1.3, cam: [0, 8.3, 8.2], look: [0, 0, 0.1], swing: 1 },
    tall: { ar: 600 / 730, zs: 1.22, cam: [0, 14.6, 8.9], look: [0, 0, -0.05], swing: 0.45 }
  };
  let L = null, V = null, name = '';
  const wx = (x) => (x - L.W / 2) / 100;
  const wz = (y) => ((y - L.H / 2) / 100) * V.zs;

  scene.add(new THREE.HemisphereLight(CREAM, INK2, 1.1));
  const key = new THREE.DirectionalLight(0xFFEAD8, 2.6);
  key.position.set(-5, 10, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 1, far: 30 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 5;
  scene.add(key);

  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-Math.PI / 2);
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const heatMat = new THREE.MeshBasicMaterial({ color: HEAT });

  const floor = new THREE.Mesh(flat, new THREE.ShadowMaterial({ opacity: 0.5 }));
  floor.scale.set(80, 1, 80); floor.receiveShadow = true;
  scene.add(floor);

  const gp = [];
  for (let k = -20; k <= 20; k += 0.5) gp.push(-20, 0.002, k, 20, 0.002, k, k, 0.002, -20, k, 0.002, 20);
  const ggeo = new THREE.BufferGeometry();
  ggeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  scene.add(new THREE.LineSegments(ggeo, new THREE.LineBasicMaterial({ color: CREAM, transparent: true, opacity: 0.06 })));

  /* traffic rail */
  const rail = new THREE.Mesh(unitBox, heatMat);
  const railGlow = new THREE.Mesh(flat, new THREE.MeshBasicMaterial({ map: strip, color: HEAT, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
  const coneGeo = new THREE.ConeGeometry(0.085, 0.26, 20); coneGeo.rotateZ(-Math.PI / 2);
  const arrow = new THREE.Mesh(coneGeo, heatMat);
  scene.add(rail, railGlow, arrow);

  /* legacy tray */
  const trayBase = new THREE.Mesh(flat, new THREE.MeshStandardMaterial({ color: 0x2A1C14, roughness: 0.95 }));
  trayBase.receiveShadow = true;
  scene.add(trayBase);
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x8A7868, roughness: 0.7 });
  const rims = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(unitBox, rimMat); m.castShadow = true; scene.add(m); return m; });

  /* dashed outlines: empty slots, and the places blocks leave behind */
  const makeGhost = () => {
    const line = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: CREAM, transparent: true, opacity: 0.3, dashSize: 0.07, gapSize: 0.07 }));
    scene.add(line); return line;
  };
  const setRect = (line, r) => {
    const w = r.w / 200, d = r.h / 200;
    line.geometry.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, -d, w, 0, -d, w, 0, d, -w, 0, d, -w, 0, -d], 3));
    line.computeLineDistances();
    line.position.set(wx(r.x + r.w / 2), 0.008, wz(r.y + r.h / 2));
  };
  const ghostSlots = [0, 1, 2, 3, 4].map(makeGhost), ghostSlabs = [0, 1, 2, 3, 4].map(makeGhost);

  /* blocks */
  const blockGeo = new THREE.BoxGeometry(1, 1, 1); blockGeo.translate(0, 0.5, 0);
  const edgeGeo = new THREE.EdgesGeometry(blockGeo);
  const makeBlock = () => {
    const mat = new THREE.MeshStandardMaterial({ color: 0x3A281E, roughness: 0.5, metalness: 0.15, emissive: HEAT, emissiveIntensity: 0 });
    const mesh = new THREE.Mesh(blockGeo, mat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    const edges = new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: CREAM, transparent: true, opacity: 0.4 }));
    mesh.add(edges);
    scene.add(mesh);
    return { mesh, mat, edges };
  };
  const core = makeBlock();
  core.mat.color.set(0x4A3628); core.edges.material.opacity = 0.75;
  const blocks = [0, 1, 2, 3, 4].map(makeBlock);

  const under = blocks.map(() => {
    const m = new THREE.Mesh(flat, new THREE.MeshBasicMaterial({ map: glow, color: HEAT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(m); return m;
  });
  const lamps = blocks.map(() => { const l = new THREE.PointLight(HEAT, 0, 4, 2); scene.add(l); return l; });
  const conns = blocks.map(() => { const m = new THREE.Mesh(unitBox, heatMat); scene.add(m); return m; });
  const coreSegs = [0, 1].map(() => { const m = new THREE.Mesh(unitBox, heatMat); scene.add(m); return m; });
  const makeSprite = (size) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: HOT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    s.scale.setScalar(size); scene.add(s); return s;
  };
  const dots = Array.from({ length: 14 }, () => makeSprite(0.36));
  const pulses = Array.from({ length: 6 }, () => makeSprite(0.3));
  const ringGeo = new THREE.RingGeometry(0.86, 1, 48); ringGeo.rotateX(-Math.PI / 2);
  const tops = blocks.map(() => {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: HOT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(m); return m;
  });
  const comet = makeSprite(1.15);
  const pings = blocks.map(() => {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: HEAT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.position.y = 0.025; scene.add(m); return m;
  });

  /* labels are HTML, projected onto the model each frame, so they stay crisp */
  const mkLabel = (text, cls) => {
    const el = document.createElement('span');
    el.className = 'lbl' + (cls ? ' ' + cls : '');
    el.textContent = text;
    labelHost.appendChild(el);
    return el;
  };
  const lblCore = mkLabel('Core product');
  const lblNames = api.NAMES.map((n) => mkLabel(n));
  const lblStatus = api.NAMES.map(() => mkLabel('STANDALONE', 'lbl--status'));
  const lblBus = mkLabel('LIVE TRAFFIC', 'lbl--tag');
  const lblNote = mkLabel('BUSINESS STAYS LIVE', 'lbl--tag');
  const lblFrame = mkLabel('LEGACY PLATFORM', 'lbl--tag');

  function bar(mesh, ax, az, bx, bz, thick, y, k) {
    if (k === undefined) k = 1;
    const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz) * k;
    mesh.visible = len > 0.002;
    mesh.position.set(ax + (dx * k) / 2, y, az + (dz * k) / 2);
    mesh.rotation.y = -Math.atan2(dz, dx);
    mesh.scale.set(Math.max(len, 0.0001), thick, thick * 1.7);
  }

  const sph = new THREE.Spherical(), tmpSph = new THREE.Spherical(), lookV = new THREE.Vector3(), lookT = new THREE.Vector3(), v3 = new THREE.Vector3();
  let railA = [0, 0], railB = [0, 0], corePts = [], connPts = [], frameBox = null, coreTop = null;
  let vw = 1, vh = 1;

  function applyLayout() {
    name = api.layoutName();
    L = api.LAYOUTS[name];
    V = VIEWS[name];
    view.style.setProperty('--ar', String(V.ar));

    const b = L.bus;
    railA = [wx(b[0]), wz(b[1])]; railB = [wx(b[2]), wz(b[3])];
    const dx = railB[0] - railA[0], dz = railB[1] - railA[1], len = Math.hypot(dx, dz), rot = -Math.atan2(dz, dx);
    bar(rail, railA[0], railA[1], railB[0], railB[1], 0.035, 0.03);
    railGlow.position.set((railA[0] + railB[0]) / 2, 0.012, (railA[1] + railB[1]) / 2);
    railGlow.rotation.y = rot;
    railGlow.scale.set(len, 1, 0.95);
    arrow.position.set(railB[0] + (dx / len) * 0.12, 0.03, railB[1] + (dz / len) * 0.12);
    arrow.rotation.y = rot;

    const f = L.frame, fw = f.w / 100, fd = f.h / 100, fcx = wx(f.x + f.w / 2), fcz = wz(f.y + f.h / 2), fz0 = fcz - fd / 2, fz1 = fcz + fd / 2;
    const T = 0.03, H = 0.07;
    trayBase.position.set(fcx, 0.004, fcz); trayBase.scale.set(fw, 1, fd);
    rims[0].position.set(fcx, H / 2, fz0); rims[0].scale.set(fw + T, H, T);
    rims[1].position.set(fcx, H / 2, fz1); rims[1].scale.set(fw + T, H, T);
    rims[2].position.set(fcx - fw / 2, H / 2, fcz); rims[2].scale.set(T, H, fd);
    rims[3].position.set(fcx + fw / 2, H / 2, fcz); rims[3].scale.set(T, H, fd);
    frameBox = { x0: fcx - fw / 2, z0: fz0 };

    const c0 = L.slab(0), ccx = wx(c0.x + c0.w / 2), ccz = wz(c0.y + c0.h / 2);
    core.mesh.position.set(ccx, 0, ccz);
    core.mesh.scale.set(c0.w / 100, 0.16, c0.h / 100);
    coreTop = [ccx, 0.18, ccz];
    corePts = L.core.map((p) => [wx(p[0]), wz(p[1])]);
    corePts[corePts.length - 1] = [ccx, ccz];
    coreSegs.forEach((m, j) => {
      if (j < corePts.length - 1) bar(m, corePts[j][0], corePts[j][1], corePts[j + 1][0], corePts[j + 1][1], 0.02, 0.02);
      else m.visible = false;
    });

    for (let i = 0; i < 5; i++) {
      const slot = L.slot(i);
      setRect(ghostSlots[i], slot);
      setRect(ghostSlabs[i], L.slab(i + 1));
      const p = L.conn(slot);
      connPts[i] = [[wx(p[0][0]), wz(p[0][1])], [wx(slot.x + slot.w / 2), wz(slot.y + slot.h / 2)]];
    }
    dots.forEach((d, j) => { d.visible = j < L.dots; });
    lblNote.style.display = L.note ? '' : 'none';

    lookV.set(V.look[0], V.look[1], V.look[2]);
    sph.setFromVector3(v3.set(V.cam[0] - V.look[0], V.cam[1] - V.look[1], V.cam[2] - V.look[2]));
    resize();
  }

  function put(el, x, y, z, shift) {
    v3.set(x, y, z).project(camera);
    el.style.transform = 'translate3d(' + ((v3.x * 0.5 + 0.5) * vw).toFixed(1) + 'px,' + ((-v3.y * 0.5 + 0.5) * vh).toFixed(1) + 'px,0) ' + (shift || 'translate(-50%,-50%)');
  }

  const orbit = { yaw: 0, pitch: 0, ty: 0, tp: 0 };
  const cA = new THREE.Color(0x3A281E), cB = new THREE.Color(0x5E2A12), eA = new THREE.Color(CREAM), eB = new THREE.Color(HEAT);

  function draw(t) {
    if (api.layoutName() !== name) { applyLayout(); return; }
    const s = api.state(t);

    /* camera: it starts low and wide on the legacy tray, pushes in and swings round as the
       services dock, drifts through the hold and goes home on the return. Every part is a
       function of t, so seek() is exact; whatever the visitor drags is added on top. */
    let E = 0;
    for (let i = 0; i < 5; i++) E += s.e[i] / 5;
    const K = reduce ? 0 : V.swing;
    const drift = 0.05 * K * Math.sin(((t - 2.2) / 4.4) * Math.PI * 2) * E;
    const yaw = K * (-0.15 + 0.23 * E) + drift + orbit.yaw;
    tmpSph.set(sph.radius * (1 + 0.07 * K * (1 - E)), clamp(sph.phi + 0.07 * K * (1 - E) - orbit.pitch, 0.2, 1.4), sph.theta + yaw);
    lookT.set(lookV.x, lookV.y, lookV.z + 0.3 * K * (1 - E));
    camera.position.setFromSpherical(tmpSph).add(lookT);
    camera.lookAt(lookT);
    camera.updateMatrixWorld();

    for (let i = 0; i < 5; i++) {
      const a = L.slab(i + 1), b = L.slot(i), e = s.e[i], c = s.c[i], B = blocks[i];
      const w = lerp(a.w, b.w, e) / 100, d = lerp(a.h, b.h, e) / 100;
      const cx = wx(lerp(a.x + a.w / 2, b.x + b.w / 2, e)), cz = wz(lerp(a.y + a.h / 2, b.y + b.h / 2, e));
      /* each connector pulse that reaches a service makes it answer: a ring and a brighter top */
      const ph = frac(t * api.PULSE + (i + 1) * 0.17);
      const flash = c * Math.max(0, 1 - ph / 0.3);
      const land = Math.sin(Math.PI * clamp((e - 0.8) / 0.2, 0, 1));
      const arc = Math.sin(Math.PI * e), lift = arc * 0.9, hh = lerp(0.16, 0.42, e) + 0.07 * land;
      B.mesh.position.set(cx, lift, cz);
      B.mesh.scale.set(w, hh, d);
      B.mesh.rotation.y = arc * 0.26 * (i % 2 ? 1 : -1);
      B.mesh.rotation.z = arc * 0.07 * (i % 2 ? -1 : 1);
      B.mat.color.lerpColors(cA, cB, e);
      B.mat.emissiveIntensity = 0.03 * e + 0.1 * c + 0.3 * flash;
      tops[i].position.set(cx, lift + hh + 0.012, cz);
      tops[i].scale.setScalar(0.1 + 0.42 * (ph / 0.3));
      tops[i].material.opacity = flash * 0.85;
      B.edges.material.color.lerpColors(eA, eB, e);
      B.edges.material.opacity = lerp(0.4, 1, e);

      under[i].position.set(cx, 0.014, cz);
      under[i].scale.set(w * 2, 1, d * 2.8);
      under[i].material.opacity = 0.55 * c;
      lamps[i].position.set(cx, 0.95, cz);
      lamps[i].intensity = 2.2 * c + 2.4 * flash;

      ghostSlabs[i].material.opacity = 0.42 * e;
      ghostSlots[i].material.opacity = 0.36 * (1 - e);

      const p = connPts[i];
      bar(conns[i], p[0][0], p[0][1], p[1][0], p[1][1], 0.02, 0.02, c);
      pulses[i + 1].position.set(lerp(p[0][0], p[1][0], ph), 0.07, lerp(p[0][1], p[1][1], ph));
      pulses[i + 1].material.opacity = c * Math.sin(Math.PI * ph);

      const q = s.q[i];
      if (q >= 0) {
        pings[i].position.set(p[0][0], 0.025, p[0][1]);
        pings[i].scale.setScalar(0.06 + 0.34 * q);
        pings[i].material.opacity = (1 - q) * 0.9;
      } else pings[i].material.opacity = 0;

      const top = lift + hh + 0.02;
      put(lblNames[i], cx, top, cz, 'translate(-50%,-50%) translateY(' + (-0.6 * e).toFixed(3) + 'em)');
      put(lblStatus[i], cx, top, cz, 'translate(-50%,-50%) translateY(0.95em)');
      lblStatus[i].style.opacity = c.toFixed(3);
    }

    /* core connector pulse, always live */
    const cf = frac(t * api.PULSE);
    let total = 0; const seg = [];
    for (let j = 1; j < corePts.length; j++) { const l = Math.hypot(corePts[j][0] - corePts[j - 1][0], corePts[j][1] - corePts[j - 1][1]); seg.push(l); total += l; }
    let rest = cf * total, cxp = corePts[0][0], czp = corePts[0][1];
    for (let j = 0; j < seg.length; j++) {
      if (rest <= seg[j] || j === seg.length - 1) {
        const u = seg[j] ? rest / seg[j] : 0;
        cxp = lerp(corePts[j][0], corePts[j + 1][0], u); czp = lerp(corePts[j][1], corePts[j + 1][1], u);
        break;
      }
      rest -= seg[j];
    }
    pulses[0].position.set(cxp, 0.07, czp);
    pulses[0].material.opacity = Math.sin(Math.PI * cf);

    /* traffic never stops: 8 whole spacings per loop, so the seam is exact */
    const spc = 1 / L.dots, shift = (t / api.DUR) * spc * 8;
    for (let j = 0; j < L.dots; j++) {
      const f = frac(j * spc + shift);
      dots[j].position.set(lerp(railA[0], railB[0], f), 0.075, lerp(railA[1], railB[1], f));
      dots[j].material.opacity = Math.min(1, f / 0.04, (1 - f) / 0.04);
    }

    const cq = frac((t / api.DUR) * 4 + 0.5);
    comet.position.set(lerp(railA[0], railB[0], cq), 0.1, lerp(railA[1], railB[1], cq));
    comet.material.opacity = reduce ? 0 : 0.7 * Math.sin(Math.PI * cq);

    put(lblCore, coreTop[0], coreTop[1], coreTop[2]);
    put(lblFrame, frameBox.x0 + 0.04, 0.08, frameBox.z0, 'translate(0,-135%)');
    if (name === 'wide') {
      put(lblBus, railA[0] + 0.05, 0.05, railA[1] - 0.52, 'translate(0,-50%)');
      put(lblNote, railB[0], 0.05, railB[1] - 0.52, 'translate(-100%,-50%)');
    } else {
      put(lblBus, railA[0] - 0.26, 0.05, (railA[1] + railB[1]) / 2, 'translate(-50%,-50%) rotate(-90deg)');
    }

    renderer.render(scene, camera);
  }

  function resize() {
    vw = view.clientWidth; vh = view.clientHeight;
    if (!vw || !vh) return;
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    camera.updateProjectionMatrix();
    draw(api.time());
  }

  /* drag to orbit; lets go and eases back */
  let drag = null, oraf = 0;
  function otick() {
    oraf = 0;
    orbit.yaw += (orbit.ty - orbit.yaw) * 0.14;
    orbit.pitch += (orbit.tp - orbit.pitch) * 0.14;
    const moving = Math.abs(orbit.ty - orbit.yaw) + Math.abs(orbit.tp - orbit.pitch) > 0.0005;
    if (!api.running()) draw(api.time());
    if (moving || drag) oraf = requestAnimationFrame(otick);
  }
  const wake = () => { if (!oraf) oraf = requestAnimationFrame(otick); };
  canvas.addEventListener('pointerdown', (ev) => {
    drag = { x: ev.clientX, y: ev.clientY, yaw: orbit.ty, pitch: orbit.tp };
    try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* not capturable */ }
    canvas.classList.add('is-drag');
    if (hint) hint.classList.add('is-gone');
    wake();
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (!drag) return;
    orbit.ty = clamp(drag.yaw - (ev.clientX - drag.x) * 0.006, -0.75, 0.75);
    orbit.tp = clamp(drag.pitch + (ev.clientY - drag.y) * 0.004, -0.3, 0.35);
    wake();
  });
  const release = () => {
    if (!drag) return;
    drag = null;
    canvas.classList.remove('is-drag');
    orbit.ty = 0; orbit.tp = 0;
    wake();
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  /* switch the stage over to 3D; on any failure fall back to the SVG */
  try {
    stage.classList.add('is-3d');
    api.use3d = true;
    applyLayout();
    new ResizeObserver(resize).observe(view);
    api.subscribe(draw);
    draw(api.time());
  } catch (err) {
    stage.classList.remove('is-3d');
    api.use3d = false;
    api.redraw();
    console.warn('3D stage unavailable, using the SVG diagram.', err);
  }
}

if (!new URLSearchParams(window.location.search).has('flat') && webglAvailable()) {
  try { initHero(); } catch (err) { console.warn('3D hero unavailable.', err); }
  try { initStage(); } catch (err) { console.warn('3D stage unavailable.', err); }
}
