# Search Console workflow (cheatsoncehuman.org)

1. Add the **domain** property for `cheatsoncehuman.org` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://cheatsoncehuman.org/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/oncehuman-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-oncehuman-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/oncehuman-cheats/hwid-spoofer/` |

Legacy host and path redirects are defined in `public/_redirects`.