import { templates } from "../data/templates";
import type { TemplateId } from "../data/templates";
import { initialBiodata } from "../types/biodata";
import type { Biodata } from "../types/biodata";
import { formUrl } from "../utils/navigation";
import { BiodataPreview } from "./BiodataPreview";
import { Link } from "./Link";
import { ScaledPage } from "./ScaledPage";

type Props = {
  selected: TemplateId | undefined;
};

const sampleData: Biodata = {
  ...initialBiodata,
  fullName: "संदीप रमेश कुलकर्णी",
  dob: "1996-04-12",
  birthTime: "सकाळी १०:३०",
  birthPlace: "पुणे",
  height: "5'8\"",
  complexion: "गोरा",
  bloodGroup: "B+",
  kuldaivat: "खंडोबा",
  rashi: "मेष",
  nakshatra: "कृत्तिका",
  gotra: "कश्यप",
  nadi: "मध्य",
  gan: "देव",
  education: "बी.ई. कॉम्प्युटर",
  occupation: "सॉफ्टवेअर इंजिनिअर",
  annualIncome: "१२ लाख",
  fatherName: "रमेश कुलकर्णी",
  motherName: "सुनीता कुलकर्णी",
  siblings: "एक बहीण",
  address: "कोथरूड, पुणे",
};

export function TemplateGrid({ selected }: Props) {
  return (
    <div className="template-grid">
      {templates.map((template) => (
        <Link
          key={template.id}
          href={formUrl(template.id)}
          className={`template-card ${
            template.id === selected ? "selected" : ""
          }`}
          aria-label={`${template.name}: ${template.description}`}
        >
          <ScaledPage>
            <BiodataPreview data={sampleData} template={template} />
          </ScaledPage>
          <span className="template-name">{template.name}</span>
          <span className="template-description">{template.description}</span>
          <span className="template-action">हे डिझाईन वापरा →</span>
        </Link>
      ))}
    </div>
  );
}
