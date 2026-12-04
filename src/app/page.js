import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { PageJsonLd } from "@/components/seo/JsonLd";
import HomePage from "./home-page";
import HomeHero from "@/components/HomeHero";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/",
  title: { absolute: SITE.defaultTitle },
  description: SITE.defaultDescription,
};

export const metadata = buildMetadata(PAGE);

export default function Page() {
  return (
    <>
      <PageJsonLd {...PAGE} />
      <HomePage hero={<HomeHero />} footer={<Footer />} />
    </>
  );
}
