import SitePage from "../../../components/site-page";
import { Company, ContactCta, PageIntro, Philosophy, Process, Statement } from "../../../components/corporate-sections";
import sections from "../../../content/default/index.js";
import { pageMetadata } from "../../../lib/seo";

const LOCALE = "default";

export const metadata = pageMetadata("about", LOCALE);

export default function AboutPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="about" intro={<PageIntro locale={LOCALE} page="about" />} footer={<Footer />} scriptSuffix="-about">
      <Statement locale={LOCALE} />
      <Philosophy locale={LOCALE} />
      <Company locale={LOCALE} />
      <Process locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
