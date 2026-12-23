import { Link } from "../components/Link";
import { TemplateGrid } from "../components/TemplateGrid";
import type { Template } from "../data/templates";
import { formUrl, TEMPLATES_URL } from "../utils/navigation";

type Props = {
  /** The design used last time, if any */
  lastTemplate: Template | undefined;
};

const steps = [
  {
    title: "डिझाईन निवडा",
    text: "तुमच्या आवडीचे डिझाईन निवडा. ते नंतरही बदलता येते.",
  },
  {
    title: "माहिती भरा",
    text: "इंग्रजीत टाईप करा आणि मराठी पर्याय निवडा. फोटोही जोडा.",
  },
  {
    title: "PDF डाउनलोड करा",
    text: "तयार बायोडाटा A4 PDF म्हणून डाउनलोड करा.",
  },
];

export function HomePage({ lastTemplate }: Props) {
  return (
    <main>
      <section className="hero">
        <h1>मराठी विवाह बायोडाटा</h1>
        <p className="subtitle">
          सोप्या पद्धतीने सुंदर विवाह बायोडाटा तयार करा.
        </p>
        <div className="hero-actions">
          <Link href={TEMPLATES_URL} className="primary">
            डिझाईन निवडा
          </Link>
          {lastTemplate && (
            <Link href={formUrl(lastTemplate.id)} className="secondary">
              मागील बायोडाटा पुढे भरा
            </Link>
          )}
        </div>
      </section>

      <section id="templates" className="home-section">
        <h2>सर्व डिझाईन्स</h2>
        <TemplateGrid selected={lastTemplate?.id} />
      </section>

      <section className="home-section">
        <h2>बायोडाटा कसा तयार करायचा?</h2>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
