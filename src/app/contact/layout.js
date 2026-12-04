import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/contact",
  title: { absolute: "Contact IAT Solutions | Software Company in Guindy, Chennai" },
  description:
    "Talk to IAT Solutions about custom software, mobile apps, CRM/ERP or AI. Visit our Guindy, Chennai office (Mon–Sat, 9:30–18:30) or work with us remotely.",
};

export const metadata = buildMetadata(PAGE);

export default function ContactLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
