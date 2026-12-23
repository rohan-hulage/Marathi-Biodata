# Project Context: Marathi Biodata Generator

> Functional and technical overview of the project, written from the source code.
> Update this file when behaviour, fields or structure change.

## 1. What it is

A single-page web app for making a Marathi marriage biodata (मराठी विवाह बायोडाटा). The user fills in a form, sees an A4-style preview update live, and downloads it as a PDF.

- The interface is in Marathi. Users can type in English letters and get Marathi (Devanagari) text.
- There is no backend, login or database. Form data stays in the browser, apart from the external calls listed in section 7.

## 2. User flow

1. On the home page, choose one of twelve designs.
2. Upload a profile photo (optional).
3. Fill in five sections of details. No field is mandatory.
4. Check the live preview beside the form (below it on screens up to 1024px wide). **डिझाईन बदला** changes the design without losing any details.
5. Click **PDF डाउनलोड करा** to download the PDF.
6. On returning in the same browser, the home page offers **मागील बायोडाटा पुढे भरा**, which opens the last design with the text details restored. The photo is not restored after a reload.

## 3. Features

### Form
Generated from the configuration in `src/data/sections.ts`.

| Section | Fields (`key`) |
|---|---|
| वैयक्तिक माहिती (Personal) | `fullName`, `dob`, `birthTime`, `birthPlace`, `height`, `complexion`, `bloodGroup`, `religion`, `caste`, `kuldaivat` |
| कुंडली माहिती (Horoscope) | `rashi`, `nakshatra`, `devak`, `gotra`, `mangal`, `nadi`, `gan` |
| शैक्षणिक व व्यावसायिक माहिती (Education and career) | `education`, `occupation`, `sheti` (farmland), `annualIncome` |
| कौटुंबिक माहिती (Family) | `fatherName`, `motherName`, `siblings`, `maternalUncle`, `relatives` |
| संपर्क व पत्ता (Contact) | `address`, `phone` |

`religion` defaults to "हिंदू"; everything else starts empty.

Input types, handled in `FormField.tsx`:

| `inputType` | Behaviour |
|---|---|
| `transliterate` (default) | Single-line input, English to Marathi |
| `textarea` | Multi-line input, also transliterated |
| `select` | Dropdown from `options`, with "निवडा" as the empty choice |
| `date`, `tel`, `text` | Plain HTML input, no transliteration |

### Transliteration
`TransliterateInput.tsx` wraps `react-transliterate` with `lang="mr"`. It needs an internet connection to fetch suggestions.

### Photo
- Accepts image files up to 15 MB.
- Centre-crops to 520x680 px (4x the 130x170 preview frame) and stores a JPEG data URL at 0.95 quality.
- Can be removed with "फोटो काढून टाका".

### Preview
- The page is always 700px wide and is scaled to fit the screen (`ScaledPage.tsx`), so it matches the PDF.
- Every design has Ganapati at the top (`ganpati.svg`, or `ganpati-mono.svg` for साधी) and "॥ श्री गणेशाय नमः ॥".
- Empty fields are hidden. Every section except Personal is hidden when it has no values.
- Line breaks typed in multi-line fields are kept.
- Marathi text uses the bundled Noto Sans Devanagari (regular weight; bold is synthesised). English and digits use Poppins.
- Date of birth is shown as DD/MM/YYYY. Religion and caste are combined on one row.

### Pages and navigation
| URL | Page |
|---|---|
| `/` | Home: intro, all designs, how it works. `/#templates` jumps to the designs |
| `/?design=<template id>` | Form and live preview. An unknown id shows the home page |

`utils/navigation.ts` is a small router with no library. It uses the query string, so refresh and shared links need no server rewrite rules. Use `components/Link.tsx` for internal links: a plain `<a>` reloads the page and loses the photo.

### Templates
Listed in `src/data/templates.ts`. Each has its own look and its own `layout`, which decides how the details are arranged:

| Template | `id` | `layout` | Arrangement |
|---|---|---|---|
| पारंपरिक | `classic` | `list` | One list, photo on the right |
| पैठणी | `paithani` | `centered` | Photo and name centred, two columns |
| हिरवी फुलांची | `floral-green` | `paired` | Photo on the left, sections side by side |
| गुलाबी फुलांची | `floral-pink` | `stacked` | Small label above each value, two or three columns |
| आधुनिक | `modern` | `sidebar` | Navy strip with photo, contact and horoscope |
| साधी | `simple` | `table` | Ruled table |
| लग्नपत्रिका | `patrika` | `axis` | Labels and values meet at a centre line; kalash beside Ganapati |
| तोरण | `toran` | `gutter` | Section titles in a left column; marigold garland on top |
| राजेशाही | `royal` | `arch` | Dark page, arched photo between the personal details |
| मोरपंख | `peacock` | `tiles` | Every detail in a small tile |
| वारली | `warli` | `cards` | A framed box for every section |
| मंडल | `mandala` | `aside` | Strip on the right with photo, horoscope and contact |

Layouts are in `Details` in `BiodataPreview.tsx`, styled by `.layout-<name>` (arrangement) and `.template-<id>` (colours, frame) rules in `BiodataPreview.css`. The six newest set `--p-*` colour variables, which is the easiest way to add another. The ornaments are our own SVGs in `src/assets/templates`. The home page shows real previews with sample data. The form also takes the look of the selected design: colours and frame come from `.form-<id>` rules in `pages/FormPage.css`.

### PDF
`pdfGenerator.ts` copies the preview off-screen at a fixed 700x990 px page size (A4 ratio), so the PDF does not depend on screen width. Rows that would cross a page edge move to the next page, and section titles stay with their first row. Each page is captured with `html2canvas` at 3x scale and added to the PDF with `jsPDF`, using lossless compression. Elements marked `data-pdf-hidden` (the empty photo box) are left out. The file name comes from the full name (spaces become hyphens), or `marathi-biodata` if it is empty.

### Saving
Text is saved to `localStorage` under `biodata-form` on every change. `photoData` is deliberately excluded. The chosen design is saved under `biodata-template`.

## 4. Tech stack

- React 19, TypeScript 5.9, Vite 7
- `react-transliterate`, `html2canvas`, `jspdf`
- `@vercel/analytics` (the Vercel packages suggest Vercel hosting; there is no deployment config in the repo)
- Plain CSS, no UI framework
- ESLint; no automated tests

## 5. Structure

```
index.html                 Page shell, title, meta description
src/
  main.tsx                 Entry point
  App.tsx                  State, localStorage, page switching
  App.css                  Site, home page and form styles
  index.css                Global styles, Google Fonts (Poppins, Hind)
  types/biodata.ts         Biodata type, field config types, initial values
  data/sections.ts         Form sections, labels, dropdown options
  data/templates.ts        List of designs
  assets/templates/        Ornament SVGs
  pages/
    HomePage.tsx           Home page
    FormPage.tsx           Form, preview, PDF button
    FormPage.css           Form look for every design
  components/
    BiodataForm.tsx        Renders sections from config
    FormField.tsx          Picks the input for each field type
    TransliterateInput.tsx English to Marathi input
    PhotoUploader.tsx      Photo upload, crop, removal
    SiteHeader.tsx         Top bar with menu
    Link.tsx               Internal link without reload
    TemplateGrid.tsx       Design cards on the home page
    ScaledPage.tsx         Fits the 700px page to the screen
    BiodataPreview.tsx     The biodata page; source of the PDF
    BiodataPreview.css     Page styles for every design
    TemplateOrnaments.tsx  Flowers and borders, shared by page and form
  utils/navigation.ts      URLs and page changes
  utils/pdfGenerator.ts    Preview to PDF
```

**Data flow:** `App.tsx` holds one `Biodata` object. The form and photo uploader update it; the preview and `localStorage` read from it; the PDF is a capture of the preview.

## 6. How to make common changes

**Add a field** (all three steps are needed):
1. Add the key to `Biodata` and `initialBiodata` in `types/biodata.ts`.
2. Add its config to `data/sections.ts` so it appears in the form.
3. Add a row in `getDetails` in `BiodataPreview.tsx`; every layout picks it up. The preview rows are hard-coded, so without this the field will not appear in the preview or PDF.

**Add a design:** add an entry to `data/templates.ts` (reuse a `layout` or add a new one) `.template-<id>` styles to `BiodataPreview.css` and `.form-<id>` styles to `FormPage.css`. Use CSS that `html2canvas` supports, and check a PDF with one and two pages.

**Commands:** `npm install`, `npm run dev`, `npm run build`, `npm run lint`, `npm run preview`

## 7. Privacy

Biodata is personal information. What leaves the browser:
- Words typed in transliterated fields (including names and address) are sent to Google Input Tools for suggestions.
- Vercel Analytics records page usage.
- Fonts load from Google Fonts.

The photo and PDF are processed in the browser. Text saved in `localStorage` stays there, unencrypted, until browser data is cleared, which matters on shared computers.

## 8. Known gaps

Mostly found by reading the code.

- **Preview on phones:** it is a scaled-down page, so its text is small on narrow screens.
- **Very tall fields:** a single field longer than a whole page is still cut at the page edge.
- **PDF is an image:** its text cannot be selected or searched.
- **Unreadable photos:** there is no error message if an image cannot be decoded.
- **No validation** (phone) and **no "clear form" button**.
- **Unused:** `@vercel/speed-insights` is installed but not used.
- **README.md** is still the default Vite template.
