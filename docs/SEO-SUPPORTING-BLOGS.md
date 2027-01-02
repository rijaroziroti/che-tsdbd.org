# oncehuman supporting blog indexation

Supporting guides use `noindex` and canonicalize to the closest primary guide. The two replacement guides for weapons and inventory remain indexable with self-canonicals.

| Supporting URL | Primary URL |
| --- | --- |
| `/blog/elite/` | `/blog/features/` |
| `/blog/buy-oncehuman-combat-assist-ranked/` | `/blog/buy-guide/` |
| `/blog/undetected-oncehuman-cheats/` | `/blog/are-oncehuman-cheats-safe/` |
| `/blog/oncehuman-combat-assist-silent-magic-bullet/` | `/blog/recoil/` |
| `/blog/oncehuman-resources-aim/` | `/blog/recoil/` |
| `/blog/oncehuman-esp-ESP/` | `/blog/esp/` |
| `/blog/oncehuman-anti-cheat-undetected/` | `/blog/are-oncehuman-cheats-safe/` |
| `/blog/roles/` | `/blog/lite-vs-pro/` |
| `/blog/vehicles/` | `/blog/map-overlay/` |
| `/blog/cameras/` | `/blog/fov/` |

The audit configuration is maintained in `scripts/seo-support-config.mjs` and runtime blog canonical rules in `src/config/blogSeoIndex.ts`.
