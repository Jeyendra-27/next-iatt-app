import { getImageProps } from "next/image";

// Natural sizes of the screenshots used inside slide HTML (public/images/).
const DIMS = {
  "/images/crm.png": [1919, 1075],
  "/images/hrms.png": [1362, 647],
  "/images/lms.png": [1347, 630],
  "/images/pos.jpeg": [576, 1280],
  "/images/bulk email.png": [1881, 911],
  "/images/st.png": [1342, 623],
  "/images/smakly.png": [435, 937],
  "/images/ims.png": [1912, 912],
};

// Shown sizes: laptop screenshots ~450px wide at 1024px and up to ~650px on
// wide screens, phone screenshots ~225px; on phones the device mock-ups are
// hidden (and lazy images there never load).
const SIZES = {
  "lap-img": "(max-width: 760px) 90vw, (max-width: 1100px) 460px, 660px",
  "ph-img": "(max-width: 760px) 50vw, 240px",
};

const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/**
 * Rewrites the slide screenshots in a slide's HTML to the same optimised,
 * responsive images next/image produces (AVIF/WebP, resized). The original
 * files and their URLs are unchanged. Slides after the first load lazily.
 */
export function optimiseSlideImages(html, { eager = false } = {}) {
  return html.replace(
    /<img class="(lap-img|ph-img)" src="([^"]+)" alt="([^"]*)">/g,
    (tag, cls, src, alt) => {
      const dims = DIMS[src];
      if (!dims) return tag;
      const { props } = getImageProps({
        src,
        alt,
        width: dims[0],
        height: dims[1],
        sizes: SIZES[cls],
        loading: eager ? "eager" : "lazy",
      });
      return (
        `<img class="${cls}" src="${esc(props.src)}" srcset="${esc(props.srcSet)}" sizes="${esc(props.sizes)}"` +
        ` width="${props.width}" height="${props.height}" alt="${esc(alt)}" loading="${props.loading}" decoding="async">`
      );
    }
  );
}
