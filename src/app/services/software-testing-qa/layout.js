import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/services/software-testing-qa",
  title: { absolute: "Software Testing & QA Services in Chennai | IAT Solutions" },
  description:
    "Software testing and QA services in Chennai. IAT Solutions delivers manual testing, test automation (Selenium, Cypress, Playwright), and QA processes for reliable releases.",
};

export const metadata = buildMetadata(PAGE);

export default function QaLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
