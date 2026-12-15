import SitePage from "../../../../components/site-page";
import { ContactCta, Crm, PageIntro, SalesPromotion } from "../../../../components/corporate-sections";
import sections from "../../../../content/en/index.js";
import { pageMetadata } from "../../../../lib/seo";

const LOCALE = "en";

export const metadata = pageMetadata("sales-crm", LOCALE);

export default function SalesCrmEnPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="sales-crm" intro={<PageIntro locale={LOCALE} page="sales-crm" />} footer={<Footer />} scriptSuffix="-en-sales-crm">
      <SalesPromotion locale={LOCALE} />
      <Crm locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
