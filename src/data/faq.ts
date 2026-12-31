import type { IconName } from "../components/icons/types";
import {
  blogPostPath,
  normalizeInternalPath,
  productPath,
  ROUTES,
} from "../utils/path";
export type FaqTopic =
  | "all"
  | "plans"
  | "esp"
  | "scripts"
  | "safety"
  | "products"
  | "blog"
  | "setup";
export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}
function a(text: string): string {
  return text;
}
function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}
/** Plain tier names, avoid repeating the same anchor text across many FAQ answers. */ const lite = "Lite";
const pro = "Pro";
const productsHub = link("Dead by Daylight cheat products hub", ROUTES.products);
const productsHubAlt = link("main Dead by Daylight products catalog", ROUTES.products);
const productsHubGuides = link(
  "tier pages on the products hub",
  ROUTES.products,
);
const hwid = link("HWID Spoofer utility page", productPath("hwid-spoofer"));
const hwidAlt = link(
  "hardware ID spoofer listing",
  productPath("hwid-spoofer"),
);
const ugc = link("UGC appeal workspace", productPath("ugc"));
const ugcAlt = link("UGC ban-appeal tool page", productPath("ugc"));
const ugcInit = link("UGC recovery options", productPath("ugc"));
const skin = link("Dead by Daylight skin changer", "/go/skin-changer/");
const skinAlt = link("Pro tier (combat modules)", productPath("pro"));
const faqPage = link("pre-purchase FAQ hub", ROUTES.faq);
const faqPageAlt = link("complete buying FAQ index", ROUTES.faq);
const blog = link("Dead by Daylight buy guides archive", ROUTES.blog);
const litePage = link("Lite ESP and map overlay tier page", ROUTES.productsLite);
const proPage = link("Pro combat assist tier page", ROUTES.productsPro);
const guideFeatures = link(
  "Dead by Daylight cheats features guide",
  blogPostPath("features"),
);
const guideRunnerRoles = link("Runner abilities and roles guide", blogPostPath("runner-roles"));
const guideEsp = link("ESP and map overlay setup guide", blogPostPath("esp"));
const guidePatch = link(
  "Dead by Daylight patch day checklist",
  blogPostPath("patch-day"),
);
const guideBuy = link(
  "is a Dead by Daylight cheat subscription worth it",
  blogPostPath("buy-guide"),
);
const guideExternal = link("external cheat guide", blogPostPath("external"));
const guideStream = link(
  "stream-proof setup guide",
  blogPostPath("stream-proof"),
);
const guideAdmin = link(
  "practice-mode and dev commands guide",
  blogPostPath("cheat-codes"),
);
const guideHwid = link(
  "HWID spoofer vs new account guide",
  blogPostPath("hwid"),
);
const guideEacInit = link(
  "anti-cheat failed to initialize troubleshooting guide",
  blogPostPath("anti-cheat-error"),
);
const guideAimbot = link("combat assist and aim assist guide", blogPostPath("aimbot"));
export const siteFaqs: SiteFaqItem[] = [
  {
    id: "status",
    topic: "setup",
    icon: "faqStatus",
    q: "Where do I check if Dead by Daylight cheats are online?",
    a: a(
      "Check the status page on cheatsdbd.org or the Discord #status channel. Check again after a game or anti-cheat update.",
    ),
  },
  {
    id: "after-buy",
    topic: "setup",
    icon: "faqAfterBuy",
    q: "What happens after I buy?",
    a: a(
      "After checkout, the portal gives you the loader, setup guide, and saved profiles. Read the guide first and follow its launch steps.",
    ),
  },
  {
    id: "ban-risk",
    topic: "safety",
    icon: "faqBanRisk",
    q: "Can I get banned using Dead by Daylight cheats?",
    a: a(
      "Yes, there is always a risk of getting banned when using cheats without a HWID spoofer. Our cheat receives regular anti-cheat updates, and the HWID spoofer is designed to change hardware identifiers. However, neither can guarantee protection against bans.",
    ),
  },
  {
    id: "platforms",
    topic: "setup",
    icon: "faqPlatforms",
    q: "Which platforms are supported?",
    a: a(
      "Windows 10 or 11, 64-bit, on PC. Console, macOS, and Linux versions are not supported.",
    ),
  },
  {
    id: "license-move",
    topic: "setup",
    icon: "faqLicenseMove",
    q: "Can I move my license to a new PC?",
    a: a(
      "Usually. Request an HWID reset in the portal or contact support on Discord. The number of resets depends on your plan.",
    ),
  },
  {
    id: "products-page",
    topic: "products",
    icon: "faqProductsPage",
    q: "Where are products and utilities listed?",
    a: `${productsHub} lists ${link("Dead by Daylight Cheats in the catalog", productPath("pro"))}, ${link("HWID Spoofer in the catalog", productPath("hwid-spoofer"))}, and ${link("UGC in the catalog", productPath("ugc"))} with feature lists and checkout via our partner.`,
  },
  {
    id: "what-is-esp",
    topic: "esp",
    icon: "faqWhatIsEsp",
    q: "What is Dead by Daylight ESP and what does it show?",
    a: `ESP adds on-screen markers for players and selected objects. The exact options depend on the current build. ${lite} is the awareness plan; ${pro} adds aim options. See the ${guideEsp} or check the ${litePage} for the current list.`,
    scopes: ["lite", "pro"],
  },
  {
    id: "esp-vs-scripts",
    topic: "esp",
    icon: "faqEspVsScripts",
    q: "What is the difference between ESP and combat assist?",
    a: `ESP and map overlays show information on screen. Aim options affect how the game responds to your input. Check the ${pro} page for current aim features; ${lite} is the ESP-focused plan.`,
  },
  {
    id: "which-tier-esp",
    topic: "plans",
    icon: "faqWhichTierEsp",
    q: "Which tier do I need for ESP only?",
    a: `${lite} is the ESP-focused plan. ${pro} adds aim options. Skin tools and other utilities are separate, so check the product list before checkout.`,
    scopes: ["lite"],
  },
  {
    id: "which-tier-scripts",
    topic: "scripts",
    icon: "faqWhichTierScripts",
    q: "Which tier includes Combat assist and aim timing assist?",
    a: `${pro} includes the listed aim options and ESP. ${lite} is for overlays and does not include aim assist. Check the product page for the current feature list.`,
    scopes: ["pro"],
  },
  {
    id: "aim-modes",
    topic: "scripts",
    icon: "faqEspVsScripts",
    q: "Combat assist or Aim assist, which should I use?",
    a: `Aim options can feel different from one setup to another. Start gently, change one setting at a time, and stop if the result feels off. The ${guideAimbot} explains the listed controls.`,
    scopes: ["pro"],
  },
  {
    id: "no-aim timing",
    topic: "scripts",
    icon: "faqWhichTierScripts",
    q: "How does aim timing assist work in Dead by Daylight?",
    a: `Availability and behavior depend on the current Pro build. Ask support whether shot-timing controls are included, then test one setting at a time in a low-pressure session. No setting removes account risk.`,
    scopes: ["pro"],
  },
  {
    id: "match-prep",
    topic: "plans",
    icon: "faqRankTiers",
    q: "What should I check before a Dead by Daylight match?",
    a: `Check your controls, game version, and current status notes after an update. For team roles, read ${guideRunnerRoles} and pick one job to focus on this match. Change one setting at a time so you can tell what helped.`,
  },
  {
    id: "elite-slots",
    topic: "plans",
    icon: "faqEliteSlots",
    q: "When can product access be unavailable?",
    a: `A game update can pause access while compatibility is checked. Read the current status page and ask support if you need help understanding an update notice.`,
    scopes: ["pro"],
  },
  {
    id: "stream-proof",
    topic: "esp",
    icon: "faqStreamProof",
    q: "Can OBS capture my overlay?",
    a: `Capture behavior depends on the overlay and recording method. Do not assume a software capture option works with a capture card. Record a local test and see ${guideStream}.`,
  },
  {
    id: "undetected",
    topic: "safety",
    icon: "faqUndetected",
    q: "Are Dead by Daylight cheats guaranteed?",
    a: a(
      "No. A status label is not a safety guarantee. Check the latest update notes and remember that third-party tools can put your account at risk.",
    ),
  },
  {
    id: "esp-safer",
    topic: "safety",
    icon: "faqEspSafer",
    q: "Is ESP-only safer than combat assist?",
    a: a(
      "Using ESP without aim options does not make it safe. Other players can still notice unusual information or behavior, and account action is possible.",
    ),
  },
  {
    id: "hwid-when",
    topic: "products",
    icon: "faqHwidWhen",
    q: "When do I need the HWID Spoofer?",
    a: `Use ${hwid} when a fresh Windows PC account gets blocked instantly on one PC but works on another, a hardware-level restriction. It is not for account-only bans; see ${ugcAlt} for appeal workflows instead.`,
    scopes: ["hwid-spoofer"],
  },
  {
    id: "hwid-after-ban",
    topic: "safety",
    icon: "faqHwidWhen",
    q: "Do I need a new account and a spoofer after a game ban?",
    a: `It depends on the restriction. A device restriction is different from an account ban. Read the ${guideHwid} and check the official notice before buying anything.`,
  },
  {
    id: "ugc-what",
    topic: "products",
    icon: "faqUgcWhat",
    q: "What is UGC?",
    a: `${ugc} is a workspace for organizing appeal notes, screenshots, and timelines. It cannot remove a ban or promise an appeal will succeed.`,
    scopes: ["ugc"],
  },
  {
    id: "skin-changer",
    topic: "products",
    icon: "faqSkinChanger",
    q: "Does Skin unlock modify my Windows PC inventory?",
    a: `${skin} changes the local preview on your PC. It does not add anything to your account, and other players may see your actual inventory. Check the product page for supported items.`,
    scopes: ["pro"],
  },
  {
    id: "external-loader",
    topic: "products",
    icon: "faqExternalLoader",
    q: "Is the loader injected into the Dead by Daylight install?",
    a: `Dead by Daylight Cheats runs external with cloud config sync, no files are written into the Dead by Daylight install directory. anti-cheat risk still applies. See the ${guideExternal} and ${productsHubAlt}.`,
  },
  {
    id: "blog-vs-cheats",
    topic: "blog",
    icon: "faqBlogVsCheats",
    q: "Are practice-mode commands the same as Dead by Daylight cheats?",
    a: `No. Built-in practice/admin commands only work where you have host rights. Paid Dead by Daylight cheats are separate products for live matches and team fights, see the ${proPage} and the ${guideAdmin}.`,
  },
  {
    id: "blog-setup",
    topic: "blog",
    icon: "faqBlogSetup",
    q: "Where do blog setup guides point for purchase?",
    a: `Guides link to tier pages and ${productsHubGuides}. Checkout runs through our secure partner, never paste loader files from random Discord DMs. Walkthrough: ${guideBuy}.`,
  },
  {
    id: "compare-plans",
    topic: "plans",
    icon: "faqStatus",
    q: "Where do I compare plans side by side?",
    a: `Each cheat tier page includes a compare table. This FAQ page collects product, cheat and blog answers in one place, and the ${guideFeatures} maps every module to a tier.`,
  },
  {
    id: "who-lite",
    topic: "plans",
    icon: "faqWhoLite",
    q: "Who should stay on Lite?",
    a: `Players who only want ESP, map overlay, and stream-proof options without aim assist. Use ${litePage} and stay on ${lite}.`,
    scopes: ["lite"],
  },
  {
    id: "who-pro",
    topic: "plans",
    icon: "faqWhoPro",
    q: "Who should buy Pro?",
    a: `If you want aim controls, review the current feature list and status before opening ${proPage}. The ${guideFeatures} explains how awareness and aim settings serve different purposes.`,
    scopes: ["pro"],
  },
  {
    id: "anti-cheat-update",
    topic: "safety",
    icon: "faqEacUpdate",
    q: "What should I do after a anti-cheat or Dead by Daylight update?",
    a: a(
      "Pause third-party software and ask support to confirm compatibility with the new Dead by Daylight version. Check the patch-day checklist and do not treat a label alone as a safety guarantee.",
    ),
  },
  {
    id: "anti-cheat-init",
    topic: "setup",
    icon: "faqEacUpdate",
    q: "anti-cheat says it failed to initialize, is that a ban?",
    a: `Not necessarily. Verify Dead by Daylight files through Steam and follow official Easy Anti-Cheat troubleshooting. Keep the exact error message for support. See ${guideEacInit}; account restrictions are a separate issue covered by ${ugcInit}.`,
  },
  {
    id: "discord-help",
    topic: "setup",
    icon: "faqDiscordHelp",
    q: "How do I get install help?",
    a: a(
      "Open Discord after purchase with your order email, Windows version and Dead by Daylight client build. Staff walk through loader setup live.",
    ),
  },
  {
    id: "server-types",
    topic: "plans",
    icon: "faqServerModes",
    q: "Do tiers work on matches, official servers and community servers?",
    a: `Mode compatibility can change. Ask support which Dead by Daylight modes and features are currently tested for ${lite} and ${pro} before buying.`,
  },
  {
    id: "zoom-hack",
    topic: "esp",
    icon: "faqZoomHack",
    q: "Which tier includes FOV Hack?",
    a: `Check the current ${lite} and ${pro} feature lists for camera FOV options. A wider view can help awareness but may make distant targets smaller; no setting guarantees safety.`,
    scopes: ["lite"],
  },
  {
    id: "vehicle-esp",
    topic: "esp",
    icon: "faqWhatIsEsp",
    q: "What does Player and pack ESP highlight?",
    a: `Player indicators may show opponents, teammates and distance information. The exact markers depend on the current build; see ${link("readable ESP layout tips", blogPostPath("esp"))}.`,
    scopes: ["lite", "pro"],
  },
  {
    id: "auto-farm",
    topic: "scripts",
    icon: "faqAutoFarm",
    q: "Which tier includes objective helpers?",
    a: `Objective helpers ship on ${pro}. ${lite} stays ESP-only without farm automation.`,
    scopes: ["pro"],
  },
  {
    id: "private-cheats",
    topic: "safety",
    icon: "faqPrivateCheats",
    q: "What are private Dead by Daylight cheats?",
    a: a(
      "Private means per-user keys and maintained builds, not public zip packs. Dead by Daylight Cheats ships portal delivery for ESP, aim assist and map overlay tiers.",
    ),
  },
  {
    id: "faq-more",
    topic: "all",
    icon: "faqMore",
    q: "Where is the full FAQ?",
    a: `This site includes landing FAQs and per-page sections. See the ${faqPage} for all product, cheat and blog answers, or read ${blog} for deep guides.`,
  },
];
export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) =>
    [
      "status",
      "after-buy",
      "ban-risk",
      "platforms",
      "license-move",
      "products-page",
    ].includes(f.id),
  );
}
export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) => f.topic !== "all");
}
/** Shared FAQ block copy + filters (home, /faq/, products, blog). */ export const SITE_FAQ_SECTION_COPY =
  {
    eyebrow: "Dead by Daylight topics",
    title: "Browse Dead by Daylight cheat answers by category",
    subtitle:
      "Filter Dead by Daylight plans, ESP, combat assist, products, setup and buy-guide answers.",
  } as const;
export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  "all",
  "plans",
  "esp",
  "scripts",
  "safety",
  "products",
  "blog",
  "setup",
];
/** Section copy when FAQ list is scoped to the current page (not /faq/). */ export const CONTEXTUAL_FAQ_SECTION_COPY =
  {
    eyebrow: "FAQ",
    title: "Questions about this page",
    subtitle:
      "Answers tied to what you are reading, visit the FAQ page for every topic.",
  } as const;
export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ["all"];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== "all" && present.has(topic)) topics.push(topic);
  }
  return topics;
}
export function getProductFaqs(
  slug: string,
  kind: "tier" | "utility",
): SiteFaqItem[] {
  const general = siteFaqs.filter(
    (f) =>
      !f.scopes &&
      ["setup", "safety", "plans", "esp", "scripts"].includes(f.topic),
  );
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const tierCompare = siteFaqs.filter((f) =>
    ["compare-plans", "undetected", "anti-cheat-update"].includes(
      f.id,
    ),
  );
  const combined =
    kind === "tier"
      ? [...scoped, ...tierCompare, ...general.slice(0, 8)]
      : [...scoped, ...general.slice(0, 6)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
const blogTopicFaqs: Record<string, SiteFaqItem[]> = {
  Guides: [
    {
      id: "blog-guide-start",
      topic: "blog",
      icon: "faqBlogGuideStart",
      q: "Should I use practice-mode commands in live Community servers or Competitive?",
      a: a(
        "No. community servers-mode and offline trainer tools only work when you host community servers offline. Live Competitive, matches and team fights need separate Dead by Daylight cheats from cheatsdbd.org tiers, and carries ban risk.",
      ),
    },
    {
      id: "blog-guide-tier",
      topic: "blog",
      icon: "faqBlogGuideTier",
      q: "Which tier matches this guide?",
      a: `ESP and radar topics → ${lite}. Aim-control topics → ${pro}. Skin and other utilities have separate product details.`,
    },
    {
      id: "blog-guide-status",
      topic: "blog",
      icon: "faqBlogGuideStatus",
      q: "Is this guide still valid after a patch?",
      a: a(
        "Check the article date and the status line. Patch-day articles note when modules change, Discord #status has the latest build notes after each Dead by Daylight update or major patch.",
      ),
    },
  ],
  Setup: [
    {
      id: "blog-setup-loader",
      topic: "blog",
      icon: "faqBlogSetupLoader",
      q: "Where do I download the loader?",
      a: a(
        "Only from your operator portal after checkout, not from third-party links in comments or DMs.",
      ),
    },
    {
      id: "blog-setup-lobby",
      topic: "blog",
      icon: "faqBlogSetupLobby",
      q: "Should I test in the community servers first?",
      a: a(
        "Yes. Load conservative presets in community servers or low-pop bot matches before busy matches, official servers and PvPs. Tune aim FOV, smoothing and ESP distance caps over several sessions.",
      ),
    },
  ],
  Features: [
    {
      id: "blog-features-modules",
      topic: "blog",
      icon: "faqBlogGuideTier",
      q: "Are all modules in this article on every tier?",
      a: `No. Lite and ${pro} list different awareness and aim options. Utilities may be separate. Confirm the current module list before checkout.`,
    },
  ],
  Updates: [
    {
      id: "blog-updates-anti-cheat",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "How fast do builds update after a Dead by Daylight patch?",
      a: `Update timing varies. Ask support for the latest compatibility check before launching a third-party tool, and see ${guidePatch}.`,
    },
  ],
  Troubleshooting: [
    {
      id: "blog-trouble-anti-cheat",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "Is a anti-cheat error always a ban?",
      a: a(
        "No. Start with Windows PC file verification, a anti-cheat reinstall and a clean restart. A ban message names the account or hardware; startup errors usually do not.",
      ),
    },
  ],
  Security: [
    {
      id: "blog-sec-anti-cheat",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "Does this article guarantee availability status?",
      a: a(
        "No article guarantees availability or account safety. Ask support for the most recent compatibility verification.",
      ),
    },
  ],
};
const defaultBlogFaqs: SiteFaqItem[] = [
  {
    id: "blog-default-1",
    topic: "blog",
    icon: "faqBlogDefault1",
    q: "Are blog guides official product documentation?",
    a: `Articles explain game settings and setup steps. For current product details, open the ${link("checkout-ready products overview", ROUTES.products)}.`,
  },
  {
    id: "blog-default-2",
    topic: "blog",
    icon: "faqBlogDefault2",
    q: "Need help applying this guide?",
    a: a(
      "Open Discord with your order email and the article slug. Staff reference the same portal presets mentioned in guides.",
    ),
  },
  {
    id: "blog-default-3",
    topic: "blog",
    icon: "faqBlogDefault3",
    q: "Will settings in this article work next patch?",
    a: a(
      "Check status after Dead by Daylight update. Portal presets update with patch notes, reload configs instead of copying old sliders.",
    ),
  },
];
export function getBlogFaqs(tag: string, slug: string): SiteFaqItem[] {
  const topicFaqs = blogTopicFaqs[tag] ?? [];
  const slugHints: SiteFaqItem[] = [];
  if (
    slug.includes("map-hack") ||
    slug.includes("esp") ||
    slug.includes("map-overlay") ||
    slug.includes("zoom")
  ) {
    slugHints.push({
      id: "blog-slug-esp",
      topic: "esp",
      icon: "faqBlogSlugEsp",
      q: "Which tier covers ESP and map overlay from this article?",
      a: `${lite} includes Player ESP, Player and pack ESP, map overlay and FOV hack. ${pro} adds aim assist on the same overlay stack.`,
    });
  }
  if (
    slug.includes("script") ||
    slug.includes("combo") ||
    slug.includes("aim timing") ||
    slug.includes("aim")
  ) {
    slugHints.push({
      id: "blog-slug-scripts",
      topic: "scripts",
      icon: "faqBlogSlugScripts",
      q: "Which tier includes the combat assist and aim timing modules in this article?",
      a: `${pro} and ${pro} ship aim assist, target select and aim timing assist. ${lite} is ESP and map overlay only.`,
    });
  }
  if (slug.includes("hwid") || slug.includes("ban") || slug.includes("anti-cheat")) {
    slugHints.push({
      id: "blog-slug-hwid",
      topic: "products",
      icon: "faqBlogSlugHwid",
      q: "Does this article replace HWID or UGC products?",
      a: `Recovery and anti-cheat guides complement ${link("HWID recovery product details", productPath("hwid-spoofer"))} and ${link("UGC case-tracking page", productPath("ugc"))}, read product pages for workflow scope and realistic outcomes.`,
    });
  }
  if (slug.includes("stream")) {
    slugHints.push({
      id: "blog-slug-stream",
      topic: "esp",
      icon: "faqStreamProof",
      q: "Does stream-proof mode hide everything from OBS?",
      a: `It hides the cheat overlay on supported capture methods. Always record a local test with your exact OBS scene first, see the ${guideStream}.`,
    });
  }
  if (slug.includes("skin")) {
    slugHints.push({
      id: "blog-slug-skin",
      topic: "products",
      icon: "faqSkinChanger",
      q: "Do other players see my changed skins?",
      a: `No. ${skinAlt} is a local preview on your client; other players see your real inventory.`,
    });
  }
  return [...slugHints, ...topicFaqs, ...defaultBlogFaqs].slice(0, 8);
}
export const compareRows = [
  {
    feature: "Player ESP (boxes, names, stamina)",
    icon: "comparePlayerEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Player outlines & team tags",
    icon: "skeletonEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Role & opponent ESP",
    icon: "lootEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Map overlay",
    icon: "compareMinimapHack" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "FOV camera hack",
    icon: "compareZoomHack" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Stream Proof overlay",
    icon: "compareStreamproof" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Cloud config backup",
    icon: "compareCloudBackup" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Precision combat assist / aim assist",
    icon: "featureaimbot" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Aim assist (smoothed)",
    icon: "softAim" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Target select (head/chest/body)",
    icon: "boneSelect" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Shot FOV & target selector",
    icon: "compareTargetSelector" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "aim timing / power-bar assist",
    icon: "noRecoil" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Playstyle profiles (matches, official servers, community servers)",
    icon: "stepCrosshair" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Timed shot helper",
    icon: "triggerBot" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "objective helpers",
    icon: "compareAutoFarm" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Full minimap overlay suite",
    icon: "uavMapOverlay" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Skin unlock (Unlock All)",
    icon: "compareSkinChanger" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Priority patch queue",
    icon: "comparePriorityPatch" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Direct Discord support",
    icon: "compareDevSupport" as const,
    lite: false,
    pro: false,
  },
];

const productsHubPageFaqs: SiteFaqItem[] = [
  {
    id: "hub-after-update",
    topic: "plans",
    icon: "faqComparePlans",
    q: "What should I check before using a cheat after a game update?",
    a: a(
      "Check the status page for your product first. Wait until it shows Online, read the compatibility notes, then follow the portal setup steps. Start with the recommended settings and contact support if anything is unclear.",
    ),
  },
  {
    id: "hub-status-before-buy",
    topic: "products",
    icon: "faqStatus",
    q: "Why should I check the status page before checkout?",
    a: a(
      "Game updates can pause a build while offsets are checked. The status page shows whether each product is Online or Offline so you do not pay during downtime. After a patch, confirm Online for your tier, then download from the buyer portal.",
    ),
  },
  {
    id: "hub-utilities-separate",
    topic: "products",
    icon: "faqHwidWhen",
    q: "Are HWID Spoofer and UGC included with a Dead by Daylight product?",
    a: a(
      "No. HWID Spoofer, UGC appeal tools, skin preview, and Cloud DMA are separate utilities with their own listings. Check each product page for its purpose, requirements, and current availability.",
    ),
  },
  {
    id: "hub-delivery",
    topic: "setup",
    icon: "faqAfterBuy",
    q: "What happens after I pay for a product?",
    a: a(
      "You receive portal access with delivery steps and the current loader build when status is Online. Save your order ID, follow the setup guide for your tier, and test in a solo raid before stacking every module. Support can verify compatibility if a step fails.",
    ),
  },
];

const blogHubPageFaqs: SiteFaqItem[] = [
  {
    id: "blog-hub-start",
    topic: "blog",
    icon: "faqBlogGuideStart",
    q: "Where should I start on the guides page?",
    a: a(
      "Start with the basic Dead by Daylight guide, then open the settings, aim practice, or patch-day article that matches your question. Each guide focuses on one topic and links to related help.",
    ),
  },
  {
    id: "blog-hub-vs-products",
    topic: "blog",
    icon: "faqBlogVsCheats",
    q: "Do these articles replace the product pages?",
    a: a(
      "No. Guides teach ideas and safe habits; product pages list what each tier ships today. Always match a guide to the current feature table and status page before you buy or change your setup.",
    ),
  },
  {
    id: "blog-hub-patch",
    topic: "setup",
    icon: "faqEacUpdate",
    q: "Which guide should I read after a game update?",
    a: a(
      "Use the patch-day checklist article, then check loader status before launching anything. Guides explain what to verify; the status page tells you if a new build is offered for your product.",
    ),
  },
  {
    id: "blog-hub-settings",
    topic: "setup",
    icon: "faqBlogSetup",
    q: "I only want calmer ESP—any guide for that?",
    a: a(
      "Yes. Start with the ESP and settings guides: they cover filters, distance, and turning clutter off so raids stay readable. Practice in a low-pressure match before you copy a profile to trios or PvP.",
    ),
  },
];

const supportHubPageFaqs: SiteFaqItem[] = [
  {
    id: "support-hub-contact",
    topic: "setup",
    icon: "faqDiscordHelp",
    q: "How do I reach support for loader or checkout issues?",
    a: a(
      "Use the contact options on this page with your order ID, Windows version, and the exact error text. For loader problems, say which product tier you bought and whether the status page showed Online when you downloaded.",
    ),
  },
  {
    id: "support-hub-checkout",
    topic: "plans",
    icon: "faqAfterBuy",
    q: "Payment went through but I cannot find my download.",
    a: a(
      "Check the email used at checkout and open the buyer portal link from your receipt. If nothing arrived after ten minutes, contact support with the payment reference—do not buy a second key until delivery is confirmed.",
    ),
  },
  {
    id: "support-hub-launch",
    topic: "setup",
    icon: "faqExternalLoader",
    q: "The game or loader will not start—what should I send support?",
    a: a(
      "Copy the full error message, verify Dead by Daylight files in Steam, note your last game update, and list any security tools running. Support needs that detail to point you to the right step instead of guessing.",
    ),
  },
  {
    id: "support-hub-ban",
    topic: "safety",
    icon: "faqBanRisk",
    q: "Can support guarantee my account is safe?",
    a: a(
      "Our cheat receives regular anti-cheat compatibility updates to help reduce detection risks. Using a HWID spoofer may provide an additional layer of protection, but no tool can guarantee complete account safety.",
    ),
  },
];

export function getProductsHubPageFaqs(): SiteFaqItem[] {
  return productsHubPageFaqs;
}

export function getBlogHubPageFaqs(): SiteFaqItem[] {
  return blogHubPageFaqs;
}

export function getSupportHubPageFaqs(): SiteFaqItem[] {
  return supportHubPageFaqs;
}

const reviewsHubPageFaqs: SiteFaqItem[] = [
  {
    id: "reviews-verified",
    topic: "products",
    icon: "faqAfterBuy",
    q: "What does the product label on a review mean?",
    a: a(
      "It shows which product the review is about, so you can browse the feedback. The label does not mean we independently verified the purchase.",
    ),
  },
  {
    id: "reviews-filter",
    topic: "products",
    icon: "faqComparePlans",
    q: "How do I find reviews for a specific product?",
    a: a(
      "Use the filters above the reviews. Pick a product or rating to narrow the list.",
    ),
  },
  {
    id: "reviews-trust",
    topic: "safety",
    icon: "faqBanRisk",
    q: "Are these reviews a guarantee for your account?",
    a: a(
      "All our reviews are authentic and shared by real customers. If other users have had a smooth experience without issues, you can expect a similar experience. However, every account is different, and we cannot guarantee zero risk.",
    ),
  },
  {
    id: "reviews-leave",
    topic: "setup",
    icon: "faqDiscordHelp",
    q: "Can I share feedback after I buy?",
    a: a(
      "Yes. Contact support with your order reference and a short note about your experience. You can include your product and game version too.",
    ),
  },
];

export function getReviewsHubPageFaqs(): SiteFaqItem[] {
  return reviewsHubPageFaqs;
}
