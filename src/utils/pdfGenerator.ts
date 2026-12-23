import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// The PDF is laid out at this fixed size (A4 ratio), whatever the screen width.
const PAGE_WIDTH = 700;
const PAGE_HEIGHT = 990;
const SCALE = 3; // Crisp text and images without blowing up file size

// Space kept clear at the top of every page after the first
const PAGE_TOP_SPACE = 48;

const PREVIEW_FONT = '"Noto Sans Devanagari"';

/** Pushes rows that would cross a page edge to the next page; returns the page count. */
const paginate = (container: HTMLElement) => {
  const origin = container.getBoundingClientRect().top;
  const blocks = Array.from(
    container.querySelectorAll<HTMLElement>(
      ".preview-section-title, .preview-data-row"
    )
  );
  if (blocks.length === 0) return 1;

  // Room for the frame that closes the last page; it differs per template.
  // Columns can end at different heights, so use the lowest row.
  const lowest = Math.max(
    ...blocks.map((block) => block.getBoundingClientRect().bottom)
  );
  const bottomSpace = container.getBoundingClientRect().bottom - lowest;
  let contentBottom = 0;

  blocks.forEach((block, index) => {
    // Keep a section title together with its first row
    const isTitle = block.classList.contains("preview-section-title");
    const last = isTitle ? blocks[index + 1] ?? block : block;
    const top = block.getBoundingClientRect().top - origin;
    const bottom = last.getBoundingClientRect().bottom - origin;

    const pageEnd = (Math.floor(top / PAGE_HEIGHT) + 1) * PAGE_HEIGHT;
    const fitsOnOnePage =
      bottom - top <= PAGE_HEIGHT - PAGE_TOP_SPACE - bottomSpace;

    if (bottom > pageEnd - bottomSpace && fitsOnOnePage) {
      const spacer = document.createElement("div");
      spacer.style.height = `${pageEnd + PAGE_TOP_SPACE - top}px`;
      // Move the section's own frame along with its title
      (isTitle ? block.parentElement ?? block : block).before(spacer);
    }
    contentBottom = Math.max(
      contentBottom,
      block.getBoundingClientRect().bottom - origin
    );
  });

  return Math.max(
    1,
    Math.ceil((contentBottom + bottomSpace - 1) / PAGE_HEIGHT)
  );
};

export const generatePdf = async (elementId: string, fileName: string) => {
  const element = document.getElementById(elementId);
  const preview = element?.firstElementChild;
  if (!preview) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  // Lay out an off-screen copy, so the on-screen preview is left untouched
  const page = preview.cloneNode(true) as HTMLElement;
  page.querySelectorAll("[data-pdf-hidden]").forEach((node) => node.remove());
  page.style.width = `${PAGE_WIDTH}px`;
  page.style.aspectRatio = "auto";

  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = "position:absolute;top:0;left:-10000px;";
  host.append(page);
  document.body.append(host);

  try {
    // Row heights are only right once the font has loaded
    await document.fonts.load(`11px ${PREVIEW_FONT}`, "मराठी");
    await document.fonts.ready;

    const pageCount = paginate(page);
    page.style.height = `${pageCount * PAGE_HEIGHT}px`;

    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    // One capture per page: a single tall canvas can exceed iOS size limits
    for (let index = 0; index < pageCount; index++) {
      const canvas = await html2canvas(page, {
        scale: SCALE,
        useCORS: true, // Handle cross-origin images
        logging: false,
        backgroundColor: "#ffffff",
        y: index * PAGE_HEIGHT,
        width: PAGE_WIDTH,
        height: PAGE_HEIGHT,
      });
      if (index > 0) pdf.addPage();
      const image = canvas.toDataURL("image/png");
      // FAST = lossless compression; without it each page is about 19 MB
      pdf.addImage(image, "PNG", 0, 0, 210, 297, undefined, "FAST");
    }

    pdf.save(`${fileName}.pdf`);
  } catch (error) {
    console.error("Error generating PDF:", error);
    alert("PDF generation failed. Please try again.");
  } finally {
    host.remove();
  }
};
