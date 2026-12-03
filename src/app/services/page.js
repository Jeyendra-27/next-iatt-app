import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import ServicesPage from "./services-page";

// Metadata lives here, not in a services/layout.js, because a layout would also
// wrap the six /services/* pages.
const PAGE = {
  path: "/services",
  title: { absolute: "Software Development Services in Chennai | IAT Solutions" },
  description:
    "Custom software development services: CRM, HRMS and ERP, web and mobile apps, AI/ML, CMS websites and software testing, for businesses in India and worldwide.",
};

export const metadata = buildMetadata(PAGE);

export default function Page() {
  return (
    <>
      <PageJsonLd {...PAGE} />
      <ServicesPage />
    </>
  );
}
