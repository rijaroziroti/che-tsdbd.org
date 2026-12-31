# Search Console workflow (cheatsdbd.org)

1. Add the **domain** property for `cheatsdbd.org` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://cheatsdbd.org/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/dbd-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-dbd-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/dbd-cheats/hwid-spoofer/` |

Legacy host and path redirects are defined in `public/_redirects`.