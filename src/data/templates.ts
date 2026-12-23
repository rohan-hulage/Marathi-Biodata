import floralGreen from "../assets/templates/floral-green.svg";
import floralPink from "../assets/templates/floral-pink.svg";
import ganpati from "../assets/templates/ganpati.svg";
import ganpatiMono from "../assets/templates/ganpati-mono.svg";
import kalash from "../assets/templates/kalash.svg";
import mandala from "../assets/templates/mandala.svg";
import paithaniBorder from "../assets/templates/paithani-border.svg";
import peacock from "../assets/templates/peacock.svg";
import royal from "../assets/templates/royal.svg";
import toran from "../assets/templates/toran.svg";
import warliBorder from "../assets/templates/warli-border.svg";

export type TemplateId =
  | "classic"
  | "floral-green"
  | "floral-pink"
  | "paithani"
  | "modern"
  | "simple"
  | "toran"
  | "warli"
  | "mandala"
  | "peacock"
  | "royal"
  | "patrika";

export type Template = {
  /** Also the CSS class suffix: `.template-<id>` in BiodataPreview.css */
  id: TemplateId;
  name: string;
  description: string;
  /** How the details are arranged; see BiodataPreview.tsx */
  layout:
    | "list"
    | "centered"
    | "paired"
    | "stacked"
    | "sidebar"
    | "table"
    | "gutter"
    | "cards"
    | "aside"
    | "tiles"
    | "arch"
    | "axis";
  /** Ganapati image at the top */
  ganpati: string;
  /** Image for the corners; a template can hide some of them in CSS */
  corner?: string;
  /** Full-width image at the top, mirrored at the bottom */
  band?: string;
  /** Full-width image at the top only */
  top?: string;
  /** Image on both sides of Ganapati */
  flank?: string;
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
  {
    id: "patrika",
    name: "लग्नपत्रिका",
    description: "मंगल कलश, लग्नपत्रिकेसारखी मांडणी",
    layout: "axis",
    ganpati,
    flank: kalash,
  },
  {
    id: "toran",
    name: "तोरण",
    description: "झेंडूचे तोरण, डावीकडे शीर्षके",
    layout: "gutter",
    ganpati,
    top: toran,
  },
  {
    id: "royal",
    name: "राजेशाही",
    description: "गडद निळा व सोनेरी, मध्यभागी कमानीत फोटो",
    layout: "arch",
    ganpati,
    corner: royal,
  },
  {
    id: "peacock",
    name: "मोरपंख",
    description: "मोरपिसे, छोट्या चौकटींत माहिती",
    layout: "tiles",
    ganpati,
    corner: peacock,
  },
  {
    id: "warli",
    name: "वारली",
    description: "वारली चित्रे, प्रत्येक विभागाची वेगळी चौकट",
    layout: "cards",
    ganpati,
    band: warliBorder,
  },
  {
    id: "mandala",
    name: "मंडल",
    description: "मंडल नक्षी, उजवीकडे फोटोची पट्टी",
    layout: "aside",
    ganpati,
    corner: mandala,
  },
];

export const findTemplate = (id: string | null) =>
  templates.find((template) => template.id === id);
