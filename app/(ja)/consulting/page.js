import SitePage from "../../../components/site-page";
import { Consulting, ContactCta, PageIntro, Process } from "../../../components/corporate-sections";
import sections from "../../../content/default/index.js";
import { pageMetadata } from "../../../lib/seo";

const LOCALE = "default";

export const metadata = pageMetadata("consulting", LOCALE);

export default function ConsultingPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="consulting" intro={<PageIntro locale={LOCALE} page="consulting" />} footer={<Footer />} scriptSuffix="-consulting">
      <Consulting locale={LOCALE} />
      <Process locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
