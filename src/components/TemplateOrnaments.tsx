import type { Template } from "../data/templates";

type Props = {
  template: Template;
};

/** Corner flowers or border bands; used by the biodata page and the form. */
export function TemplateOrnaments({ template }: Props) {
  return (
    <>
      {template.corner &&
        ["tl", "tr", "bl", "br"].map((corner) => (
          <img
            key={corner}
            className={`preview-ornament preview-corner preview-corner-${corner}`}
            src={template.corner}
            alt=""
          />
        ))}
      {template.band &&
        ["top", "bottom"].map((edge) => (
          <img
            key={edge}
            className={`preview-ornament preview-band preview-band-${edge}`}
            src={template.band}
            alt=""
          />
        ))}
    </>
  );
}
