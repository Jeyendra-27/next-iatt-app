import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/services/cms-website-development",
  title: { absolute: "Website & CMS Development Company in Chennai | IAT Solutions" },
  description:
    "Website and CMS development in Chennai: fast, SEO-ready business websites and content-managed platforms your team can update without writing code.",
};

export const metadata = buildMetadata(PAGE);

export default function CmsWebLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
