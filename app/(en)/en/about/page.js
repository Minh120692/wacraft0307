import SitePage from "../../../../components/site-page";
import { Company, ContactCta, PageIntro, Philosophy, Process, Statement } from "../../../../components/corporate-sections";
import sections from "../../../../content/en/index.js";
import { pageMetadata } from "../../../../lib/seo";

const LOCALE = "en";

export const metadata = pageMetadata("about", LOCALE);

export default function AboutEnPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="about" intro={<PageIntro locale={LOCALE} page="about" />} footer={<Footer />} scriptSuffix="-en-about">
      <Statement locale={LOCALE} />
      <Philosophy locale={LOCALE} />
      <Company locale={LOCALE} />
      <Process locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
