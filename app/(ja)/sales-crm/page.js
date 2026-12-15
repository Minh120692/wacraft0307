import SitePage from "../../../components/site-page";
import { ContactCta, Crm, PageIntro, SalesPromotion } from "../../../components/corporate-sections";
import sections from "../../../content/default/index.js";
import { pageMetadata } from "../../../lib/seo";

const LOCALE = "default";

export const metadata = pageMetadata("sales-crm", LOCALE);

export default function SalesCrmPage() {
  const Footer = sections.footer;

  return (
    <SitePage locale={LOCALE} activePage="sales-crm" intro={<PageIntro locale={LOCALE} page="sales-crm" />} footer={<Footer />} scriptSuffix="-sales-crm">
      <SalesPromotion locale={LOCALE} />
      <Crm locale={LOCALE} />
      <ContactCta locale={LOCALE} />
    </SitePage>
  );
}
