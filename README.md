# Gardens Beneath Which Rivers Flow · Build 1 v16

A single, walkable Three.js 0.186.1 valley for **12 Days of Astra**. This architectural and environmental meditation takes its framing from Quran 32:17 and Sahih al-Bukhari 3244. The Unseen, *al-Ghayb*, is beyond human imagination. This study makes no claim to depict it. The northern horizon is an abstract arrangement of light, colour and geometric arcs.

## Walking the valley

Enter at the southern threshold and walk forward to reach the northern gate. Eight gates frame a 144 × 178 m terraced landscape. The central walk crosses the springs, passes through the hollow pearl pavilion and rises 16.5 m to the summit. Twenty side bridges lead across the four rivers to the gardens, pearl tents and glazed galleries.

1. **Mudhammatan Garden** surrounds the golden shade tree and paired fountains.
2. **al-Kawthar Terrace** sits between four branching channels of water, milk, luminous crystal-white wine and honey.
3. **al-Firdaws & Ghuraf** overlooks the valley from the cascades, courtyard palaces and glazed chambers. The ground-floor galleries are open to visitors. The two storeys above them are visible through clear, two-sided walls. From the lower gardens, look up toward the east or west for glints of distant chambers.

At the middle terrace, compare the gold furnishings on the west bank with silver on the east. Both settings have brimming silver crystal cups, long-necked ewers and shallow platters. The Sources drawer distinguishes the reports behind these details from the artistic choices made for this study.

The three numbers are optional camera bookmarks. Each follows a clear route in the same world. The highlighted button tracks your current tier, including during a glide. Walking or looking around returns control immediately.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Walk | WASD or arrows at 6.2 m/s, hold Shift for 10.5 m/s | Left joystick |
| Look | Drag | Swipe on the right |
| Glide to a tier | 1, 2, 3 or the navigation buttons | Tap a tier |
| Open or close sources | I or Sources | Tap Sources or the close button |
| Toggle wind and water | M or Mute | Tap Mute |
| Change mobile detail | | Tap HQ or Lite |

## Local development

Use a browser with WebGL2. The project generates its geometry and textures locally. No model or image downloads are needed.

```sh
npm ci
npm run dev
```

Run the route checks and serve the production build with

```sh
node --test
npm run build
npm run preview
```

The shared survey in [valleyPlan.js](src/scenes/valleyPlan.js) defines the terrain, channel edges, stair flights and bridge profiles. The [route tests](tests/valley.test.mjs) build the same collision footprints as the renderer. The tests cover a complete walk in both directions, bridge approaches and rails, stair landings, separated waterways and routes from the gates and interiors.

## Foliage in v15

The full valley now uses sculpted foliage from gate to gate. Look for the overlapping myrtle sprays by the southern bridge, the spiralling cypress plumes on the riverbank and the curved, backlit leaves under the Golden Tree.

[Myrtle and hanging dates](screenshots/v15_closeup_lower_shrubs_fruits.png) · [Cypress and orchard](screenshots/v15_closeup_mid_cypress_orchard.png) · [Golden Tree canopy](screenshots/v15_closeup_golden_tree_canopy.png)

Compare the [v14 lower garden](screenshots/v14p2_lower_mudhammatan_fruit.png) with the [same view in v15](screenshots/v15_wide_lower_valley.png). The [verification notes](docs/V15_FOLIAGE_QA.md) include camera positions, draw counts and the foliage survey.

## v14 pass 1 captures

[Lower garden](screenshots/v14p1_lower_mudhammatan.png) · [Pearl terrace](screenshots/v14p1_mid_kawthar.png) · [Summit](screenshots/v14p1_upper_firdaws.png) · [Valley overview](screenshots/v14p1_overview_valley.png)

The 1280 × 720 captures use elevated inspection cameras to show the riverbeds and the relationship between terraces. The player walks at a 1.75 m eye height. See the [verification notes](docs/V14_PASS1_QA.md) for the camera positions and WebGL results.

## Open-Science Dual-AI Workflow
This project documents the full transparent collaboration between **Human Creative Direction**, **Gemini Neon** (`gemini.google.com` — research, concept art, visual QA, forensic auditing, prompt architecture), and **GPT-6.3 Astra** (`codex-cli 0.180.0` — 3D engine & GLSL implementation).

- Full 9-run telemetry, quota deltas, A/B `medium` vs `max` benchmark, and Human ↔ Gemini log: [`docs/FULL_ITERATION_LEDGER.md`](docs/FULL_ITERATION_LEDGER.md)
- Forensic transcript & code audit (Runs 1–4): [`docs/BENCHMARK_AUDIT_RUN1_TO_RUN4.md`](docs/BENCHMARK_AUDIT_RUN1_TO_RUN4.md)
- Verbatim prompts archive: [`docs/prompts/`](docs/prompts/)
