import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/terms",
  title: "Terms & Conditions",
  description:
    "The Terms & Conditions for using the IAT Solutions website and services: acceptable use, intellectual property, engagements, liability and governing law.",
  // shorter description for social previews (unchanged from before)
  ogDescription:
    "The Terms & Conditions governing the use of the IAT Solutions website and services.",
};

export const metadata = buildMetadata(PAGE);

export default function TermsLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
