// Bilingual helpers. Both languages are written into the page; the CSS shows only
// the active one (html[data-lang]), so switching never reloads the page.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Escaped text. With no English, or the same text, nothing is duplicated.
export const L = (fr, en) => (en == null || en === fr ? esc(fr) : `<span lang="fr">${esc(fr)}</span><span lang="en">${esc(en)}</span>`);
// Same, for HTML already safe (it contains &nbsp; or tags).
export const LH = (fr, en) => (en == null || en === fr ? fr : `<span lang="fr">${fr}</span><span lang="en">${en}</span>`);
// One translated attribute (aria-label, alt…): site.js swaps the value.
export const A = (name, fr, en) => `${name}="${esc(fr)}" data-i18n-attr="${name}" data-fr="${esc(fr)}" data-en="${esc(en ?? fr)}"`;
