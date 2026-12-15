import SitePage from "../../../components/site-page";
import { ContactCta, PageIntro, Works } from "../../../components/corporate-sections";
import sections from "../../../content/default/index.js";
import { pageMetadata } from "../../../lib/seo";

const LOCALE = "default";

export const metadata = pageMetadata("works", LOCALE);

export default function WorksPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="works" intro={<PageIntro locale={LOCALE} page="works" />} footer={<Footer />} scriptSuffix="-works">
      <Works locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
