/* Daily news updater for MedEdu Study Hub.
   - Google News RSS se medical-education headlines leta hai
   - sirf headline + source + date + link jodta hai (poora article copy nahi karta)
   - news.js me AUTO-NEWS-START / AUTO-NEWS-END ke beech ka hissa hi badalta hai
   - haath se likhi khabrein kabhi nahi chhuti */
const fs = require("fs");
const FILE = process.env.NEWS_FILE || "news.js";
const MAX_AGE_DAYS = 3, KEEP_DAYS = 30, MAX_NEW = 10;
const QUERIES = ["NEET PG", "NEET UG", "FMGE", "NMC medical colleges", "MCC NEET counselling", "BSc Nursing admission", "NEET MDS BDS",
  "RUHS result", "RUHS MBBS result", "RUHS exam", "MUHS result", "RGUHS result", "KNRUHS result", "BFUHS result", "KGMU result", "university of health sciences result MBBS"];
const RELEVANT = /RUHS|MUHS|RGUHS|KNRUHS|BFUHS|WBUHS|KGMU|health sciences|NEET|NMC|FMGE|NBEMS|NTA\b|MCC|MBBS|BDS|MDS|medical|nursing|AIIMS|INI-?CET|counsel|doctor|resident|stipend|health ministry/i;
const START = "/* AUTO-NEWS-START", END = "/* AUTO-NEWS-END */";
const feedUrl = q => `https://news.google.com/rss/search?q=${encodeURIComponent(q + " when:3d")}&hl=en-IN&gl=IN&ceid=IN:en`;

const decode = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10))).replace(/&apos;/g, "'").replace(/&amp;/g, "&").replace(/<[^>]+>/g, "").trim();
const tag = (block, name) => { const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)); return m ? decode(m[1]) : ""; };
const istDate = d => new Date(d.getTime() + 5.5 * 3600e3).toISOString().slice(0, 10);
const norm = t => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 60);

function parseFeed(xml) {
  return (xml.match(/<item>[\s\S]*?<\/item>/g) || []).map(b => {
    let title = tag(b, "title"), srcName = tag(b, "source");
    const i = title.lastIndexOf(" - "); if (i > 0) { if (!srcName) srcName = title.slice(i + 3); title = title.slice(0, i); }
    const d = new Date(tag(b, "pubDate"));
    return { title: title.trim(), link: tag(b, "link"), srcName: srcName || "News", date: isNaN(d) ? null : d };
  }).filter(x => x.title && x.link && x.date);
}
function category(t) {
  if (/result|scorecard|merit list|cut-?off/i.test(t)) return "Results";
  if (/counsel|seat|admission|registration|choice filling|allotment|round \d|colleges?\b|intake/i.test(t)) return "Admissions";
  if (/exam|admit card|schedule|syllabus|notification|FMGE|NEET/i.test(t)) return "Exams";
  return "Notices";
}
async function getFeeds() {
  if (process.env.FEED_FILE) return [fs.readFileSync(process.env.FEED_FILE, "utf8")];
  const out = [];
  for (const q of QUERIES) {
    try { const r = await fetch(feedUrl(q), { signal: AbortSignal.timeout(20000), headers: { "User-Agent": "Mozilla/5.0 MedEduNewsBot" } }); if (r.ok) out.push(await r.text()); else console.log("feed failed", q, r.status); }
    catch (e) { console.log("feed error", q, e.message); }
  }
  return out;
}
const D = "https://mededustudyhub.in";
const esc = t => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const UNI = /universit|UHS|KGMU|RUHS|MUHS|RGUHS|KNRUHS|BFUHS|WBUHS|NBEMS|NTA\b|FMGE|NEET|INI-?CET/i;
const YEAR = new Date().getFullYear();
const PAGES = [
  { file: "latest-medical-news.html", title: `Latest Medical News ${YEAR}: NEET PG, NEET UG, FMGE, NMC & University Result Updates | MedEdu Study Hub`,
    h1: "Latest Medical Education News", desc: "Daily medical education news for MBBS, BDS and nursing students: NEET PG, NEET UG, FMGE, NMC notices, counselling, RUHS and other university result updates with source links.",
    intro: "Daily headlines for MBBS, BDS and BSc Nursing students: entrance exams, counselling, NMC notices and university results. Each item links to the original source.", filter: () => true, max: 60,
    faq: [["Where can I find daily NEET PG and NEET UG news?", "This page collects the latest NEET PG, NEET UG, FMGE and NMC headlines every day, with a link to the original report."], ["Are the dates confirmed?", "Always confirm exam dates and rules on the official website of the exam body before acting on any news."]] },
  { file: "ruhs-result.html", title: `RUHS Result ${YEAR}: Latest MBBS, BDS & Nursing Result News | MedEdu Study Hub`,
    h1: `RUHS Result ${YEAR}: Latest Updates`, desc: `Latest RUHS result news: Rajasthan University of Health Sciences MBBS, BDS, nursing and PG result updates, exam notices and links to the original sources.`,
    intro: "Latest news about RUHS (Rajasthan University of Health Sciences) results and exams, updated daily. Results are published by the university, so always check its official website for your own result.", filter: x => /RUHS|Rajasthan University of Health Sciences/i.test(x.title + " " + (x.summary || "")), max: 40,
    faq: [["RUHS result kab aata hai?", "RUHS ka result university ki official website par jari hota hai. Is page par hum RUHS result se jude latest news aur unke links jodte rehte hain, taaki update jaldi mile."], ["RUHS MBBS result kaise check karein?", "Official website ke result section me apna roll number ya enrollment number daal kar result dekhein. Tareekh ke liye official notice hi dekhein."]] },
  { file: "university-result-news.html", title: `University Result News ${YEAR}: RUHS, MUHS, RGUHS, KNRUHS & More | MedEdu Study Hub`,
    h1: "University Result News: Medical & Health Sciences", desc: "Latest result news from health sciences universities such as RUHS, MUHS, RGUHS, KNRUHS and BFUHS for MBBS, BDS, nursing and PG courses, with source links.",
    intro: "Result news from medical and health sciences universities across India. Open the source link for details and check your own result on the university's official website.", filter: x => (x.category === "Results" || /result/i.test(x.title)) && UNI.test(x.title), max: 40,
    faq: [["Where do university results come from?", "Results are published by each university on its official website. This page lists news about them with links to the source."], ["Which universities are covered?", "News about RUHS, MUHS, RGUHS, KNRUHS, BFUHS, KGMU and other health sciences universities appears here when it is reported."]] }
];
const CSS = ":root{--bg:#f0f6fb;--card:#fff;--text:#0f2130;--muted:#586f82;--accent:#0d9488;--soft:#e0f5f2;--line:rgba(15,33,48,.12)}@media(prefers-color-scheme:dark){:root{--bg:#08111a;--card:#101e2c;--text:#e8f1f8;--muted:#8ea5b8;--accent:#2dd4bf;--soft:rgba(45,212,191,.14);--line:rgba(148,184,214,.2)}}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}a{color:var(--accent)}header{background:var(--card);border-bottom:1px solid var(--line)}.w{max-width:860px;margin:0 auto;padding:0 18px}.top{display:flex;justify-content:space-between;gap:12px;padding:14px 0;align-items:center}.brand{font-weight:800;color:var(--text);text-decoration:none}.top nav a{margin-left:12px;font-weight:600;font-size:.88rem;text-decoration:none}h1{font-size:1.6rem;line-height:1.25;margin:22px 0 10px}.intro{color:var(--muted)}.n{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:11px 0}.n h2{font-size:1.02rem;margin:6px 0}.n h2 a{color:var(--text);text-decoration:none}.n p{margin:4px 0;color:var(--muted);font-size:.92rem}.m{font-size:.8rem;color:var(--muted)}.c{background:var(--soft);color:var(--accent);padding:2px 9px;border-radius:99px;font-weight:700;margin-right:8px}.faq h3{font-size:1rem;margin:16px 0 4px}.faq p{margin:0;color:var(--muted)}footer{margin:36px 0;padding-top:18px;border-top:1px solid var(--line);color:var(--muted);font-size:.86rem;text-align:center}footer a{margin:0 8px}";
function pageHtml(pg, items) {
  const url = `${D}/${pg.file}`, robots = items.length ? "index,follow,max-snippet:-1" : "noindex,follow";
  const list = items.length ? items.map(x => `<article class="n"><div class="m"><span class="c">${esc(x.category)}</span><time datetime="${esc(x.date)}">${esc(x.date)}</time></div><h2>${/^https?:/.test(x.source || "") ? `<a href="${esc(x.source)}" target="_blank" rel="nofollow noopener">${esc(x.title)}</a>` : esc(x.title)}</h2>${x.summary ? `<p>${esc(x.summary)}</p>` : ""}${x.sourceName ? `<div class="m">Source: ${esc(x.sourceName)}</div>` : ""}</article>`).join("") : `<p class="intro">No recent update has been found yet. This page refreshes every day, so please check back soon.</p>`;
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: D + "/" }, { "@type": "ListItem", position: 2, name: pg.h1, item: url }] },
    { "@type": "CollectionPage", name: pg.title, url, description: pg.desc, inLanguage: "en", isPartOf: { "@type": "WebSite", name: "MedEdu Study Hub", url: D } },
    { "@type": "FAQPage", mainEntity: pg.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] };
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(pg.title)}</title><meta name="description" content="${esc(pg.desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="${robots}"><meta name="theme-color" content="#0d9488"><meta property="og:type" content="website"><meta property="og:site_name" content="MedEdu Study Hub"><meta property="og:title" content="${esc(pg.title)}"><meta property="og:description" content="${esc(pg.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${D}/social-share.png"><meta name="twitter:card" content="summary_large_image">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-3RFFYVFS01"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-3RFFYVFS01');</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script><style>${CSS}</style></head><body>
<header><div class="w top"><a class="brand" href="/">MedEdu Study Hub</a><nav><a href="/">Home</a><a href="news.html">News</a><a href="mbbs-previous-year-papers.html">Papers</a></nav></div></header>
<main class="w"><h1>${esc(pg.h1)}</h1><p class="intro">${esc(pg.intro)}</p>${list}<h2>Frequently asked questions</h2><div class="faq">${pg.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}</div></main>
<footer><div class="w"><a href="/">Home</a><a href="news.html">News</a><a href="latest-medical-news.html">Latest news</a><a href="ruhs-result.html">RUHS result</a><a href="university-result-news.html">University results</a><a href="disclaimer.html">Disclaimer</a><p>Headlines link to the original publishers. Always confirm dates and results on the official website. For educational use only.</p></div></footer></body></html>`;
}
function writePages(newsText) {
  let N = []; try { const w = {}; new Function("window", newsText)(w); N = (w.NEWS || []).slice(); } catch (e) { console.log("news.js padh nahi paya, pages skip"); return []; }
  N.sort((a, b) => (b.date > a.date) - (b.date < a.date));
  const done = [];
  for (const pg of PAGES) { fs.writeFileSync(pg.file, pageHtml(pg, N.filter(pg.filter).slice(0, pg.max))); done.push(pg.file); }
  if (fs.existsSync("sitemap.xml")) {
    let sm = fs.readFileSync("sitemap.xml", "utf8"), today = new Date().toISOString().slice(0, 10);
    for (const f of done) { const loc = `<loc>${D}/${f}</loc>`;
      if (sm.includes(loc)) sm = sm.replace(new RegExp(`(${loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*<lastmod>)[^<]*`), `$1${today}`);
      else sm = sm.replace("</urlset>", `  <url>${loc}<lastmod>${today}</lastmod><priority>0.8</priority></url>\n</urlset>`); }
    fs.writeFileSync("sitemap.xml", sm);
  }
  return done;
}
(async () => {
  let txt = fs.readFileSync(FILE, "utf8");
  const a = txt.indexOf(START), b = txt.indexOf(END);
  if (a < 0 || b < 0 || b < a) { console.error("news.js me AUTO-NEWS-START/END markers nahi mile. Pehle naya news.js upload karein."); process.exit(1); }
  const regionStart = txt.indexOf("*/", a) + 2;
  let old = []; try { old = new Function("return [" + txt.slice(regionStart, b).replace(/\/\*[\s\S]*?\*\//g, "") + "]")(); } catch (e) { console.log("purana auto hissa padh nahi paya, naya banega"); }
  const now = new Date(), minKeep = istDate(new Date(now - KEEP_DAYS * 864e5));
  old = old.filter(x => x && x.date >= minKeep);
  const seen = new Set(old.map(x => norm(x.title)));
  const feeds = await getFeeds(); if (!feeds.length) { console.log("koi feed nahi mila; news.js jaisa hai waisa rahega"); return; }
  const fresh = [], cut = new Date(now - MAX_AGE_DAYS * 864e5);
  for (const xml of feeds) for (const it of parseFeed(xml)) {
    if (it.date < cut || !RELEVANT.test(it.title)) continue;
    const key = norm(it.title); if (seen.has(key) || txt.includes(it.link)) continue; seen.add(key);
    fresh.push({ date: istDate(it.date), category: category(it.title), title: it.title.slice(0, 150), summary: `Reported by ${it.srcName}. Open the link below to read the full story on the publisher's website.`, source: it.link, sourceName: it.srcName, auto: true, _t: it.date });
  }
  fresh.sort((x, y) => y._t - x._t); const add = fresh.slice(0, MAX_NEW).map(({ _t, ...r }) => r);
  const all = add.concat(old).sort((x, y) => (y.date > x.date) - (y.date < x.date));
  const body = all.map(x => "  " + JSON.stringify(x) + ",").join("\n");
  const next = txt.slice(0, regionStart) + "\n" + body + (body ? "\n  " : "  ") + txt.slice(b);
  if (next !== txt) { fs.writeFileSync(FILE, next); console.log(`news.js update: ${add.length} nayi, ${all.length} auto total`); } else console.log("koi badlav nahi");
  console.log("pages:", writePages(fs.readFileSync(FILE, "utf8")).join(", "));
})();
