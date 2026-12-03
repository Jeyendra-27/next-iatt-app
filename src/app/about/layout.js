import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/about",
  title: "About",
  description:
    "Meet IAT Solutions, a Chennai-based software team building custom web, mobile, and AI applications for companies ready to move beyond off-the-shelf tools.",
};

export const metadata = buildMetadata(PAGE);

export default function AboutLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
