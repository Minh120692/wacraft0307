import { BLOG_ROOT, LOCALE_LANG, alternatePaths, getPost } from "./blog.js";
import { blogPostHref, pageHref, routeFor } from "./site-content.js";
import { SITE_URL, absoluteAsset, absoluteUrl } from "./site-url.js";

/**
 * Page-level SEO for the static export: titles, descriptions, canonical, hreflang,
 * Open Graph and the site-wide JSON-LD, for the marketing pages, the blog indexes
 * and the blog posts. Kept free of JSX so `node --test` can import it; pages and
 * layouts only call these builders.
 */

/** Brand shown in titles, `og:site_name` and the JSON-LD `name`. */
export const SITE_NAME = "WA+CRAFT";

/** 1200×630 brand card for every page and post that has no image of its own. */
export const DEFAULT_OG_IMAGE = "/assets/img/og-default.png";

/** Open Graph locale for each locale key. */
export const OG_LOCALE = {
  default: "ja_JP",
  en: "en_US",
};

/** Title and description of every page that has no front-matter of its own. */
export const PAGE_META = {
  default: {
    home: {
      title: "WA+CRAFT | ベトナム人材紹介・採用支援と事業・業務コンサルティング",
      description:
        "日本とベトナムから、人と事業の可能性を。WA+CRAFTは、ベトナム人材の紹介・採用支援、事業・業務コンサルティング、営業・プロモーション支援、CRM・業務改善支援で、企業の課題整理から実行までを支えます。",
    },
    recruitment: {
      title: "ベトナム人材紹介・採用支援 | WA+CRAFT",
      description:
        "日本語や理工系を学ぶ大学卒業者、日本での就業経験があるベトナム人材をご紹介。採用目的と求人要件の整理から、相互理解の支援、受入準備の相談まで、納得のある採用を支えます。",
    },
    consulting: {
      title: "事業・業務コンサルティング | WA+CRAFT",
      description:
        "営業活動の立ち上げ、顧客・案件管理、業務の属人化解消、AI・ITツールの活用まで。現状と目指す姿を整理し、実行計画の作成から導入・運用まで一緒に進めます。",
    },
    "sales-crm": {
      title: "営業・プロモーション支援／CRM・業務改善支援 | WA+CRAFT",
      description:
        "市場調査・営業リスト作成・初期アプローチから、SNS・Web・動画での情報発信、問い合わせ対応やCRMでの顧客管理まで。商談につながる仕組みづくりと運用を支援します。",
    },
    works: {
      title: "事例・取り組み | WA+CRAFT",
      description: "ダナンの不動産仲介会社へのCRMサービス提供など、現場の業務に合わせたWA+CRAFTの取り組みをご紹介します。",
    },
    about: {
      title: "会社案内・代表メッセージ | WA+CRAFT",
      description:
        "言葉を越えて、可能性をつなぐ。WA+CRAFTの考え方と4つの価値観、代表メッセージ、会社概要、ご相談から支援開始までの流れをご紹介します。",
    },
    solutions: {
      title: "EC運営・BPO・マーケティング・動画・営業支援 | WA+CRAFT",
      description:
        "EC運営支援、BPO・業務改善、SEO・SNSなどのデジタルマーケティング、EC・SNS向け動画制作、顧客リスト作成からCRM管理までの営業支援。Wa+Craftの5つのソリューションをご紹介します。",
    },
    blog: {
      title: "ブログ | WA+CRAFT",
      description:
        "EC運営、業務改善・BPO、デジタルマーケティングなど、ビジネスに役立つ情報を発信するWA+CRAFTのブログです。",
    },
    contact: {
      title: "お問い合わせ | WA+CRAFT",
      description:
        "EC運営、BPO・業務改善、デジタルマーケティング、動画制作、営業・CRM支援に関するご質問やご相談は、こちらのフォームからお気軽にお問い合わせください。48時間以内に折り返しご連絡いたします。",
    },
  },
  en: {
    home: {
      title: "WA+CRAFT | Vietnamese talent recruitment and business consulting",
      description:
        "Unlocking the potential of people and business, from Japan and Vietnam. WA+CRAFT supports companies with Vietnamese talent recruitment, business and operations consulting, sales and promotion, and CRM and process improvement.",
    },
    recruitment: {
      title: "Vietnamese Talent & Recruitment Support | WA+CRAFT",
      description:
        "We introduce Vietnamese graduates in Japanese, science and engineering, and professionals with work experience in Japan, supporting everything from hiring requirements to mutual understanding and onboarding preparation.",
    },
    consulting: {
      title: "Business & Operations Consulting | WA+CRAFT",
      description:
        "From launching sales and managing customers and deals to reducing key-person dependency and using AI and IT tools, we map your challenges, build an action plan and support rollout and operation.",
    },
    "sales-crm": {
      title: "Sales, Promotion & CRM Support | WA+CRAFT",
      description:
        "Market research, prospect lists and outreach, social media, web and video content, inquiry handling and CRM management: we build and run the systems that turn prospects into deals.",
    },
    works: {
      title: "Works & Case Studies | WA+CRAFT",
      description: "Projects shaped around real operations, including a CRM service for a real estate agency in Da Nang.",
    },
    about: {
      title: "About WA+CRAFT | Philosophy, Message and Company",
      description:
        "Connecting potential beyond language. Our philosophy and values, a message from our representative, company overview and how we work from first inquiry to getting started.",
    },
    solutions: {
      title: "E-commerce, BPO, Marketing, Video and Sales Support | WA+CRAFT",
      description:
        "Wa+Craft's five solutions: marketplace operations, BPO and process improvement, SEO and social marketing, e-commerce and social video, and sales support from prospect lists to CRM.",
    },
    blog: {
      title: "Blog | WA+CRAFT",
      description:
        "Practical insights on e-commerce operations, process improvement, BPO and digital marketing from WA+CRAFT.",
    },
    contact: {
      title: "Contact Us | WA+CRAFT",
      description:
        "Questions about e-commerce operations, BPO, digital marketing, video production or sales and CRM support? Send us a message through this form and we will reply within 48 hours.",
    },
  },
};

function localeKey(locale = "default") {
  return locale === "en" ? "en" : "default";
}

function otherLocale(locale = "default") {
  return localeKey(locale) === "en" ? "default" : "en";
}

/**
 * Add the `x-default` hreflang to a `{ja?, en?}` map of absolute URLs.
 * Japan is the primary market, so it points to the Japanese URL, or to the
 * English one when the page exists only in English.
 */
export function withXDefault(languages = {}) {
  const fallback = languages.ja ?? languages.en;
  return fallback === undefined ? { ...languages } : { ...languages, "x-default": fallback };
}

/**
 * The full `metadata` of a page that exists in both locales: title, description,
 * a self-referencing canonical, the `ja` / `en` / `x-default` hreflang trio and
 * a complete `openGraph` (Next merges metadata shallowly, so it is never partial).
 */
export function pageMetadata(pageKey, locale = "default") {
  const key = localeKey(locale);
  const meta = PAGE_META[key][pageKey];
  if (!meta) {
    throw new Error(
      `No SEO copy for page "${pageKey}" (expected one of ${Object.keys(PAGE_META[key]).join(", ")})`
    );
  }

  const canonical = absoluteUrl(routeFor(pageKey, key));
  const languages = withXDefault({
    [LOCALE_LANG.default]: absoluteUrl(routeFor(pageKey, "default")),
    [LOCALE_LANG.en]: absoluteUrl(routeFor(pageKey, "en")),
  });

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[key],
      alternateLocale: OG_LOCALE[otherLocale(key)],
      title: meta.title,
      description: meta.description,
      url: canonical,
      images: [{ url: absoluteAsset(DEFAULT_OG_IMAGE), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * Absolute hreflang map of a blog post: `{ja?, en?, "x-default"}`, holding only
 * the locales that publish this slug. `root` lets tests point it at fixtures.
 */
export function postLanguages(slug, root = BLOG_ROOT) {
  return withXDefault(
    Object.fromEntries(
      Object.entries(alternatePaths(slug, root)).map(([lang, href]) => [lang, absoluteUrl(href)])
    )
  );
}

/**
 * The full `metadata` of a blog post page. A slug the locale does not publish
 * (only the reserved empty-locale slug reaches this) is kept out of the index.
 */
export function postMetadata(locale = "default", slug = "", root = BLOG_ROOT) {
  const key = localeKey(locale);
  const post = getPost(key, slug, root);
  if (!post) {
    return { title: `Not found | ${SITE_NAME}`, robots: { index: false, follow: false } };
  }

  const canonical = absoluteUrl(blogPostHref(key, slug));
  const languages = postLanguages(slug, root);
  const translated = languages[LOCALE_LANG[otherLocale(key)]] !== undefined;

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.description,
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: OG_LOCALE[key],
      ...(translated ? { alternateLocale: OG_LOCALE[otherLocale(key)] } : {}),
      title: post.title,
      description: post.description,
      url: canonical,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: absoluteAsset(post.image ?? DEFAULT_OG_IMAGE) }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Fallback `metadata` of a locale's root layout, for any page that sets none. */
export function layoutMetadata(locale = "default") {
  const { title, description } = PAGE_META[localeKey(locale)].home;
  return { metadataBase: new URL(SITE_URL), title, description };
}

/** `metadata` of the 404 page, which must never be indexed. */
export function notFoundMetadata() {
  return {
    metadataBase: new URL(SITE_URL),
    title: `404 | ${SITE_NAME}`,
    robots: { index: false },
  };
}

/**
 * The one `@id` of the company in structured data. The homepages define the node;
 * the WebSite nodes and every Article's author and publisher point to it.
 */
export const ORGANIZATION_ID = absoluteUrl(`${routeFor("home", "default")}#organization`);

/** The company logo, in the Organization node and every Article's publisher. */
export const LOGO_PATH = "/assets/img/logo.svg";

/** Other names of the company: the Organization's `alternateName`. */
const ALTERNATE_NAMES = ["Wa+Craft", "Wa+Craft Co., Ltd."];

/**
 * The company, identical on both homepages so crawlers see one entity with one set
 * of facts. The facts come from the company table (`content/<locale>/company-info.js`),
 * which holds them as JSX and so cannot be imported here.
 */
function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: [...ALTERNATE_NAMES],
    legalName: "Wa+Craft 有限会社",
    url: absoluteUrl(routeFor("home", "default")),
    logo: absoluteAsset(LOGO_PATH),
    foundingDate: "2026-03-03",
    telephone: ["+81-70-9103-1967", "+84-91-723-1967"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "15 Ngo Thi Si Street",
      addressLocality: "Ngu Hanh Son Ward, Da Nang City",
      addressCountry: "VN",
    },
  };
}

/**
 * `Organization` + `WebSite` structured data for a locale's homepage. The WebSite
 * node is per locale: its own `@id`, its own root URL and its own language.
 */
export function siteJsonLd(locale = "default") {
  const key = localeKey(locale);
  const home = absoluteUrl(routeFor("home", key));

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebSite",
        "@id": absoluteUrl(`${routeFor("home", key)}#website`),
        name: SITE_NAME,
        url: home,
        inLanguage: LOCALE_LANG[key],
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/** Names that mean the company itself, compared case-insensitively. */
const COMPANY_NAMES = new Set([SITE_NAME, ...ALTERNATE_NAMES].map((name) => name.toLowerCase()));

/**
 * The Article author. A blank or absent `author` means the company, as does any of
 * its names in any case; the company points to the homepages' Organization node.
 */
function articleAuthor(author) {
  const name = typeof author === "string" ? author.trim() : "";
  if (name === "" || COMPANY_NAMES.has(name.toLowerCase())) {
    return { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME };
  }
  return { "@type": "Organization", name };
}

/** `Article` structured data for one blog post, as its post page renders it. */
export function articleJsonLd(post, locale = "default") {
  const url = absoluteUrl(blogPostHref(locale, post.slug));

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: LOCALE_LANG[locale] ?? "en",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: articleAuthor(post.author),
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: absoluteAsset(LOGO_PATH) },
    },
    ...(post.image ? { image: [absoluteAsset(post.image)] } : {}),
  };
}

/** Labels of the first two breadcrumb steps, per locale. */
const BREADCRUMB_LABELS = {
  default: { home: "TOP", blog: "ブログ" },
  en: { home: "Home", blog: "Blog" },
};

/** The breadcrumb trail of a blog post: home › blog › the post itself. */
export function postBreadcrumbs(post, locale = "default") {
  const key = localeKey(locale);
  const labels = BREADCRUMB_LABELS[key];
  return [
    { label: labels.home, href: pageHref("home", key) },
    { label: labels.blog, href: pageHref("blog", key) },
    { label: post.title, href: blogPostHref(key, post.slug) },
  ];
}

/** `BreadcrumbList` structured data for a `{label, href}` trail, as the page shows it. */
export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}
