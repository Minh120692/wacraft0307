import SitePage from "../../../components/site-page";
import SiteJsonLd from "../../../components/site-json-ld";
import { Challenges, Company, Consulting, ContactCta, Crm, Hero, Philosophy, Process, Recruitment, SalesPromotion, Statement, Works } from "../../../components/corporate-sections";
import sections from "../../../content/en/index.js";
import { featuredPosts } from "../../../lib/blog";
import { pageMetadata } from "../../../lib/seo";

const LOCALE = "en";

export const metadata = pageMetadata("home", LOCALE);

export default function HomeEnPage() {
  const Footer = sections.footer;
  const BlogHighlights = sections["blog-highlights"];

  return (
    <SitePage locale={LOCALE} activePage="home" footer={<Footer />} scriptSuffix="-en">
      <SiteJsonLd locale={LOCALE} />
      <Hero locale={LOCALE} />
      <Statement locale={LOCALE} />
      <Challenges locale={LOCALE} />
      <Recruitment locale={LOCALE} />
      <Consulting locale={LOCALE} />
      <SalesPromotion locale={LOCALE} />
      <Crm locale={LOCALE} />
      <Works locale={LOCALE} />
      <Philosophy locale={LOCALE} />
      <Company locale={LOCALE} />
      <Process locale={LOCALE} />
      <BlogHighlights posts={featuredPosts(LOCALE)} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
