import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/solutions",
  title: "Custom Solutions",
  description:
    "Explore IAT Solutions' custom works: CRM, HRMS, POS apps, inventory and safety systems, and more custom software built for logistics, healthcare, retail, and beyond.",
};

export const metadata = buildMetadata(PAGE);

export default function SolutionsLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
