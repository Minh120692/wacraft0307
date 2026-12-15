import SitePage from "../../../../components/site-page";
import { ContactCta, PageIntro, Works } from "../../../../components/corporate-sections";
import sections from "../../../../content/en/index.js";
import { pageMetadata } from "../../../../lib/seo";

const LOCALE = "en";

export const metadata = pageMetadata("works", LOCALE);

export default function WorksEnPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="works" intro={<PageIntro locale={LOCALE} page="works" />} footer={<Footer />} scriptSuffix="-en-works">
      <Works locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
