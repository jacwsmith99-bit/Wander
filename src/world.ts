import * as T from "three";
import { Frame, P, dist, nearest, mix } from "./geo.ts";
import { features, heights, canvas, Feature } from "./data.ts";
import { texture, random, City, tower, Instances, Height } from "./scenery.ts";
const size = 920;
export const eiffel: P = [48.85826, 2.2945];
export function release(root: T.Group) {
  root.traverse((m) => {
    if (m instanceof T.Mesh) {
      m.geometry.dispose();
      m.material.map?.dispose();
      m.material.dispose();
      if (m instanceof T.InstancedMesh) m.dispose();
    }
  });
  root.clear();
}
export function sky(scene: T.Scene) {
  scene.fog = new T.FogExp2(0xffefd8, 0.00225);
  scene.add(new T.HemisphereLight(0xfff9ee, 0xb3b1bc, 1.86));
  const light = new T.DirectionalLight(0xffedd2, 2.06);
  light.position.set(-60, 85, 45);
  scene.add(light);
  const globe = new T.Mesh(
    new T.SphereGeometry(9000, 36, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 dir;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);}
 void main(){
 vec3 d=normalize(dir); float h=max(0.,d.y);
 vec3 high=vec3(.22,.58,.85), horizon=vec3(1.,.943,.848);
 vec3 c=mix(horizon,high,smoothstep(-.04,.48,h)*.86+min(h,.9)*.14);
 vec2 p=d.xz/(h+.035)*3.;
 float cloud=noise(p)*.57+noise(p*2.52)*.28+noise(p*5.1)*.1+noise(p*12.)*.05;
 c=mix(c,vec3(1.,.99,.95),smoothstep(.56,.75,cloud)*smoothstep(.04,.25,h)*.85);
 float v=max(dot(d,normalize(vec3(-.8,.6,.55))),0.);
 c+=vec3(1.,.8,.48)*(.38*pow(v,14.)+.75*pow(v,280.)+smoothstep(.9994,.9996,v));
 gl_FragColor=vec4(c,1.);
 }`,
    }),
  );
  globe.frustumCulled = false;
  globe.renderOrder = -1;
  scene.add(globe);
  return globe;
}
function ground(root: T.Group, h: Height, map: T.Texture) {
  const geom = new T.PlaneGeometry(size, size, 128, 128).rotateX(-Math.PI / 2);
  const p = geom.getAttribute("position");
  for (let i = 0; i < p.count; i++) p.setY(i, h(p.getX(i), p.getZ(i)));
  geom.computeVertexNormals();
  const mat = new T.MeshLambertMaterial({ map });
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec3 ground;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nground=position;",
      );
    s.fragmentShader =
      "varying vec3 ground;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `#include <map_fragment>
 vec2 grid = floor(ground.xz*17.);
 float grain=fract(52.982*fract(dot(grid,vec2(.06711056,.00583715))));
 diffuseColor.rgb *= 1.+(grain-.5)*.16*(1.-smoothstep(3.,22.,distance(cameraPosition,ground)));
 `,
      );
  };
  root.add(new T.Mesh(geom, mat));
}
export async function build(origin: P, initial: boolean) {
  const frame = new Frame(origin),
    root = new T.Group();
  const [{ edges, out, failed }, { raw: elevation, flat }] = await Promise.all([
    features(frame, size / 2 + 30),
    heights(frame),
  ]);
  const start = nearest([0, 0], edges),
    snap =
      initial && start.edge && start.gap < 85 ? start.point : ([0, 0] as P);
  const openSea =
    !edges.length &&
    out.some((f) => f.kind === "water") &&
    !out.some((f) => ["landuse", "landcover", "building"].includes(f.kind));
  const coastal = out.some((f) => f.kind === "water" && f.cls === "ocean");
  const raw = (x: number, z: number) =>
    openSea ? 0 : coastal ? Math.max(0, elevation(x, z)) : elevation(x, z);
  const dem0 = raw(0, 0);
  // Interpolate on the same two triangles as PlaneGeometry, including hillside walks.
  const step = size / 128;
  function h(x: number, z: number) {
    const a = Math.floor(x / step) * step,
      b = Math.floor(z / step) * step,
      u = (x - a) / step,
      v = (z - b) / step;
    const ab = raw(a + step, b),
      ba = raw(a, b + step);
    return (
      (u + v <= 1
        ? raw(a, b) * (1 - u - v) + ab * u + ba * v
        : raw(a + step, b + step) * (u + v - 1) + ab * (1 - v) + ba * (1 - u)) -
      dem0
    );
  }
  const [ex, ez] = frame.local(eiffel),
    paris = Math.hypot(ex, ez) < 1100;
  const ctx = canvas(2048).getContext("2d", { willReadFrequently: true })!;
  const unit = 2048 / size;
  ctx.scale(unit, unit);
  ctx.translate(size / 2, size / 2);
  const town = out.filter((f) => f.kind === "building").length > 28;
  const latitude = Math.abs(origin[0]),
    arid =
      origin[0] > 17 && origin[0] < 32 && origin[1] > -16 && origin[1] < 57;
  const background =
    !town && latitude > 69
      ? "#e1e8e6"
      : !town && arid
        ? "#dec898"
        : town
          ? "#d8d1bd"
          : "#acbd70";
  ctx.fillStyle = background;
  ctx.fillRect(-460, -460, 920, 920);
  function path(rings: P[][]) {
    ctx.beginPath();
    for (const ring of rings) {
      ctx.moveTo(...ring[0]);
      for (let j = 1; j < ring.length; j++) ctx.lineTo(...ring[j]);
    }
  }
  function stroke(w: number, c: string) {
    ctx.lineWidth = w;
    ctx.strokeStyle = c;
    ctx.stroke();
  }
  const sorted = (k: string) => out.filter((f) => f.kind === k);
  const colors: Record<string, string> = {
    sand: "#e6cf97",
    grass: "#9cbb62",
    wood: "#739957",
    forest: "#739957",
    cemetery: "#91ad63",
    park: "#9cbb62",
    pitch: "#8eb769",
    farmland: "#c7bd72",
    ice: "#ebf6ff",
    rock: "#a7a197",
    wetland: "#8eac82",
    scrub: "#829d53",
    residential: "#d8d1bd",
    commercial: "#d8d1bd",
    industrial: "#ccc4b6",
  };
  for (const f of [
    ...sorted("landuse"),
    ...sorted("landcover"),
    ...sorted("water"),
    ...sorted("waterway"),
  ]) {
    const color = f.kind.startsWith("water") ? "#599fad" : colors[f.cls];
    if (!color) continue;
    path(f.rings);
    if (f.type === 3) {
      ctx.fillStyle = color;
      ctx.fill("evenodd");
    } else stroke(3, color);
  }
  const roads = sorted("transportation").sort(
    (a, b) => Number(a.props.layer || 0) - Number(b.props.layer || 0),
  );
  const width = (f: Feature) =>
    (
      ({
        motorway: 12,
        trunk: 10,
        primary: 10,
        secondary: 9,
        minor: 6,
        tertiary: 7,
        rail: 2.5,
        service: 4,
        path: f.props.subclass === "pedestrian" ? 7 : 2.8,
      }) as Record<string, number>
    )[f.cls] || 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  for (const phase of [0, 1, 2])
    for (const f of roads) {
      path(f.rings);
      const w = width(f),
        foot = f.cls === "path";
      if (f.type === 3) {
        ctx.fillStyle = "#dbcdb6";
        ctx.fill("evenodd");
        continue;
      }
      if (!phase) stroke(w + (foot ? 0.7 : 3.7), foot ? "#c4b692" : "#b7b2a8");
      else if (phase === 1)
        stroke(w, foot ? "#e4d2b2" : f.cls === "rail" ? "#5a5650" : "#777b80");
      else if (w >= 7 && !foot) {
        ctx.setLineDash([3.5, 5]);
        stroke(0.24, "#eee9ca");
        ctx.setLineDash([]);
      }
    }
  const trees = new Instances(),
    wood = new Instances(),
    iron = new Instances(),
    city = new City();
  const elev = (p: P) => h(...p);
  const shadow = (x: number, z: number, r: number) => {
    ctx.fillStyle = "rgba(36,45,51,.22)";
    ctx.beginPath();
    ctx.ellipse(
      x + r * 0.5,
      z - r * 0.5,
      r * 1.25,
      r * 0.84,
      -0.62,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  };
  const seed = ([x, z]: P) =>
    Math.round(((x + frame.xy[0] * frame.scale) / frame.scale) * 1e8) * 131 +
    Math.round(((z + frame.xy[1] * frame.scale) / frame.scale) * 1e8);
  let count = 0;
  for (const f of sorted("building")) {
    const a = f.rings[0];
    if (a.length < 4) continue;
    const x = a.reduce((n, p) => n + p[0], 0) / a.length,
      z = a.reduce((n, p) => n + p[1], 0) / a.length;
    if (paris && Math.hypot(x - ex, z - ez) < 84) continue;
    const area =
      Math.abs(
        a.slice(1).reduce((v, [x, z], i) => v + a[i][0] * z - a[i][1] * x, 0),
      ) * 0.5;
    if (area < 7) continue;
    const ht = Number(f.props.render_height) || 6,
      base = Number(f.props.render_min_height) || 0;
    if (ht <= base || ht < 1.25) continue;
    path(f.rings);
    ctx.save();
    ctx.fillStyle = "#b4a998";
    ctx.fill("evenodd");
    ctx.restore();
    ctx.save();
    ctx.translate(Math.min(35, ht * 0.55), -Math.min(25, ht * 0.41));
    path(f.rings);
    ctx.fillStyle = "rgba(36,47,68,.22)";
    ctx.fill("evenodd");
    ctx.restore();
    const y = elev([x, z]);
    city.house(f.rings, y, ht, base, seed(a[0]));
    count++;
  }
  city.add(root);
  // Keep a separate obstacle mask for short, unmapped terrain walks.
  const mask = canvas(920).getContext("2d", { willReadFrequently: true })!;
  mask.translate(460, 460);
  for (const feature of out) {
    if (!["water", "waterway", "building"].includes(feature.kind)) continue;
    mask.beginPath();
    for (const ring of feature.rings) {
      mask.moveTo(...ring[0]);
      for (const p of ring.slice(1)) mask.lineTo(...p);
    }
    if (feature.type === 3) mask.fill("evenodd");
    else mask.stroke();
  }
  const blocked = mask.getImageData(0, 0, 920, 920).data;
  function crossCountry(a: P, b: P) {
    if (
      failed ||
      dist(a, b) > 245 ||
      dist(a, b) < 1 ||
      (nearest(a, edges).gap < 85 && edges.length)
    )
      return false;
    const steps = Math.ceil(dist(a, b));
    let y = h(...a);
    for (let i = 0; i <= steps; i++) {
      const p = mix(a, b, i / steps),
        height = h(...p);
      if (
        Math.max(Math.abs(p[0]), Math.abs(p[1])) >= 459 ||
        Math.abs(height - y) > 0.77 ||
        blocked[4 * (Math.floor(p[1] + 460) * 920 + Math.floor(p[0] + 460)) + 3]
      )
        return false;
      y = height;
    }
    return true;
  }
  const pixels = ctx.getImageData(0, 0, 2048, 2048).data;
  function groundAt(x: number, z: number) {
    const i =
      4 * (Math.floor((z + 460) * unit) * 2048 + Math.floor((x + 460) * unit));
    return [pixels[i], pixels[i + 1], pixels[i + 2]];
  }
  const leaves = [0x68913e, 0x79a040, 0x94b54e, 0x578747, 0x7fa140, 0x66893c];
  function tree(x: number, z: number, s: number, rng: () => number) {
    const y = h(x, z),
      angle = rng() * 6.28;
    shadow(x, z, s * 0.43);
    wood.put(
      x,
      y + s * 0.235,
      z,
      s * 0.048,
      s * 0.56,
      s * 0.048,
      0x694932,
      angle,
    );
    const c = leaves[Math.floor(rng() * leaves.length)];
    trees.put(x, y + s * 0.67, z, s * 0.36, s * 0.415, s * 0.34, c, angle);
    if (Math.hypot(x, z) < 210) {
      trees.put(
        x + s * 0.18,
        y + s * 0.63,
        z - s * 0.115,
        s * 0.245,
        s * 0.275,
        s * 0.235,
        0x52793e,
        angle + 1,
      );
      trees.put(
        x - s * 0.105,
        y + s * 0.8,
        z + s * 0.12,
        s * 0.254,
        s * 0.286,
        s * 0.27,
        0x94b74b,
        angle - 0.4,
      );
    }
  }
  const grid =
      frame.scale /
      Math.round(
        (40075016.686 * Math.cos((Math.round(origin[0]) * Math.PI) / 180)) / 9,
      ),
    ox = frame.xy[0] * frame.scale,
    oz = frame.xy[1] * frame.scale;
  for (let x = -(ox % grid) - grid * Math.ceil(450 / grid); x < 450; x += grid)
    for (
      let z = -(oz % grid) - grid * Math.ceil(450 / grid);
      z < 450;
      z += grid
    ) {
      const rng = random(seed([x, z])),
        a = x + grid * rng(),
        b = z + grid * rng(),
        [r, g, l] = groundAt(a, b);
      if (
        !arid &&
        g > r &&
        r > l &&
        rng() < (r === 115 ? 0.83 : r === 156 ? 0.095 : town ? 0.07 : 0.025) &&
        !(paris && Math.abs((a - ex) * 0.7 + (b - ez) * 0.714) < 26)
      )
        tree(a, b, 5 + 6 * rng(), rng);
    }
  for (const f of roads) {
    if (
      f.type !== 2 ||
      ["rail", "motorway", "pier"].includes(f.cls) ||
      f.props.brunnel === "bridge"
    )
      continue;
    const ps = f.rings[0],
      w = width(f),
      avenue = f.props.subclass === "pedestrian",
      foot = f.cls === "path";
    for (let i = 1; i < ps.length; i++) {
      const a = ps[i - 1],
        b = ps[i],
        d = dist(a, b),
        rng = random(seed(a));
      if (d < 12) continue;
      const dx = (b[1] - a[1]) / d,
        dz = (a[0] - b[0]) / d;
      for (let t = 6; t < d; t += avenue ? 10 : 21) {
        const q = mix(a, b, t / d);
        for (const side of [-1, 1]) {
          const x = q[0] + side * dx * (w * 0.5 + 1.8),
            z = q[1] + side * dz * (w * 0.5 + 1.8);
          if (Math.hypot(x, z) > 365) continue;
          const [r, g, l] = groundAt(x, z);
          if (
            r < 130 ||
            l > r ||
            r === 180 ||
            r === 228 ||
            Math.hypot(x - snap[0], z - snap[1]) < 4 ||
            blocked[(Math.floor(z + 460) * 920 + Math.floor(x + 460)) * 4 + 3]
          )
            continue;
          const y = h(x, z);
          if (avenue || (!foot && rng() < 0.42))
            tree(x, z, 5.6 + rng() * 3, rng);
          else if (side === 1 && Math.hypot(x, z) < 180) {
            iron.put(x, y + 1.95, z, 0.11, 4.2, 0.11, 0x263d42);
            iron.put(x, y + 0.25, z, 0.25, 0.55, 0.25, 0x233c3b);
            iron.put(x, y + 4.02, z, 0.38, 0.57, 0.38, 0xffebad);
            iron.put(x, y + 4.36, z, 0.55, 0.13, 0.55, 0x253b3e);
            shadow(x, z, 0.43);
          }
        }
      }
    }
  }
  trees.add(root, new T.IcosahedronGeometry(1, 0));
  wood.add(root);
  iron.add(root);
  if (paris) {
    tower(root, ex, h(ex, ez), ez);
    const landmark = root.children.at(-1) as T.InstancedMesh;
    (landmark.material as T.MeshLambertMaterial).fog = false;
  }
  ground(root, h, texture(ctx.canvas));
  const far = new T.PlaneGeometry(6300, 6300, 94, 94).rotateX(-Math.PI / 2),
    pos = far.getAttribute("position");
  for (let i = 0; i < pos.count; i++)
    pos.setY(
      i,
      h(pos.getX(i), pos.getZ(i)) -
        Math.max(7, 50 - Math.hypot(pos.getX(i), pos.getZ(i)) * 0.1),
    );
  far.computeVertexNormals();
  root.add(
    new T.Mesh(
      far,
      new T.MeshLambertMaterial({ color: openSea ? 0x599fad : 0x9ba678 }),
    ),
  );
  return {
    root,
    frame,
    h,
    overWater: groundAt(...snap)[2] === 173,
    crossCountry,
    start: snap,
    edges,
    failed,
    flat,
    count,
    canvas: ctx.canvas,
    paris,
    away: start.edge ? start.gap : Infinity,
  };
}
