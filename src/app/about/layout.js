import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/about",
  title: { absolute: "About IAT Solutions | Software Development Company in Chennai" },
  description:
    "Meet IAT Solutions, a software company in Guindy, Chennai, building custom web, mobile, CRM/ERP and AI software for businesses in India and worldwide.",
};

export const metadata = buildMetadata(PAGE);

export default function AboutLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
