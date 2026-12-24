# Wander

A first-person browser prototype for exploring real places on foot. Start in Paris, open the location button and search for a city, street or landmark. You can also tap the world map or enter decimal coordinates in latitude, longitude order.

## Walk

- Drag the scene to look around. Tap a nearby path to walk there. **Start walk** picks a nearby destination in the direction of your view.
- Open **Map → Plan walk**, then tap up to 2 km from your position. Review the line and select **Walk route**. The distance limit is between endpoints. The walk itself can be longer.
- Use the pace button for 0.75×, 1×, 1.5× or 2×. Use the crosshair to face the route again. Space pauses or resumes, and M opens the walking map.
- On open land without nearby paths, try a short walk up to 245 m. The prototype checks for mapped water, buildings and steep elevation changes. Some locations only support looking around.
- Position and the remaining route are saved in local browser storage. Returning to a route leaves it paused. Opening the map also suspends movement.

## Run

The checked-in JavaScript bundle works on a static host. For GitHub Pages select **Deploy from a branch → main → / (root)**. For local development use Node 24 and Python 3.

```sh
npm ci
npm test
npm run build
npm run serve
```

Visit http://localhost:8000. Rebuild and commit wander.js and its legal notices whenever you change the TypeScript. No API key or backend is needed. A WebGL 2 browser and an internet connection are required.

## How the world works

The client loads OpenFreeMap vector tiles around the viewpoint. It rasterizes land, roads, water and shadows into a ground texture, drapes the texture over Terrarium elevation samples and batches extruded building footprints into meshes. The renderer places procedural windows, roofs, trees and lamps. Paris includes a custom lattice tower. Elsewhere landmarks primarily use mapped footprints. The local scene recenters as the player walks. Map and elevation tiles are held in bounded in-memory caches.

The route planner builds a local graph from vector linework, splits intersections at grade, snaps endpoints and runs A* with a preference for paths. It approximates walking for a game. It is unsuitable for real navigation. Generalized tiles omit some access rules, crossings, elevations and barriers. Expect some inaccurate routes, building heights, bridges, shorelines and slopes. Map coverage ends at 85 degrees north and south. Shorter routes may be necessary near the latitude limits. There are no quests, vehicles or economy in this build.

## Data and privacy

- [OpenFreeMap](https://openfreemap.org/) · [OpenMapTiles](https://openmaptiles.org/) · [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL](https://opendatacommons.org/licenses/odbl/). [Report map errors](https://www.openstreetmap.org/fixthemap).
- Terrain © [Mapzen, OpenStreetMap and others](https://www.mapzen.com/rights/), from [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/).
- [Photon by komoot](https://github.com/komoot/photon) receives submitted text searches. Coordinate entry is parsed locally. Tile requests disclose the area viewed to the respective providers. The game does not request device GPS.
- These public endpoints are best effort. Set up dedicated services before scaling search traffic. Runtime dependencies are credited in THIRD_PARTY.txt and wander.js.LEGAL.txt.
