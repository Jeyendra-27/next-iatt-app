import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/services/software-testing-qa",
  title: { absolute: "Software Testing & QA Services in Chennai | IAT Solutions" },
  description:
    "Software testing and QA services in Chennai: manual testing, test automation with Selenium, Cypress and Playwright, and QA processes for reliable releases.",
};

export const metadata = buildMetadata(PAGE);

export default function QaLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
