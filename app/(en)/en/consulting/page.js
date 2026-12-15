import SitePage from "../../../../components/site-page";
import { Consulting, ContactCta, PageIntro, Process } from "../../../../components/corporate-sections";
import sections from "../../../../content/en/index.js";
import { pageMetadata } from "../../../../lib/seo";

const LOCALE = "en";

export const metadata = pageMetadata("consulting", LOCALE);

export default function ConsultingEnPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="consulting" intro={<PageIntro locale={LOCALE} page="consulting" />} footer={<Footer />} scriptSuffix="-en-consulting">
      <Consulting locale={LOCALE} />
      <Process locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
