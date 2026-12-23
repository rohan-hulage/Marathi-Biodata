import type { Biodata } from "../types/biodata";
import type { Template } from "../data/templates";
import { TemplateOrnaments } from "./TemplateOrnaments";
import "./BiodataPreview.css";

type Props = {
  data: Biodata;
  template: Template;
};

type Row = {
  label: string;
  value?: string;
  /** Often long, so it gets a full line in two-column layouts */
  wide?: boolean;
};

const formatDate = (dateString?: string) => {
  if (!dateString) return "";
  const [year, month, day] = dateString.split("-");
  return year && month && day ? `${day}/${month}/${year}` : dateString;
};

const getDetails = (data: Biodata) => {
  const personal: Row[] = [
    { label: "जन्म तारीख", value: formatDate(data.dob) },
    { label: "जन्माची वेळ", value: data.birthTime },
    { label: "जन्म ठिकाण", value: data.birthPlace },
    {
      label: "धर्म / जात",
      value: [data.religion, data.caste].filter(Boolean).join(" - "),
    },
    { label: "कुलदैवत", value: data.kuldaivat },
    { label: "उंची", value: data.height },
    { label: "रंग", value: data.complexion },
    { label: "रक्तगट", value: data.bloodGroup },
  ];

  const horoscope: Row[] = [
    { label: "राशी", value: data.rashi },
    { label: "नक्षत्र", value: data.nakshatra },
    { label: "देवक", value: data.devak },
    { label: "गोत्र", value: data.gotra },
    { label: "मंगळ", value: data.mangal },
    { label: "नाडी", value: data.nadi },
    { label: "गण", value: data.gan },
  ];

  const career: Row[] = [
    { label: "शिक्षण", value: data.education, wide: true },
    { label: "नोकरी / व्यवसाय", value: data.occupation, wide: true },
    { label: "शेती", value: data.sheti },
    { label: "वार्षिक उत्पन्न", value: data.annualIncome },
  ];

  const family: Row[] = [
    { label: "वडिलांचे नाव", value: data.fatherName },
    { label: "आईचे नाव", value: data.motherName },
    { label: "भावंडे", value: data.siblings },
    { label: "मामाचे नाव", value: data.maternalUncle },
    { label: "नातेवाईक", value: data.relatives, wide: true },
  ];

  const contact: Row[] = [
    { label: "पत्ता", value: data.address, wide: true },
    { label: "फोन", value: data.phone },
  ];

  return { personal, horoscope, career, family, contact };
};

type Columns = 1 | 2 | 3 | 4;

/** Groups rows into lines; a wide row always gets its own line. */
const toLines = (rows: Row[], columns: Columns) => {
  const lines: Row[][] = [];
  let open: Row[] = [];
  rows.forEach((row) => {
    if (row.wide) {
      lines.push([row]);
      open = [];
      return;
    }
    if (open.length === 0) lines.push(open);
    open.push(row);
    if (open.length === columns) open = [];
  });
  return lines;
};

type SectionProps = {
  title?: string;
  rows: Row[];
  columns?: Columns;
};

// The PDF moves whole .preview-section-title and .preview-data-row elements to
// the next page, so every layout must be built from them.
function Section({ title, rows, columns = 1 }: SectionProps) {
  const filled = rows.filter((row) => row.value?.trim());
  if (filled.length === 0) return null;

  return (
    <div className="preview-section">
      {title && (
        <div className="preview-section-title">
          <span>{title}</span>
        </div>
      )}
      <div className="preview-rows">
        {toLines(filled, columns).map((line) => (
          <div key={line[0].label} className="preview-data-row">
            {line.map((row) => (
              <div key={row.label} className="preview-cell">
                <div className="preview-label">{row.label}</div>
                <div className="preview-colon">:</div>
                <div className="preview-value">{row.value?.trim()}</div>
              </div>
            ))}
            {/* Empty cells keep the columns aligned on a part-filled line */}
            {!line[0].wide &&
              Array.from({ length: columns - line.length }, (_, index) => (
                <div key={index} className="preview-cell" />
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const TITLES = {
  personal: "वैयक्तिक माहिती",
  horoscope: "कुंडली माहिती",
  career: "शैक्षणिक व व्यावसायिक माहिती",
  family: "कौटुंबिक माहिती",
  contact: "संपर्क माहिती",
};

function Details({ data, template }: Props) {
  const { personal, horoscope, career, family, contact } = getDetails(data);
  const nameRow: Row = { label: "नाव", value: data.fullName };

  const photo = (
    <div
      className="preview-photo-panel"
      data-pdf-hidden={data.photoData ? undefined : true}
    >
      {data.photoData ? (
        <img src={data.photoData} alt="Photo" />
      ) : (
        <div className="preview-photo-placeholder">फोटो</div>
      )}
    </div>
  );
  const name = data.fullName.trim() && (
    <div className="preview-name">{data.fullName.trim()}</div>
  );

  switch (template.layout) {
    // Photo and name in the middle, details in two columns
    case "centered":
      return (
        <>
          {photo}
          {name}
          <Section title={TITLES.personal} rows={personal} columns={2} />
          <Section title={TITLES.horoscope} rows={horoscope} columns={2} />
          <Section title={TITLES.career} rows={career} columns={2} />
          <Section title={TITLES.family} rows={family} columns={2} />
          <Section title={TITLES.contact} rows={contact} columns={2} />
        </>
      );

    // Whole sections side by side
    case "paired":
      return (
        <>
          <div className="preview-top-row">
            {photo}
            <div className="preview-details-column">
              {name}
              <Section rows={personal} />
            </div>
          </div>
          <div className="preview-pair">
            <Section title={TITLES.horoscope} rows={horoscope} />
            <Section title={TITLES.career} rows={career} />
          </div>
          <div className="preview-pair">
            <Section title={TITLES.family} rows={family} />
            <Section title={TITLES.contact} rows={contact} />
          </div>
        </>
      );

    // Small label above each value, in two columns
    case "stacked":
      return (
        <>
          {name}
          <div className="preview-top-row">
            <div className="preview-details-column">
              <Section rows={personal} columns={2} />
            </div>
            {photo}
          </div>
          <Section title={TITLES.horoscope} rows={horoscope} columns={3} />
          <Section title={TITLES.career} rows={career} columns={2} />
          <Section title={TITLES.family} rows={family} columns={2} />
          <Section title={TITLES.contact} rows={contact} columns={2} />
        </>
      );

    // Coloured side strip with photo, contact and horoscope
    case "sidebar":
      return (
        <div className="preview-split">
          <div className="preview-sidebar">
            {photo}
            <Section title={TITLES.contact} rows={contact} />
            <Section title={TITLES.horoscope} rows={horoscope} />
          </div>
          <div className="preview-main">
            {name}
            <Section title={TITLES.personal} rows={personal} />
            <Section title={TITLES.career} rows={career} />
            <Section title={TITLES.family} rows={family} />
          </div>
        </div>
      );

    // Section titles in their own column on the left
    case "gutter":
      return (
        <>
          <div className="preview-top-row">
            {photo}
            <div className="preview-details-column">
              {name}
              <Section rows={personal} />
            </div>
          </div>
          <Section title={TITLES.horoscope} rows={horoscope} columns={2} />
          <Section title={TITLES.career} rows={career} columns={2} />
          <Section title={TITLES.family} rows={family} columns={2} />
          <Section title={TITLES.contact} rows={contact} columns={2} />
        </>
      );

    // A framed box for every section
    case "cards":
      return (
        <>
          {name}
          <div className="preview-top-row">
            <div className="preview-details-column">
              <Section title={TITLES.personal} rows={personal} columns={2} />
            </div>
            {photo}
          </div>
          <div className="preview-pair">
            <div className="preview-column">
              <Section title={TITLES.horoscope} rows={horoscope} />
              <Section title={TITLES.contact} rows={contact} />
            </div>
            <div className="preview-column">
              <Section title={TITLES.career} rows={career} />
              <Section title={TITLES.family} rows={family} />
            </div>
          </div>
        </>
      );

    // Light strip on the right with photo, horoscope and contact
    case "aside":
      return (
        <div className="preview-split">
          <div className="preview-main">
            {name}
            <Section title={TITLES.personal} rows={personal} />
            <Section title={TITLES.career} rows={career} />
            <Section title={TITLES.family} rows={family} />
          </div>
          <div className="preview-sidebar">
            {photo}
            <Section title={TITLES.horoscope} rows={horoscope} />
            <Section title={TITLES.contact} rows={contact} />
          </div>
        </div>
      );

    // Every detail in its own small tile
    case "tiles":
      return (
        <>
          {name}
          <div className="preview-top-row">
            {photo}
            <div className="preview-details-column">
              <Section rows={personal} columns={2} />
            </div>
          </div>
          <Section title={TITLES.horoscope} rows={horoscope} columns={4} />
          <Section title={TITLES.career} rows={career} columns={2} />
          <Section title={TITLES.family} rows={family} columns={2} />
          <Section title={TITLES.contact} rows={contact} columns={2} />
        </>
      );

    // Arched photo in the middle, personal details on both sides
    case "arch": {
      const filled = personal.filter((row) => row.value?.trim());
      const half = Math.ceil(filled.length / 2);
      return (
        <>
          {name}
          <div className="preview-top-row">
            <div className="preview-details-column">
              <Section rows={filled.slice(0, half)} />
            </div>
            {photo}
            <div className="preview-details-column">
              <Section rows={filled.slice(half)} />
            </div>
          </div>
          <Section title={TITLES.horoscope} rows={horoscope} columns={2} />
          <Section title={TITLES.career} rows={career} columns={2} />
          <Section title={TITLES.family} rows={family} columns={2} />
          <Section title={TITLES.contact} rows={contact} columns={2} />
        </>
      );
    }

    // Labels and values meet at a centre line, like a wedding card
    case "axis":
      return (
        <>
          {name}
          <div className="preview-top-row">
            <div className="preview-details-column">
              <Section rows={personal} />
            </div>
            {photo}
          </div>
          <Section title={TITLES.horoscope} rows={horoscope} />
          <Section title={TITLES.career} rows={career} />
          <Section title={TITLES.family} rows={family} />
          <Section title={TITLES.contact} rows={contact} />
        </>
      );

    // "list" is label : value; "table" is the same order drawn as a table
    case "list":
    case "table":
      return (
        <>
          <div className="preview-subtitle">{TITLES.personal}</div>
          <div className="preview-top-row">
            <div className="preview-details-column">
              <Section rows={[nameRow, ...personal]} />
            </div>
            {photo}
          </div>
          <Section title={TITLES.horoscope} rows={horoscope} />
          <Section title={TITLES.career} rows={career} />
          <Section title={TITLES.family} rows={family} />
          <Section title={TITLES.contact} rows={contact} />
        </>
      );
  }
}

export function BiodataPreview({ data, template }: Props) {
  return (
    <div
      className={`preview-container template-${template.id} layout-${template.layout}`}
    >
      <div className="preview-outer-border">
        <TemplateOrnaments template={template} />
        <div className="preview-inner-border">
          <div className="preview-header">
            <div className="preview-deity">
              {template.flank && (
                <img className="preview-flank" src={template.flank} alt="" />
              )}
              <img className="preview-ganpati" src={template.ganpati} alt="" />
              {template.flank && (
                <img className="preview-flank" src={template.flank} alt="" />
              )}
            </div>
            <div className="preview-mantra">॥ श्री गणेशाय नमः ॥</div>
          </div>
          <Details data={data} template={template} />
        </div>
      </div>
    </div>
  );
}
