import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/services/ai-ml-solutions",
  title: { absolute: "AI & Machine Learning Development in Chennai | IAT Solutions" },
  description:
    "AI and machine learning development in Chennai: document automation, computer vision, NLP and predictive models built with Python, PyTorch and TensorFlow.",
};

export const metadata = buildMetadata(PAGE);

export default function AiMlLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
