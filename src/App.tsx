import { Analytics } from "@vercel/analytics/react";
import { useState, useEffect } from "react";
import "./App.css";
import { SiteHeader } from "./components/SiteHeader";
import { findTemplate } from "./data/templates";
import { FormPage } from "./pages/FormPage";
import { HomePage } from "./pages/HomePage";
import { initialBiodata } from "./types/biodata";
import type { Biodata } from "./types/biodata";
import { useRouteTemplate } from "./utils/navigation";

// Option texts that were renamed; keeps previously saved forms valid.
const renamedDevak: Record<string, string> = {
  "More (मोर)": "मोर",
  "सोने (Gold)": "सोने",
};

const loadSaved = (saved: string): Biodata => {
  const data = { ...initialBiodata, ...JSON.parse(saved) };
  delete data.email; // Field was removed; drop it from older saved forms
  return { ...data, devak: renamedDevak[data.devak] ?? data.devak };
};

const TEMPLATE_KEY = "biodata-template";

const loadTemplate = () => {
  try {
    return findTemplate(localStorage.getItem(TEMPLATE_KEY));
  } catch {
    return undefined;
  }
};

function App() {
  const [data, setData] = useState<Biodata>(() => {
    try {
      const saved = localStorage.getItem("biodata-form");
      return saved ? loadSaved(saved) : initialBiodata;
    } catch (error) {
      console.error("Error reading from local storage", error);
      return initialBiodata;
    }
  });

  const template = useRouteTemplate();

  // The browser looks for "#templates" before React has rendered it
  useEffect(() => {
    if (window.location.hash && window.scrollY === 0) {
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    document.title = template
      ? `${template.name} डिझाईन | मराठी विवाह बायोडाटा`
      : "मराठी विवाह बायोडाटा";
    if (!template) return;
    try {
      localStorage.setItem(TEMPLATE_KEY, template.id);
    } catch (error) {
      console.error("Error saving to local storage", error);
    }
  }, [template]);

  useEffect(() => {
    try {
      // JSON.stringify drops undefined, so the photo is never stored.
      const dataToSave = { ...data, photoData: undefined };
      localStorage.setItem("biodata-form", JSON.stringify(dataToSave));
    } catch (error) {
      console.error("Error saving to local storage", error);
    }
  }, [data]);

  const handleChange = (key: keyof Biodata, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoChange = (photo: string | null) => {
    setData((prev) => ({ ...prev, photoData: photo }));
  };

  return (
    <>
      <SiteHeader isHome={!template} />
      <div className="app-shell">
        {template ? (
          <FormPage
            data={data}
            template={template}
            onChange={handleChange}
            onPhotoChange={handlePhotoChange}
          />
        ) : (
          <HomePage lastTemplate={loadTemplate()} />
        )}
      </div>
      <Analytics />
    </>
  );
}

export default App;
