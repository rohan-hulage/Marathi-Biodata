import floralGreen from "../assets/templates/floral-green.svg";
import floralPink from "../assets/templates/floral-pink.svg";
import paithaniBorder from "../assets/templates/paithani-border.svg";

export type TemplateId =
  | "classic"
  | "floral-green"
  | "floral-pink"
  | "paithani"
  | "modern"
  | "simple";

export type Template = {
  /** Also the CSS class suffix: `.template-<id>` in BiodataPreview.css */
  id: TemplateId;
  name: string;
  description: string;
  /** Image repeated in all four corners */
  corner?: string;
  /** Full-width image at the top, mirrored at the bottom */
  band?: string;
};

export const templates: Template[] = [
  {
    id: "classic",
    name: "पारंपरिक",
    description: "मरून व सोनेरी चौकट",
  },
  {
    id: "paithani",
    name: "पैठणी",
    description: "पैठणीसारखी जरीची किनार",
    band: paithaniBorder,
  },
  {
    id: "floral-green",
    name: "हिरवी फुलांची",
    description: "हिरवी पाने व सोनेरी फुले",
    corner: floralGreen,
  },
  {
    id: "floral-pink",
    name: "गुलाबी फुलांची",
    description: "नाजूक गुलाबी फुले",
    corner: floralPink,
  },
  {
    id: "modern",
    name: "आधुनिक",
    description: "निळे शीर्षक व स्वच्छ मांडणी",
  },
  {
    id: "simple",
    name: "साधी",
    description: "काळी-पांढरी, प्रिंटसाठी सोयीची",
  },
];

export const findTemplate = (id: string | null) =>
  templates.find((template) => template.id === id);
