import * as L from "leaflet";
import { canvas, vector, plan, get } from "./data.ts";
import { P, Frame, dist, wrap } from "./geo.ts";
export const el = (id: string) => document.getElementById(id)!;
export const lengthLabel = (m: number) =>
  m > 999 ? (m / 1000).toFixed(2) + " km" : Math.round(m) + " m";
export const coord = ([a, b]: P) => a.toFixed(5) + ", " + b.toFixed(5);
export function length(pts: P[]) {
  let d = 0;
  for (let i = 1; i < pts.length; i++) d += dist(pts[i - 1], pts[i]);
  return d;
}
// Leaflet handles pan and pinch. Rasterize the same vector data used in 3D.
class Atlas extends L.GridLayer {
  createTile(c: L.Coords, done: L.DoneCallback) {
    const tile = canvas(512),
      p = tile.getContext("2d")!;
    const z = Math.min(14, c.z),
      factor = 2 ** (c.z - z);
    p.fillStyle = "#eeeadd";
    p.fillRect(0, 0, 512, 512);
    vector(Math.floor(c.x / factor), Math.floor(c.y / factor), z)
      .then((layers) => {
        const used: [number, number][] = [];
        for (const key of [
          "landcover",
          "landuse",
          "water",
          "waterway",
          "boundary",
          "building",
          "transportation",
          "transportation_name",
          "place",
        ]) {
          const l = layers[key];
          if (
            !l ||
            (key === "building" && c.z < 15) ||
            (key === "transportation_name" && c.z < 14)
          )
            continue;
          for (let i = 0; i < l.length; i++) {
            const f = l.feature(i),
              a = f.properties,
              k = String(a.class);
            if (key === "boundary" && Number(a.admin_level) > 4) continue;
            if (key === "landuse" && !["park", "pitch", "cemetery"].includes(k))
              continue;
            if (key === "transportation" && ["transit", "ferry"].includes(k))
              continue;
            const shapes = f.loadGeometry(),
              s = (512 * factor) / f.extent;
            p.beginPath();
            for (const line of shapes) {
              let px = 0,
                py = 0;
              line.forEach(({ x, y }, j) => {
                px = x * s - 512 * (c.x % factor);
                py = y * s - 512 * (c.y % factor);
                if (j) p.lineTo(px, py);
                else p.moveTo(px, py);
              });
              if (key === "place" || key === "transportation_name") {
                const pt = line[Math.floor(line.length / 2)];
                px = pt.x * s - 512 * (c.x % factor);
                py = pt.y * s - 512 * (c.y % factor);
                const name = String(a.name_en || a.name || "");
                if (
                  !name ||
                  px < Math.min(name.length * 5, 185) ||
                  py < 16 ||
                  px > 512 - Math.min(name.length * 5, 185) ||
                  py > 497 ||
                  used.some(
                    ([x, y]) => Math.abs(px - x) < 150 && Math.abs(py - y) < 44,
                  )
                )
                  continue;
                p.font =
                  key === "place" ? "bold 24px system-ui" : "18px system-ui";
                p.textAlign = "center";
                p.strokeStyle = "#fffdf4";
                p.lineWidth = 5;
                p.strokeText(name, px, py);
                p.fillStyle = "#3c534d";
                p.fillText(name, px, py);
                used.push([px, py]);
              }
            }
            if (key === "place" || key === "transportation_name") continue;
            if (f.type === 3) {
              p.fillStyle =
                key === "water"
                  ? "#95cadb"
                  : key === "building"
                    ? "#d2cabc"
                    : k === "residential"
                      ? "#ebe4d8"
                      : key === "transportation"
                        ? "white"
                        : "#b7d5a3";
              p.fill("evenodd");
            } else {
              p.strokeStyle =
                key === "waterway"
                  ? "#95cadb"
                  : key === "boundary"
                    ? "#c3b9ab"
                    : k === "path"
                      ? "#c8ae88"
                      : k === "rail"
                        ? "#b4b4ac"
                        : "#fff";
              p.lineWidth =
                key === "boundary"
                  ? 2
                  : Math.max(
                      1.25,
                      (k === "path" ? 2 : k === "minor" ? 5 : 8) *
                        2 ** (c.z - 15),
                    );
              p.stroke();
            }
          }
        }
        done(undefined, tile);
      })
      .catch((e) => {
        p.fillStyle = "#536858";
        p.fillText("Map unavailable", 180, 250);
        done(e, tile);
      });
    return tile;
  }
}
export function atlas(
  current: () => P,
  jump: (point: P, name: string) => void,
  walk: (points: P[]) => void,
  offTrail: (p: P) => boolean,
) {
  const dialog = el("sheet") as HTMLDialogElement,
    go = el("go") as HTMLButtonElement,
    input = document.querySelector<HTMLInputElement>("#search input")!,
    results = el("results");
  const map = L.map("map", {
    attributionControl: false,
    maxZoom: 18,
    minZoom: 1,
    worldCopyJump: true,
  });
  new Atlas({ keepBuffer: 1, updateWhenIdle: true }).addTo(map);
  const marker = L.circleMarker([0, 0], {
    radius: 8,
    color: "white",
    weight: 3,
    fillColor: "#185940",
    fillOpacity: 1,
  }).addTo(map);
  const pin = L.circleMarker([0, 0], {
    radius: 9,
    color: "white",
    weight: 3,
    fillColor: "#ea684b",
    fillOpacity: 1,
  });
  const trail = L.polyline([], { weight: 5, color: "#167653" }).addTo(map);
  let target: P,
    explore = true,
    points: P[] = [],
    token = 0,
    label = "";
  function info(name: string, text: string) {
    el("selected").textContent = name;
    el("detail").textContent = text;
  }
  async function pick(p: P, name = "") {
    const seq = ++token;
    results.hidden = true;
    target = p;
    points = [];
    label = name || coord(p);
    trail.setLatLngs([]);
    pin.setLatLng(p).addTo(map);
    go.disabled = true;
    if (Math.abs(p[0]) > 85) {
      info("Outside map coverage", "Choose a latitude between −85° and 85°.");
      return;
    }
    if (explore) {
      info(label, name ? coord(p) : "Move here and look around");
      go.disabled = false;
      return;
    }
    info("Finding a footpath…", "Following mapped streets and paths");
    try {
      const a = current(),
        free = offTrail(p),
        pts = free ? [a, p] : await plan(a, p);
      if (seq !== token) return;
      points = pts;
      trail.setLatLngs(pts);
      pin.setLatLng(points.at(-1)!);
      const d = length(points.map(new Frame(a).local));
      info(
        lengthLabel(d) + " walk",
        "About " +
          Math.max(1, Math.round(d / 84)) +
          " min at 1× · " +
          (free ? "Off trail" : "Snapped to paths"),
      );
      go.disabled = false;
    } catch (e) {
      if (seq === token) info("Try another endpoint", (e as Error).message);
    }
  }
  function open(world: boolean) {
    token++;
    explore = world;
    go.disabled = true;
    results.hidden = true;
    points = [];
    input.value = "";
    el("worldTab").classList.toggle("active", world);
    el("walkTab").classList.toggle("active", !world);
    el("searchWrap").hidden = !world;
    go.textContent = world ? "Go here" : "Walk route";
    info(
      world ? "Where to?" : "Choose an endpoint",
      world
        ? "Search anywhere or tap the map."
        : "Tap a path within 2 km. The green dot is your start.",
    );
    if (!dialog.open) dialog.showModal();
    map.invalidateSize();
    map.setView(current(), world ? 3 : 16, { animate: false });
    marker.setLatLng(current());
    pin.remove();
    trail.setLatLngs([]);
  }
  map.on("click", (e) => {
    const { lat, lng } = e.latlng;
    pick([lat, wrap(lng + 180, 360) - 180]);
  });
  go.onclick = () => {
    dialog.close();
    if (explore) jump(target, label);
    else walk(points);
  };
  el("worldTab").onclick = () => open(true);
  el("walkTab").onclick = () => open(false);
  el("close").onclick = () => dialog.close();
  el("credits").innerHTML = el("credit").innerHTML;
  el("search").onsubmit = async (e) => {
    e.preventDefault();
    input.blur();
    const q = input.value.trim();
    if (!q) return;
    const coords = q.split(/[,\s]+/).map(Number);
    if (coords.length === 2 && coords.every(Number.isFinite)) {
      if (Math.abs(coords[0]) > 85 || Math.abs(coords[1]) > 180) {
        info("Invalid coordinates", "Latitude ±85°, longitude ±180°");
        go.disabled = true;
        return;
      }
      map.setView(coords as P, 16);
      pick(coords as P);
      return;
    }
    const seq = ++token;
    results.hidden = false;
    results.textContent = "Searching…";
    go.disabled = true;
    try {
      const data = await (
        await get(
          "https://photon.komoot.io/api/?limit=6&lang=en&q=" +
            encodeURIComponent(q),
        )
      ).json();
      if (seq !== token) return;
      results.textContent = data.features.length
        ? ""
        : "No results. Try a city name or coordinates.";
      for (const { properties: a, geometry: g } of data.features) {
        const b = document.createElement("button"),
          p: P = [g.coordinates[1], g.coordinates[0]];
        b.textContent = [
          ...new Set([a.name, a.city, a.state, a.country].filter(Boolean)),
        ].join(", ");
        b.onclick = () => {
          input.value = b.textContent!;
          map.setView(p, 16);
          pick(p, [a.name, a.country].filter(Boolean).join(", "));
        };
        results.append(b);
      }
    } catch {
      if (seq === token)
        results.textContent =
          "Search unavailable. Tap the map or enter coordinates.";
    }
  };
  return open;
}
