import {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, Table, TableRow, TableCell, WidthType,
  BorderStyle, ShadingType
} from "docx";
import { writeFileSync } from "fs";

const DATE_STR = "April 30, 2026";
const FILE_DATE = "2026-04-30";
const GENERATED_TIME = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });

const DIVIDER = "━".repeat(46);

function heading1(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 300, after: 100 },
  });
}

function heading2(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 80 },
  });
}

function para(runs, spacing = { before: 60, after: 60 }) {
  const children = Array.isArray(runs)
    ? runs.map(r =>
        typeof r === "string"
          ? new TextRun(r)
          : new TextRun(r)
      )
    : [new TextRun(runs)];
  return new Paragraph({ children, spacing });
}

function bold(text) { return { text, bold: true }; }
function normal(text) { return { text }; }

function labelLine(label, value) {
  return para([bold(label + ": "), normal(value)]);
}

function divider() {
  return new Paragraph({
    children: [new TextRun({ text: DIVIDER, color: "666666", size: 18 })],
    spacing: { before: 160, after: 160 },
  });
}

function starRow(score) {
  const stars = "★".repeat(score) + "☆".repeat(10 - score);
  return para([bold("Trend Score: "), normal(`${stars} (${score}/10)`)]);
}

function verdictLine(verdict, color) {
  return new Paragraph({
    children: [
      new TextRun({ text: "Verdict: ", bold: true }),
      new TextRun({ text: verdict, bold: true, color }),
    ],
    spacing: { before: 60, after: 80 },
  });
}

// ── VERDICT TABLE ──────────────────────────────────────────────
function buildVerdictTable(products) {
  const headerStyle = { bold: true, color: "FFFFFF" };
  const headerShade = { type: ShadingType.SOLID, color: "2C3E50", fill: "2C3E50" };

  const makeHeaderCell = (text) =>
    new TableCell({
      children: [new Paragraph({ children: [new TextRun({ ...headerStyle, text })], alignment: AlignmentType.CENTER })],
      shading: headerShade,
    });

  const headerRow = new TableRow({
    children: [
      makeHeaderCell("Product"),
      makeHeaderCell("Score"),
      makeHeaderCell("Verdict"),
      makeHeaderCell("Best Channel"),
    ],
    tableHeader: true,
  });

  const dataRows = products.map((p, i) => {
    const bg = i % 2 === 0 ? "F7F9FC" : "FFFFFF";
    const shade = { type: ShadingType.SOLID, color: bg, fill: bg };
    const cell = (text) =>
      new TableCell({
        children: [new Paragraph({ children: [new TextRun({ text })], alignment: AlignmentType.CENTER })],
        shading: shade,
      });
    return new TableRow({ children: [cell(p.name), cell(`${p.score}/10`), cell(p.verdict), cell(p.channel)] });
  });

  return new Table({
    rows: [headerRow, ...dataRows],
    width: { size: 100, type: WidthType.PERCENTAGE },
  });
}

// ── PRODUCT DATA ───────────────────────────────────────────────
const products = [
  {
    num: 1,
    name: "Snail Mucin Serum",
    score: 6,
    verdictLabel: "🟡 WATCH",
    verdictColor: "EF9F27",
    verdict: "🟡 WATCH",
    channel: "TikTok Shop / Amazon / DTC",
    whatItIs: "A K-beauty skincare serum using snail secretion filtrate to hydrate, repair, and visibly brighten skin.",
    whyTrending: "TikTok's 'glass skin' aesthetic is at peak virality in April 2026 — before-and-after reels are racking up hundreds of millions of views. Vegan Foundation searches are up +1,048% and full-coverage skincare is surging +959% YoY, pulling snail mucin into the spotlight as a hero ingredient.",
    targetBuyer: "Women 18–35, K-beauty enthusiasts, TikTok skincare community, global (US, UK, Southeast Asia)",
    priceRange: "$10 – $50 (mass-market to premium bundles)",
    topBrands: "COSRX, Benton, Mizon",
    marketSize: "$4.71B (broad snail beauty segment, 2025) → $6.21B in 2026 at 31.8% CAGR",
    growth: "Rising fast",
    opportunity: `The snail mucin category is crowded at the ingredient level but still open for differentiated positioning. A new entrant should lead with a unique angle — vegan snail-mucin alternatives (lab-synthesized), sustainable packaging, or a clinical 'dermatologist-tested' narrative. TikTok Shop is the primary acquisition channel; pairing with micro-influencer seeding in the 50K–500K follower tier yields strong ROI. Margins are healthy at $10–$20 landed cost for a premium-looking $35–$50 SKU. The risk is COSRX's brand lock-in — compete on story and packaging, not ingredient price.`,
  },
  {
    num: 2,
    name: "AR / AI Smart Glasses",
    score: 5,
    verdictLabel: "🟡 WATCH",
    verdictColor: "EF9F27",
    verdict: "🟡 WATCH",
    channel: "DTC / Retail / Amazon",
    whatItIs: "Wearable eyewear with built-in AI audio assistants, camera, and (in premium tiers) augmented reality display overlays.",
    whyTrending: "Meta is expected to launch Ray-Ban Meta Smart Glasses Gen 3 with AR display in H1 2026; Samsung Galaxy Glasses are due Q3 2026; the Apple Vision Pro ecosystem is maturing. XREAL generated $420M in 2025 revenue. The hardware moment has finally arrived for consumer AR.",
    targetBuyer: "Tech-forward adults 25–45, commuters, content creators, early adopters; primarily US, Japan, South Korea",
    priceRange: "$100 – $550 (Meta Ray-Ban to Google/Warby Parker collaboration)",
    topBrands: "Meta (Ray-Ban), XREAL, Google × Warby Parker",
    marketSize: "$24.9B in 2026, projected $46.9B by 2030 at 17.2% CAGR",
    growth: "Rising fast",
    opportunity: `Direct hardware entry is near-impossible for independent sellers (massive R&D moat). The real opportunity is in the accessories and content ecosystem: premium cases, prescription lens adapters for Meta Ray-Ban, cleaning kits, and carrying solutions. Alternatively, AR glasses content creation (tutorials, reviews, setup guides) on YouTube/TikTok is a high-monetization play as the install base expands. Watch for Q3 2026 Samsung launch; accessory demand spikes 4–6 weeks post-launch.`,
  },
  {
    num: 3,
    name: "Infrared Sauna Blankets",
    score: 7,
    verdictLabel: "🟢 HOT OPPORTUNITY",
    verdictColor: "279E75",
    verdict: "🟢 HOT OPPORTUNITY",
    channel: "DTC / Amazon / TikTok Shop",
    whatItIs: "A portable blanket using far-infrared light to generate deep-penetrating heat, delivering at-home sauna therapy benefits for recovery and relaxation.",
    whyTrending: "Home wellness is 2026's biggest macro trend — 58% of consumers report moderate-to-extreme daily stress and are investing in at-home recovery. Google Trends search interest for sauna blankets has climbed steadily. The category is gaining credibility through third-party safety testing (EMF, VOC) that top brands are now publishing.",
    targetBuyer: "Wellness-focused adults 28–50, fitness enthusiasts, remote workers, biohackers; primarily US and Western Europe",
    priceRange: "$200 – $900 (LifePro at $400, Infra Ritual at $699, HigherDOSE at $899)",
    topBrands: "HigherDOSE, Sun Home Saunas, LifePro, Infra Ritual",
    marketSize: "~$800M (infrared sauna accessories segment); broader infrared wellness market in multi-billions",
    growth: "Rising fast",
    opportunity: `This is the strongest opportunity on today's list. The market is still early, with under 10 dominant players globally and a clear quality gap at the $300–$500 mid-tier. A private-label entrant that publishes third-party EMF and VOC test results immediately differentiates from most existing products. DTC with strong educational content (recovery science, athlete testimonials) converts well at 3–4x ROAS on Meta. TikTok 'before and after detox' content is extremely shareable. Key risk: regulatory scrutiny on health claims — stick to 'wellness' language, not medical.`,
  },
  {
    num: 4,
    name: "Heatless Hair Curling Sets",
    score: 6,
    verdictLabel: "🟡 WATCH",
    verdictColor: "EF9F27",
    verdict: "🟡 WATCH",
    channel: "TikTok Shop / Amazon / DTC",
    whatItIs: "Foam, satin, or ribbon rods worn overnight to create bouncy, heat-free curls without thermal damage.",
    whyTrending: "TikTok creators are driving a 'no heat' hair movement with massive before/after transformation videos. Growing awareness of cumulative heat damage from straighteners and curling wands has pushed overnight heatless styling into mainstream beauty routines.",
    targetBuyer: "Women 16–35, hair-health conscious, TikTok beauty community, predominantly US and UK",
    priceRange: "$10 – $45",
    topBrands: "Kitsch (#1 on Amazon), Conair, BATOUDE",
    marketSize: "$500M–$1.2B (estimates vary); growing at 9–15% CAGR through 2033",
    growth: "Rising fast",
    opportunity: `The market is fragmented with 140+ Amazon competitors, but Kitsch is pulling ahead as the recognisable brand. New entrants should focus on differentiation: premium satin finish vs. standard foam, travel-friendly sets with a carrying case, or kits targeting curly/coily hair types that are underserved. TikTok Shop is the #1 acquisition channel — 15–30 second transformation videos with the right audio can break overnight. Avoid competing on price alone; the $8–$12 commodity tier is saturated.`,
  },
  {
    num: 5,
    name: "Viral Comfort Plushies (Seal / Critter Plush)",
    score: 7,
    verdictLabel: "🟢 HOT OPPORTUNITY",
    verdictColor: "279E75",
    verdict: "🟢 HOT OPPORTUNITY",
    channel: "TikTok Shop / Amazon / DTC / Retail",
    whatItIs: "Oversized, high-quality stuffed animals — especially seals, axolotls, and fantasy critters — marketed to adult collectors and gift-givers as emotional comfort objects.",
    whyTrending: "The 'Kidult' trend (adults buying toys) now accounts for 17.3% of total toy spending globally. Seal plushies have logged 25M+ units sold on TikTok Shop. Mystery box formats on TikTok are generating resale surges of 7,000% for limited editions. Cowhide sandals hit 700M+ monthly volume — indicating the broader 'tactile comfort' aesthetic is dominant in 2026.",
    targetBuyer: "Adults 18–30 (Gen Z / younger Millennials), gift-givers, collectors, dorm/home aesthetic builders; global market",
    priceRange: "$15 – $80 (standard retail to oversized limited-edition)",
    topBrands: "Jellycat, Squishmallows (Kellytoy), GUND",
    marketSize: "$15.04B (full plush market, 2026), growing to $28.5B by 2034 at 8.32% CAGR",
    growth: "Rising fast",
    opportunity: `Strong opportunity exists in the 'premium indie plush' niche between mass-market ($15 Walmart plushies) and luxury ($80 Jellycat). A brand with a distinct character universe (original IP) + limited-edition drops + mystery boxes can build cult-level demand. TikTok unboxing is the engine — seeding 50–100 units to micro-creators yields outsized views. The emotional purchase driver ('serotonin', 'comfort', 'desk pet') means emotional branding outperforms feature-based copy. Manufacturing cost is low ($3–$8 FOB China); margins at $35–$60 retail are excellent.`,
  },
];

// ── BUILD DOCUMENT ─────────────────────────────────────────────
const docChildren = [];

// Title block
docChildren.push(
  new Paragraph({
    children: [new TextRun({ text: "DAILY TRENDING PRODUCTS REPORT", bold: true, size: 36, color: "1A1A2E" })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
  }),
  new Paragraph({
    children: [new TextRun({ text: `Date: ${DATE_STR}     Generated: ${GENERATED_TIME}`, size: 22, color: "555555" })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
  }),
  divider(),
);

// Summary
docChildren.push(
  new Paragraph({
    children: [new TextRun({ text: "TODAY'S SUMMARY", bold: true, size: 26, color: "1A1A2E" })],
    spacing: { before: 100, after: 100 },
  }),
  para("April 30, 2026 is defined by two powerful macro forces: the at-home wellness revolution and the TikTok-driven beauty renaissance. Consumers are simultaneously investing in recovery technology (infrared sauna blankets), emotional comfort (viral plushies), and skin-barrier health (snail mucin serums) — all fuelled by social-commerce discovery at scale."),
  divider(),
);

// Product sections
for (const p of products) {
  docChildren.push(
    new Paragraph({
      children: [new TextRun({ text: `PRODUCT #${p.num}: ${p.name}`, bold: true, size: 28, color: "1A1A2E" })],
      spacing: { before: 200, after: 80 },
    }),
    starRow(p.score),
    verdictLine(p.verdictLabel, p.verdictColor),
    labelLine("What it is", p.whatItIs),
    labelLine("Why trending", p.whyTrending),
    labelLine("Target buyer", p.targetBuyer),
    labelLine("Price range", p.priceRange),
    labelLine("Top brands", p.topBrands),
    labelLine("Market size", p.marketSize),
    labelLine("Growth", p.growth),
    labelLine("Best sales channels", p.channel),
    new Paragraph({
      children: [new TextRun({ text: "Opportunity analysis:", bold: true })],
      spacing: { before: 120, after: 60 },
    }),
    para(p.opportunity),
    new Paragraph({ children: [new TextRun({ text: "─".repeat(50), color: "AAAAAA" })], spacing: { before: 160, after: 120 } }),
  );
}

// Verdict table
docChildren.push(
  divider(),
  new Paragraph({
    children: [new TextRun({ text: "TODAY'S VERDICT TABLE", bold: true, size: 26, color: "1A1A2E" })],
    spacing: { before: 100, after: 200 },
  }),
  buildVerdictTable(products),
  divider(),
);

// Tomorrow's ones to watch
docChildren.push(
  new Paragraph({
    children: [new TextRun({ text: "TOMORROW'S ONES TO WATCH", bold: true, size: 26, color: "1A1A2E" })],
    spacing: { before: 100, after: 100 },
  }),
  para([bold("1. LED Light Therapy Masks — "), normal("Blue/red light therapy for acne and skin rejuvenation is rising sharply on Google Trends. Visually striking for TikTok demos; premium DTC brands launching in Q2 2026. Watch for a breakout moment.")]),
  para([bold("2. Portable Matcha Frothers & Kits — "), normal("Matcha is the breakout beverage of 2026, outpacing coffee in Gen Z search interest. Portable frother + ceremonial-grade matcha bundles are a natural DTC play gaining momentum.")]),
  para([bold("3. Fitness Recovery Percussion Guns (Travel Size) — "), normal("Mini massage guns targeting commuters and gym-goers are climbing on Amazon new arrivals. The full-size Theragun market is saturating; compact travel form factor is the emerging gap.")]),
  divider(),
);

// Sources
docChildren.push(
  new Paragraph({
    children: [new TextRun({ text: "SOURCES", bold: true, size: 26, color: "1A1A2E" })],
    spacing: { before: 100, after: 100 },
  }),
  ...([
    "https://blog.trendalytics.co/insights/top-trends-april-2026-report",
    "https://www.echotik.live/blog/tiktok-shop-q2-2026-trending-products-api-list-viral-items/",
    "https://newengen.com/insights/april-2026-tiktok-trends/",
    "https://www.today.com/shop/amazon-april-bestsellers-2026-rcna332329",
    "https://www.grandviewresearch.com/industry-analysis/snail-beauty-products-market-report",
    "https://virtuemarketresearch.com/report/snail-mucin-serum-market",
    "https://www.thebusinessresearchcompany.com/report/ar-and-vr-smart-glasses-global-market-report",
    "https://infraredtested.com/sauna-blankets/best/",
    "https://fortune.com/article/best-sauna-blankets/",
    "https://www.alliedmarketresearch.com/heatless-hair-curler-market-A74609",
    "https://www.asinsight.com/report/US/heatless-curlers",
    "https://www.grandviewresearch.com/industry-analysis/stuffed-animal-plush-toys-market",
    "https://finance.yahoo.com/news/stuffed-animals-plush-toys-market-160000019.html",
    "https://www.simon-kucher.com/en/insights/top-consumer-retail-trends-watch-2026",
    "https://www.digitalcommerce360.com/2026/03/26/ecommerce-trends-the-fastest-growing-online-retailers-in-2026/",
    "https://usadrop.com/trending-dropshipping-products-april/",
    "https://katiecouric.com/shopping/best-new-products-2026/",
  ]).map(url => para(url, { before: 30, after: 30 }))
);

const doc = new Document({ sections: [{ children: docChildren }] });

const filename = `${FILE_DATE}-trending-products-report.docx`;
const outPath = `C:/Users/shahe/Desktop/daily market research/${filename}`;

Packer.toBuffer(doc).then(buf => {
  writeFileSync(outPath, buf);
  console.log(`Saved: ${filename}`);
}).catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
