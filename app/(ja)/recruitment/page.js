import SitePage from "../../../components/site-page";
import { ContactCta, PageIntro, Process, Recruitment } from "../../../components/corporate-sections";
import sections from "../../../content/default/index.js";
import { pageMetadata } from "../../../lib/seo";

const LOCALE = "default";

export const metadata = pageMetadata("recruitment", LOCALE);

export default function RecruitmentPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="recruitment" intro={<PageIntro locale={LOCALE} page="recruitment" />} footer={<Footer />} scriptSuffix="-recruitment">
      <Recruitment locale={LOCALE} />
      <Process locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
