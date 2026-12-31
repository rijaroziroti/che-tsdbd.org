# dbd supporting blog indexation

Supporting guides use `noindex` and canonicalize to the closest primary guide. The two replacement guides for weapons and inventory remain indexable with self-canonicals.

| Supporting URL | Primary URL |
| --- | --- |
| `/blog/elite/` | `/blog/features/` |
| `/blog/buy-dbd-combat-assist-ranked/` | `/blog/buy-guide/` |
| `/blog/undetected-dbd-cheats/` | `/blog/are-dbd-cheats-safe/` |
| `/blog/dbd-combat-assist-silent-magic-bullet/` | `/blog/recoil/` |
| `/blog/dbd-resources-aim/` | `/blog/recoil/` |
| `/blog/dbd-esp-ESP/` | `/blog/esp/` |
| `/blog/dbd-anti-cheat-undetected/` | `/blog/are-dbd-cheats-safe/` |
| `/blog/roles/` | `/blog/lite-vs-pro/` |
| `/blog/vehicles/` | `/blog/map-overlay/` |
| `/blog/cameras/` | `/blog/fov/` |

The audit configuration is maintained in `scripts/seo-support-config.mjs` and runtime blog canonical rules in `src/config/blogSeoIndex.ts`.
