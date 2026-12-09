/* Author, copyright and version metadata shown in the interface. */
export const APP_VERSION = '4.6.0';
export const AUTHOR = { en: 'Salman Reza Amit', bn: 'সালমান রেজা অমিত' };
export const COPYRIGHT = {
  en: '© 2026–2027 Salman Reza Amit',
  bn: '© ২০২৬–২০২৭ সালমান রেজা অমিত'
};

export function copyrightText(language = 'en') {
  return language === 'bn' ? COPYRIGHT.bn : COPYRIGHT.en;
}

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
export function versionLabel(language = 'en') {
  const value = `v${APP_VERSION}`;
  return language === 'bn' ? value.replace(/[0-9]/g, d => BN_DIGITS[Number(d)]) : value;
}

/* v2.3.0 logo: a gold crescent and star over fine astrolabe rete rings, inside a brushed-silver ring with degree ticks and a dark enamel face
   (the language of the astrolabe and the clock). The same artwork is src-tauri/icons/icon.svg, public/favicon.svg and the header mark in index.html;
   scripts/gen-logo.mjs regenerates all of them and the Tauri PNG/ICO set from scripts/logo-b.svg. */
/* v4.3.0 mark: two rings and two hands. Accent, surface and text follow the active theme. */
export const BRAND_MARK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" focusable="false"><circle cx="32" cy="32" r="29" fill="var(--surface,#10161c)" stroke="var(--accent,#c8a86a)" stroke-width="2.4"/><circle cx="32" cy="32" r="23" fill="none" stroke="var(--line,#3d4c5c)" stroke-width="1.15"/><path d="M32 33.4 23.6 22.2" stroke="var(--text,#f4efe2)" stroke-width="2.15" stroke-linecap="round"/><path d="M32 33.4 44.8 23.6" stroke="var(--accent,#c8a86a)" stroke-width="1.7" stroke-linecap="round"/><circle cx="32" cy="33.4" r="2.15" fill="var(--accent,#c8a86a)"/></svg>';
