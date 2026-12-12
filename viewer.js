import { T } from "./paint.js";
const worlds = {
  night: () => import("./night.js"),
  wave: () => import("./wave.js"),
  pond: () => import("./pond.js"),
  fuji: () => import("./wave.js"),
};
export async function exhibit(id, canvas) {
  const module = await (worlds[id]?.() ?? import("./rooms.js"));
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const scene = module[id](),
    camera = new T.PerspectiveCamera(41, 1, 0.045, 145);
  const start = id === "pond" ? [0, 3.18, 20] : [0, 5, 20],
    pitch = id === "pond" ? -0.064 : 0;
  camera.position.set(...start);
  camera.rotation.order = "YXZ";
  camera.rotation.x = pitch;
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    renderer.setPixelRatio(
      Math.min(2, devicePixelRatio, Math.sqrt(2600000 / w / h)),
    );
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov =
      (2 *
        Math.atan(Math.max(0.375, Math.min(0.58, 0.448 / camera.aspect))) *
        180) /
      Math.PI;
    camera.updateProjectionMatrix();
  }
  function draw() {
    renderer.render(scene, camera);
    canvas.dataset.strokes = scene.userData.count;
  }
  resize();
  draw();
  return { scene, camera, renderer, draw, resize, start, pitch };
}
// No render loop when stationary. Mouse dolly moves along the viewing ray, not a CSS zoom.
export async function explore(id, canvas, dialog) {
  const { scene, camera, renderer, draw, resize, start, pitch } = await exhibit(
    id,
    canvas,
  );
  const abort = new AbortController(),
    on = (el, type, fn) =>
      el.addEventListener(type, fn, { signal: abort.signal });
  const keys = new Set(),
    pointers = new Map(),
    stick = document.querySelector("#stick"),
    knob = stick.firstElementChild;
  const dir = new T.Vector3(),
    pivot = new T.Vector3(0, id === "pond" ? 2 : 5, 0),
    up = new T.Vector3(0, 1, 0);
  const limit = (v, m) => Math.max(-m, Math.min(m, v));
  let padX = 0,
    padZ = 0,
    vertical = 0,
    frame = 0,
    last = 0,
    dirty = false,
    fast = false,
    timer;
  const paint = scene.children.find(
      (m) => m.geometry?.isInstancedBufferGeometry,
    ),
    quality = paint.geometry;
  // A closed eight-triangle proxy for every dab while moving, with the same position and material.
  const quick = new T.InstancedBufferGeometry();
  quick.instanceCount = quality.instanceCount;
  for (const [name, a] of Object.entries(quality.attributes))
    if (name !== "position") quick.setAttribute(name, a);
  quick.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [-1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, -1, 0, 0, 0, -1],
      3,
    ),
  );
  quick.setIndex([
    0, 2, 3, 0, 3, 4, 0, 4, 5, 0, 5, 2, 1, 3, 2, 1, 4, 3, 1, 5, 4, 1, 2, 5,
  ]);
  function schedule() {
    dirty = true;
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function tick(t) {
    frame = 0;
    const dt = Math.min(0.065, (t - last) / 1000);
    last = t;
    const speed = (keys.has("ShiftLeft") ? 10 : 4.2) * dt;
    const x = keys.has("KeyD") - keys.has("KeyA") + padX,
      z = keys.has("KeyW") - keys.has("KeyS") - padZ,
      y = keys.has("KeyE") - keys.has("KeyQ") + vertical;
    if (x || y || z) {
      camera.getWorldDirection(dir);
      dir.y = 0;
      dir.normalize();
      camera.position.addScaledVector(dir, speed * z);
      camera.position.addScaledVector(dir.cross(up), speed * x);
      camera.position.y += speed * y;
      schedule();
    }
    if (dirty) {
      dirty = false;
      camera.position.clamp(
        new T.Vector3(-21, -1, -16),
        new T.Vector3(21, 24, 31),
      );
      if (fast) paint.geometry = quick;
      draw();
      fast = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        fast = false;
        if (paint.geometry === quick) {
          paint.geometry = quality;
          draw();
        }
      }, 140);
    }
  }
  function reset() {
    pause();
    camera.position.set(...start);
    camera.rotation.set(pitch, 0, 0, "YXZ");
    schedule();
  }
  function dolly(d) {
    camera.position.addScaledVector(camera.getWorldDirection(dir), d);
    schedule();
  }
  on(window, "resize", () => {
    resize();
    schedule();
  });
  on(canvas, "wheel", (e) => {
    e.preventDefault();
    dolly(-limit(e.deltaY * (e.deltaMode ? 0.39 : 0.012), 2.4));
  });
  on(canvas, "pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
  });
  const distance = () => {
    let [[x, y], [a, b]] = [...pointers.values()];
    return Math.hypot(x - a, y - b);
  };
  on(canvas, "pointermove", (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const before = pointers.size > 1 ? distance() : 0;
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.size > 1) {
      dolly(limit((distance() - before) * 0.039, 1.75));
      return;
    }
    const dx = (e.clientX - prev[0]) * 0.0043,
      dy = (e.clientY - prev[1]) * 0.0043;
    if (e.shiftKey) {
      const s = new T.Spherical().setFromVector3(
        camera.position.clone().sub(pivot),
      );
      s.theta -= dx;
      s.phi -= dy;
      s.makeSafe();
      camera.position.setFromSpherical(s).add(pivot);
      camera.lookAt(pivot);
    } else {
      camera.rotation.y += dx;
      camera.rotation.x = limit(camera.rotation.x + dy, 1.555);
    }
    schedule();
  });
  on(canvas, "lostpointercapture", (e) => pointers.delete(e.pointerId));
  on(window, "keydown", (e) => {
    if (
      !dialog.open &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      /^(Key[WASDQE]|ShiftLeft)$/.test(e.code)
    ) {
      e.preventDefault();
      keys.add(e.code);
      schedule();
    }
  });
  on(window, "keyup", (e) => keys.delete(e.code));
  function pad(e) {
    const b = stick.getBoundingClientRect();
    let a = e.clientX - b.left - b.width / 2,
      c = e.clientY - b.top - b.height / 2,
      d = Math.max(32, Math.hypot(a, c));
    padX = a / d;
    padZ = c / d;
    knob.style.transform = `translate(${32 * padX}px,${32 * padZ}px)`;
    schedule();
  }
  on(stick, "pointerdown", (e) => {
    stick.setPointerCapture(e.pointerId);
    pad(e);
  });
  on(stick, "pointermove", (e) => {
    if (stick.hasPointerCapture(e.pointerId)) pad(e);
  });
  function center() {
    padX = padZ = 0;
    knob.style.transform = "";
  }
  on(stick, "lostpointercapture", center);
  for (const b of document.querySelectorAll("#lift button")) {
    on(b, "pointerdown", (e) => {
      b.setPointerCapture(e.pointerId);
      vertical = b.dataset.act === "rise" ? 1 : -1;
      schedule();
    });
    on(b, "lostpointercapture", () => (vertical = 0));
  }
  function pause() {
    keys.clear();
    pointers.clear();
    vertical = 0;
    center();
  }
  on(window, "blur", pause);
  function destroy() {
    abort.abort();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    pause();
    const resources = new Set([quick, quality]);
    scene.traverse((m) => {
      if (m.geometry) resources.add(m.geometry);
      if (m.material) resources.add(m.material);
    });
    resources.forEach((x) => x.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  }
  return { reset, pause, destroy };
}
