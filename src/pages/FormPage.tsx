import { BiodataForm } from "../components/BiodataForm";
import { BiodataPreview } from "../components/BiodataPreview";
import { Link } from "../components/Link";
import { PhotoUploader } from "../components/PhotoUploader";
import { ScaledPage } from "../components/ScaledPage";
import { TemplateOrnaments } from "../components/TemplateOrnaments";
import { sections } from "../data/sections";
import type { Template } from "../data/templates";
import type { Biodata } from "../types/biodata";
import { TEMPLATES_URL } from "../utils/navigation";
import { generatePdf } from "../utils/pdfGenerator";
import "./FormPage.css";

type Props = {
  data: Biodata;
  template: Template;
  onChange: (key: keyof Biodata, value: string) => void;
  onPhotoChange: (photo: string | null) => void;
};

export function FormPage({ data, template, onChange, onPhotoChange }: Props) {
  const downloadPdf = async () => {
    const fileName = (data.fullName || "marathi-biodata")
      .replace(/\s+/g, "-")
      .toLowerCase();
    await generatePdf("biodata-preview-target", fileName);
  };

  return (
    <main className={`form-page form-${template.id}`}>
      <div className="form-page-top">
        <Link href={TEMPLATES_URL} className="back-link">
          ← सर्व डिझाईन्स
        </Link>
        <h1>तुमची माहिती भरा</h1>
      </div>
      <div className="layout">
        <section className="panel form-panel">
          <div className="form-sheet">
            <TemplateOrnaments template={template} />
            <div className="form-sheet-header" aria-hidden="true">
              <div className="form-deity">
                {template.flank && (
                  <img className="form-flank" src={template.flank} alt="" />
                )}
                <img className="form-ganpati" src={template.ganpati} alt="" />
                {template.flank && (
                  <img className="form-flank" src={template.flank} alt="" />
                )}
              </div>
              <span>॥ श्री गणेशाय नमः ॥</span>
            </div>
            <div className="form-sheet-body">
              <PhotoUploader
                value={data.photoData ?? null}
                onChange={onPhotoChange}
              />
              <BiodataForm sections={sections} data={data} onChange={onChange} />
            </div>
          </div>
        </section>
        <section className="panel preview-panel">
          <div className="template-bar">
            <span>डिझाईन: {template.name}</span>
            <Link href={TEMPLATES_URL}>डिझाईन बदला</Link>
          </div>
          <ScaledPage id="biodata-preview-target">
            <BiodataPreview data={data} template={template} />
          </ScaledPage>
          <button className="primary" onClick={downloadPdf}>
            PDF डाउनलोड करा
          </button>
        </section>
      </div>
    </main>
  );
}
