import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/privacy",
  title: "Privacy Policy",
  description:
    "How IAT Solutions collects, uses, shares, and protects your personal information — covering the data we collect, cookies, your rights, and data security.",
  // shorter description for social previews (unchanged from before)
  ogDescription:
    "How IAT Solutions collects, uses, shares, and protects your personal information.",
};

export const metadata = buildMetadata(PAGE);

export default function PrivacyLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
