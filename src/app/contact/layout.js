import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/contact",
  title: "Contact",
  description:
    "Get in touch with IAT Solutions to discuss your custom software, mobile app, or AI project. Based in Chennai, working with clients everywhere.",
};

export const metadata = buildMetadata(PAGE);

export default function ContactLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
