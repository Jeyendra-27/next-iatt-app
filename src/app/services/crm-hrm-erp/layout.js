import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/services/crm-hrm-erp",
  title: { absolute: "Custom CRM, HRMS & ERP Development in Chennai | IAT Solutions" },
  description:
    "Custom CRM, HRMS, and ERP development in Chennai. IAT Solutions builds business systems around your workflows — sales pipelines, payroll, inventory, and finance in one platform.",
};

export const metadata = buildMetadata(PAGE);

export default function CrmHrmsErpLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
