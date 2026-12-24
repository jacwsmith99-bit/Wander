import * as T from "three";
import {
  createElement,
  Globe,
  ChevronDown,
  Maximize,
  SlidersHorizontal,
  Expand,
  Map as MapIcon,
  Footprints,
  LocateFixed,
  Route,
  X,
  Search,
  ArrowRight,
  Pause,
  Play,
} from "lucide";
import { P, dist, mix, Frame, route, rad, wrap } from "./geo.ts";
import { build, eiffel, release, sky } from "./world.ts";
import { atlas, el, length, lengthLabel, coord } from "./map.ts";
const icons = {
  Globe2: Globe,
  ChevronDown,
  Maximize,
  SlidersHorizontal,
  Expand,
  MapIcon,
  Footprints,
  LocateFixed,
  Route,
  X,
  Search,
  ArrowRight,
};
document
  .querySelectorAll<HTMLElement>("[data-i]")
  .forEach((i) =>
    i.replaceWith(createElement(icons[i.dataset.i as keyof typeof icons])),
  );
const surface = el("scene") as HTMLCanvasElement,
  scene = new T.Scene(),
  camera = new T.PerspectiveCamera(72, 1, 0.12, 10500),
  globe = sky(scene);
const sheet = el("sheet") as HTMLDialogElement,
  load = el("loading"),
  play = el("play"),
  mini = (el("preview") as HTMLCanvasElement).getContext("2d")!,
  compass = (el("ticks") as HTMLCanvasElement).getContext("2d")!;
const input = (id: string) => el(id) as HTMLInputElement;
let renderer: T.WebGLRenderer;
try {
  renderer = new T.WebGLRenderer({
    canvas: surface,
    antialias: true,
    powerPreference: "high-performance",
  });
} catch (e) {
  el("loadText").textContent =
    "Wander needs WebGL 2. Try opening this page in Safari or Chrome with hardware acceleration enabled.";
  throw e;
}
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = Number(input("fov").value);
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, Number(input("res").value)),
  );
  renderer.setSize(innerWidth, innerHeight, false);
}
resize();
window.addEventListener("resize", resize);
let pos: P = [48.85546, 2.29847],
  name = "Paris, France",
  region: Awaited<ReturnType<typeof build>> | undefined;
let yaw = 0,
  pitch = 0.13,
  version = 0,
  walking = false,
  follow = true,
  speed = 1,
  remaining = 0,
  total = 0,
  goal: P[] = [],
  next = 0,
  metric = new Frame(pos),
  travelled = 0,
  noticeTimer = 0,
  rebuilding = false,
  lastTry = 0;
const heading = (p: P) => Math.atan2(p[0], -p[1]);
function message(text: string) {
  el("notice").textContent = text;
  el("notice").hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => (el("notice").hidden = true), 4400);
}
function button() {
  play.replaceChildren(
    createElement(!goal.length ? Footprints : walking ? Pause : Play),
    document.createTextNode(
      !goal.length ? "Start walk" : walking ? "Pause" : "Resume",
    ),
  );
  el("progress").hidden = !goal.length;
  el("pace").textContent = speed + "×";
  if (!goal.length)
    el("tip").textContent = "Drag to look around · Tap the ground to walk";
}
function save() {
  try {
    localStorage.setItem(
      "wander.1",
      JSON.stringify({
        pos,
        name,
        yaw,
        pitch,
        speed,
        going: goal.slice(next).map(metric.geo),
      }),
    );
  } catch {}
}
function stop() {
  goal = [];
  walking = false;
  remaining = total = 0;
  button();
}
function face() {
  if (goal.length) {
    const a = metric.local(pos),
      b = goal[next];
    return heading([b[0] - a[0], b[1] - a[1]]);
  }
  return yaw;
}
function begin(pts: P[], paused = false) {
  if (pts.length < 2) return;
  pos = pts[0];
  metric = new Frame(pos);
  goal = pts.map(metric.local);
  next = 1;
  remaining = total = length(goal);
  follow = true;
  walking = !paused;
  button();
  save();
}
async function loadArea(p: P, title: string, stream = false, resume = false) {
  const id = ++version;
  if (!stream) {
    stop();
    load.hidden = false;
    el("loadText").textContent = "Building " + title + "…";
    el("retry").hidden = el("another").hidden = true;
  }
  rebuilding = true;
  try {
    const area = await build(p, !stream && !resume);
    if (version !== id) {
      release(area.root);
      return;
    }
    if (region) {
      scene.remove(region.root);
      release(region.root);
    }
    lastView = "";
    region = area;
    scene.add(area.root);
    if (!stream) {
      name = title;
      pos = area.frame.geo(area.start);
      el("place").textContent = name;
      if (!resume) {
        const q = area.frame.local(eiffel);
        if (area.paris) {
          yaw = heading([q[0] - area.start[0], q[1] - area.start[1]]);
          pitch = Math.min(0.58, Math.atan2(130, dist(q, area.start)));
        } else {
          const edge = area.edges.find(
            (e) => dist(area.start, e.a) < 15 || dist(area.start, e.b) < 15,
          );
          yaw = edge
            ? heading([edge.b[0] - edge.a[0], edge.b[1] - edge.a[1]])
            : 0;
          pitch = 0.045;
        }
      }
      load.hidden = true;
      if (area.overWater && area.away > 85)
        message("Open water. Choose a point on land to walk.");
      else if (area.away > 85)
        message("No nearby path. Tap open land for a short off-trail walk.");
      else if (area.failed || area.flat)
        message("Some map or elevation data is unavailable.");
      else if (area.away > 18)
        message("Moved " + lengthLabel(area.away) + " to the nearest path.");
      if (!resume) save();
    }
    const fog = scene.fog as T.FogExp2;
    fog.density = area.count < 20 ? 0.00094 : 0.00225;
  } catch (e) {
    if (id !== version) return;
    if (stream) {
      walking = false;
      button();
      message("Terrain unavailable. Paused your walk. Resume to retry.");
      lastTry = performance.now();
    } else {
      el("loadText").textContent = (e as Error).message;
      el("retry").hidden = el("another").hidden = false;
      el("retry").onclick = () => loadArea(p, title);
    }
  } finally {
    if (id === version) rebuilding = false;
  }
}
const open = atlas(
  () => pos,
  (p, n) => loadArea(p, n),
  begin,
  (p) => !!region?.crossCountry(region.frame.local(pos), region.frame.local(p)),
);
function showMap(world: boolean) {
  el("settings").hidden = true;
  open(world);
}
el("another").onclick = el("explore").onclick = () => showMap(true);
el("planner").onclick = el("mini").onclick = () => showMap(false);
function auto(q?: P) {
  if (!region) return;
  if (region.overWater && region.away > 85) {
    showMap(true);
    return;
  }
  const { frame, edges } = region,
    a = frame.local(pos);
  const options = q
    ? [q]
    : [0, 0.55, -0.55, 1.5, -1.5, 3].map((offset): P => [
        a[0] + Math.sin(yaw + offset) * 205,
        a[1] - Math.cos(yaw + offset) * 205,
      ]);
  for (const t of options) {
    if (region.crossCountry(a, t)) {
      begin([pos, frame.geo(t)]);
      message("Walking off trail");
      return;
    }
    try {
      const ps = route(edges, a, t);
      if (length(ps) > (q ? 1 : 20)) {
        begin(ps.map(frame.geo));
        return;
      }
    } catch {}
  }
  message("No connected footpath there. Try a different point on the map.");
}
play.onclick = () => {
  if (!goal.length) auto();
  else {
    walking = !walking;
    button();
    save();
  }
};
el("center").onclick = () => {
  follow = true;
  yaw = face();
  pitch = 0.045;
};
el("pace").onclick = () => {
  speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : speed === 2 ? 0.75 : 1;
  button();
  save();
};
el("prefs").onclick = () => (el("settings").hidden = !el("settings").hidden);
input("fov").oninput = () => {
  resize();
  el("degrees").textContent = camera.fov + "°";
};
input("res").onchange = resize;
el("reset").onclick = () => {
  input("fov").value = "72";
  el("degrees").textContent = "72°";
  resize();
  el("center").click();
  el("settings").hidden = true;
};
if (!document.fullscreenEnabled) el("full").hidden = true;
el("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
let drag: { x: number; y: number; a: number; p: number; id: number } | null =
  null;
surface.onpointerdown = (e) => {
  if (!el("settings").hidden) {
    el("settings").hidden = true;
    return;
  }
  if (drag) return;
  surface.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, a: yaw, p: pitch, id: e.pointerId };
};
surface.onpointermove = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) < 4) return;
  follow = false;
  yaw = drag.a - dx * 0.0046;
  pitch = T.MathUtils.clamp(drag.p + dy * 0.0046, -1.36, 1.48);
};
surface.onpointercancel = () => (drag = null);
surface.onpointerup = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const tap = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5;
  drag = null;
  if (tap && region) {
    const ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        (e.clientX / innerWidth) * 2 - 1,
        1 - (e.clientY / innerHeight) * 2,
      ),
      camera,
    );
    const hit = ray.intersectObjects(region.root.children, false)[0];
    if (
      !hit ||
      hit.distance > 260 ||
      !(hit.object as T.Mesh).geometry.getAttribute("normal") ||
      hit.point.y - region.h(hit.point.x, hit.point.z) > 0.9
    ) {
      message("Tap a nearby path, or plan a longer walk on the map.");
      return;
    }
    auto([hit.point.x, hit.point.z]);
  }
};
window.addEventListener("keydown", (e) => {
  if (sheet.open || !load.hidden) return;
  if (e.key === "Escape") el("settings").hidden = true;
  if (e.code === "Space") {
    e.preventDefault();
    play.click();
  }
  if (e.key.toLowerCase() === "m") showMap(false);
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    follow = false;
    yaw += e.key === "ArrowLeft" ? -0.1 : 0.1;
  }
});
function advance(dt: number) {
  if (!walking || !goal.length) return;
  let move = dt * speed * 1.4;
  while (move > 0 && next < goal.length) {
    const p = metric.local(pos),
      to = goal[next],
      d = dist(p, to),
      use = Math.min(move, d);
    pos = metric.geo(mix(p, to, d ? use / d : 1));
    move -= use;
    remaining -= use;
    travelled += use;
    if (use >= d) next++;
  }
  if (next >= goal.length) {
    stop();
    message("You’ve arrived. Choose another path to keep exploring.");
    save();
    return;
  }
  if (follow && !drag) {
    const delta = face() - yaw;
    yaw +=
      Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-dt * 3));
    pitch += (0.045 - pitch) * (1 - Math.exp(-dt * 0.8));
  }
}
function hud(x: number, z: number) {
  if (!region) return;
  const c = mini;
  c.save();
  c.clearRect(0, 0, 420, 420);
  c.translate(210, 210);
  c.scale(1.6, 1.6);
  c.translate(-x, -z);
  c.drawImage(region.canvas, -460, -460, 920, 920);
  if (goal.length) {
    c.strokeStyle = "#105e48";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(x, z);
    for (let i = next; i < goal.length; i++)
      c.lineTo(...region.frame.local(metric.geo(goal[i])));
    c.stroke();
    el("fill").style.width = 100 * (1 - remaining / total) + "%";
    el("tip").textContent =
      (walking ? "Walking" : "Paused") +
      " · " +
      lengthLabel(remaining) +
      " · " +
      Math.ceil(remaining / 84 / speed) +
      " min";
  }
  c.restore();
  c.save();
  c.translate(210, 210);
  c.rotate(yaw);
  c.beginPath();
  c.moveTo(0, -29);
  c.lineTo(20, 21);
  c.lineTo(0, 13);
  c.lineTo(-20, 21);
  c.closePath();
  c.fillStyle = "#135b47";
  c.strokeStyle = "#fff";
  c.lineWidth = 8;
  c.lineJoin = "round";
  c.stroke();
  c.fill();
  c.restore();
  compass.clearRect(0, 0, 480, 88);
  compass.fillStyle = "#fff";
  compass.textAlign = "center";
  for (let i = 0; i < 72; i++) {
    const delta = wrap(i * 5 - yaw / rad + 180, 360) - 180;
    if (Math.abs(delta) > 49) continue;
    const x = 240 + delta * 4.9;
    compass.globalAlpha = Math.min(1, (49 - Math.abs(delta)) / 12);
    if (i % 9 === 0) {
      compass.font = "bold 23px system-ui";
      compass.fillText(
        ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][i / 9],
        x,
        33,
      );
    }
    compass.fillRect(x - 1, 42, 2, i % 3 ? 7 : 15);
  }
  compass.globalAlpha = 1;
  compass.beginPath();
  compass.moveTo(240, 60);
  compass.lineTo(231, 76);
  compass.lineTo(249, 76);
  compass.fill();
}
const gl = renderer.getContext() as WebGL2RenderingContext;
let fence: WebGLSync | null = null;
surface.addEventListener("webglcontextrestored", () => {
  lastView = "";
  fence = null;
});
let lastView = "",
  previous = 0,
  lastUI = 0,
  lastSave = 0;
function loop(now: number) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.15, (now - previous) / 1000);
  previous = now;
  if (!region || !load.hidden || sheet.open || document.hidden) return;
  advance(dt);
  const [x, z] = region.frame.local(pos),
    away = Math.hypot(x, z);
  if (away > 140 && !rebuilding && now - lastTry > 3500 && walking)
    loadArea(pos, name, true);
  if (away > 320 && walking) {
    walking = false;
    button();
    message("Waiting for terrain. Resume when ready.");
  }
  const bob =
    walking && input("motion").checked ? 0.024 * Math.sin(travelled * 8.6) : 0;
  camera.position.set(x, region.h(x, z) + 1.72 + bob, z);
  camera.rotation.set(pitch, -yaw, 0, "YXZ");
  globe.position.copy(camera.position);
  if (now - lastUI > 66) {
    hud(x, z);
    lastUI = now;
  }
  if (now - lastSave > 4000 && !rebuilding) {
    save();
    lastSave = now;
  }
  const signature = [
    x,
    z,
    yaw,
    pitch,
    bob,
    version,
    camera.fov,
    innerWidth,
    innerHeight,
    renderer.getPixelRatio(),
  ].join(",");
  if (signature !== lastView) {
    if (fence && gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) return;
    if (fence) gl.deleteSync(fence);
    renderer.render(scene, camera);
    lastView = signature;
    fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  }
}
window.addEventListener("pagehide", () => {
  if (region && load.hidden) save();
});
async function init() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem("wander.1") || "null");
  } catch {}
  if (saved?.pos?.length === 2) {
    yaw = saved.yaw;
    pitch = saved.pitch;
    speed = saved.speed;
    await loadArea(saved.pos, saved.name, false, true);
    if (region && saved.going?.length) begin([pos, ...saved.going], true);
  } else await loadArea(pos, name);
  button();
}
requestAnimationFrame(loop);
init();
