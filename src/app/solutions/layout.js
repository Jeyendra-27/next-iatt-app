import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/solutions",
  title: { absolute: "Custom Software Projects: CRM, HRMS & POS | IAT Solutions" },
  description:
    "Custom software IAT Solutions has built: CRM, HRMS, POS, inventory, bulk email, safety tracking and tutor management systems for logistics, retail and more.",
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
