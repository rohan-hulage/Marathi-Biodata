import floralGreen from "../assets/templates/floral-green.svg";
import floralPink from "../assets/templates/floral-pink.svg";
import ganpati from "../assets/templates/ganpati.svg";
import ganpatiMono from "../assets/templates/ganpati-mono.svg";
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
  /** How the details are arranged; see BiodataPreview.tsx */
  layout: "list" | "centered" | "paired" | "stacked" | "sidebar" | "table";
  /** Ganapati image at the top */
  ganpati: string;
  /** Image repeated in all four corners */
  corner?: string;
  /** Full-width image at the top, mirrored at the bottom */
  band?: string;
};

export const templates: Template[] = [
  {
    id: "classic",
    name: "पारंपरिक",
    description: "मरून व सोनेरी चौकट, सरळ यादी",
    layout: "list",
    ganpati,
  },
  {
    id: "paithani",
    name: "पैठणी",
    description: "जरीची किनार, मध्यभागी फोटो व नाव",
    layout: "centered",
    ganpati,
    band: paithaniBorder,
  },
  {
    id: "floral-green",
    name: "हिरवी फुलांची",
    description: "सोनेरी फुले, शेजारी-शेजारी विभाग",
    layout: "paired",
    ganpati,
    corner: floralGreen,
  },
  {
    id: "floral-pink",
    name: "गुलाबी फुलांची",
    description: "गुलाबी फुले, दोन स्तंभांत माहिती",
    layout: "stacked",
    ganpati,
    corner: floralPink,
  },
  {
    id: "modern",
    name: "आधुनिक",
    description: "निळी बाजूपट्टी व ठळक नाव",
    layout: "sidebar",
    ganpati,
  },
  {
    id: "simple",
    name: "साधी",
    description: "काळा-पांढरा तक्ता, प्रिंटसाठी सोयीचा",
    layout: "table",
    ganpati: ganpatiMono,
  },
];

export const findTemplate = (id: string | null) =>
  templates.find((template) => template.id === id);
