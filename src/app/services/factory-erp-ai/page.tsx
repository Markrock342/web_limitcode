import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { FactoryErpAiPageView } from "@/components/services/FactoryErpAiPageView";
import { factoryErpAiCopy, FACTORY_ERP_AI_PATH, FACTORY_ERP_AI_POSTER, FACTORY_ERP_AI_VIDEO } from "@/lib/factory-erp-ai";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

const copy = factoryErpAiCopy.th;

export const metadata = pageMetadata({
  title: copy.title,
  description: copy.metaDescription,
  path: FACTORY_ERP_AI_PATH,
  keywords: ["ERP โรงงาน", "รับทำ ERP โรงงาน", "ERP AI", "AI สรุปรายงาน", "เชื่อม Claude GPT Gemini", "ระบบสต็อกโรงงาน", "ระบบติดตามงานผลิต"],
});

export default function FactoryErpAiPage() {
  const url = `${SITE_URL}${FACTORY_ERP_AI_PATH}`;
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Service", "@id": `${url}#service`, name: copy.title, description: copy.metaDescription, url, serviceType: "Custom factory ERP with AI integration", provider: { "@id": `${SITE_URL}/#organization` }, areaServed: { "@type": "Country", name: "Thailand" } },
        { "@context": "https://schema.org", "@type": "VideoObject", name: copy.videoLabel, description: copy.videoCaption, thumbnailUrl: `${SITE_URL}${FACTORY_ERP_AI_POSTER}`, contentUrl: `${SITE_URL}${FACTORY_ERP_AI_VIDEO}`, uploadDate: "2026-11-28", duration: "PT30S" },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL }, { "@type": "ListItem", position: 2, name: copy.tag, item: url }] },
      ]} />
      <Navbar />
      <FactoryErpAiPageView />
      <Footer />
    </>
  );
}
