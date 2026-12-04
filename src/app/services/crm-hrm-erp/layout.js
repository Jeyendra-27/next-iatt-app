import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/services/crm-hrm-erp",
  title: { absolute: "Custom CRM, HRMS & ERP Development in Chennai | IAT Solutions" },
  description:
    "Custom CRM, HRMS and ERP software built around your workflows: sales pipelines, payroll, inventory and finance in one system. Chennai-based, working worldwide.",
};

export const metadata = buildMetadata(PAGE);

export default function CrmHrmsErpLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
