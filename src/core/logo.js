// @ts-check
// The corner logo. A deck's logo: is one image, or a map with an image per theme and named variants:
//   logo:
//     light: /img/logo-light.svg
//     dark: /img/logo-dark.svg
//     variants:
//       url: {light: /img/url-light.svg, dark: /img/url-dark.svg}
// and a slide picks one with <!-- logo: url -->, hides it with <!-- logo: none -->, or names an image
// of its own. A slide without the comment shows the deck's logo: what a slide shows never depends on the
// slide before it, so every take of a slide, a retake too, carries the same logo.
//
// Where it sits: in the screen's corner, outside the card (the default), or inline, in the card's header row,
// top right, beside the breadcrumb and title, so the card keeps its full size. logo_position: inline sets it
// for the deck; a slide adds inline or corner to its comment: <!-- logo: inline -->, <!-- logo: url, corner -->.

/** @typedef {{light: string, dark: string}} LogoPair  one image per theme, the same twice when there is one */
/** @typedef {{main: LogoPair|null, variants: Record<string, LogoPair>}} DeckLogo */
/** @typedef {LogoPair & {key: string}} LogoChoice  key names it: "main", "variant:url" or "src:/img/x.svg" */

/** @param {unknown} v */
const text = v=>typeof v === 'string' ? v.trim() : '';

/** An image, or {light, dark} (either one alone serves both themes). @param {unknown} v @returns {LogoPair|null} */
function pair(v){
  if (typeof v === 'string') return v.trim() ? {light: v.trim(), dark: v.trim()} : null;
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  const o = /** @type {Record<string, unknown>} */ (v);
  const light = text(o.light), dark = text(o.dark);
  return light || dark ? {light: light || dark, dark: dark || light} : null;
}

/** The deck's logo: setting, read. @param {unknown} setting @returns {DeckLogo} */
export function deckLogo(setting){
  /** @type {Record<string, LogoPair>} */
  const variants = {};
  const v = setting && typeof setting === 'object' && !Array.isArray(setting)
    ? /** @type {Record<string, unknown>} */ (setting).variants : null;
  if (v && typeof v === 'object' && !Array.isArray(v)){
    for (const [name, value] of Object.entries(/** @type {Record<string, unknown>} */ (v))){
      const p = pair(value);
      if (p) variants[name.toLowerCase()] = p;
    }
  }
  return {main: pair(setting), variants};
}

/** @typedef {'corner'|'inline'} LogoPlace */

/** A placement word, or null. @param {unknown} v @returns {LogoPlace|null} */
function place(v){
  const w = text(v).toLowerCase();
  if (/^inline$/.test(w)) return 'inline';
  if (/^corner$/.test(w)) return 'corner';
  return null;
}

/**
 * A slide's <!-- logo: … --> split into what it shows and where: "url, inline" → {pick: "url", place: "inline"}.
 * The placement word comes first or last, after a comma or a space; alone, it keeps the deck's logo.
 * @param {string|null|undefined} directive @returns {{pick: string, place: LogoPlace|null}}
 */
export function splitLogoDirective(directive){
  const d = (directive || '').trim();
  const alone = place(d);
  if (alone) return {pick: '', place: alone};
  const last = d.match(/^(.*?)[\s,]+([A-Za-z]+)$/);
  if (last && place(last[2])) return {pick: last[1].trim(), place: place(last[2])};
  const first = d.match(/^([A-Za-z]+)[\s,]+(.*)$/);
  if (first && place(first[1])) return {pick: first[2].trim(), place: place(first[1])};
  return {pick: d, place: null};
}

/**
 * Where a slide's logo sits: the slide's own word, else the deck's logo_position:, else the corner.
 * @param {unknown} deckPosition the deck's logo_position: @param {string|null|undefined} directive @returns {LogoPlace}
 */
export function logoPlace(deckPosition, directive){
  return splitLogoDirective(directive).place || place(deckPosition) || 'corner';
}

/**
 * How much an inline logo is scaled in its card so it shows at one size on screen, whatever the card's zoom. The
 * logo is drawn for a full 16:9 card (the widest, at the smallest zoom); a card with less in it is zoomed in
 * further, and its logo is drawn that much smaller, so both show it at the same size. Never larger than drawn: the
 * room the title leaves it is for that size, and a deck pulled back to its overview shrinks it with the cards.
 * @param {number} zoom the camera's zoom now @param {number} fullZoom the zoom a full card gets on this screen
 * @returns {number}
 */
export function cardLogoScale(zoom, fullZoom){
  if (!(zoom > 0) || !(fullZoom > 0)) return 1;
  return Math.min(1, fullZoom / zoom);
}

/** A directive that names an image rather than a variant: a path or an address. @param {string} d */
const isImage = d=>/[/.:]/.test(d);

/**
 * What a slide shows, from its <!-- logo: … --> (null without one): the deck's logo, a variant, an image of its
 * own, or nothing (none, or a deck without a logo). An unknown name shows the deck's logo.
 * @param {DeckLogo} logo @param {string|null|undefined} directive @returns {LogoChoice|null}
 */
export function slideLogo(logo, directive){
  const d = splitLogoDirective(directive).pick;
  const main = logo.main ? {key: 'main', ...logo.main} : null;
  if (!d || /^(default|main)$/i.test(d)) return main;
  if (/^(none|off|hide|hidden)$/i.test(d)) return null;
  const v = logo.variants[d.toLowerCase()];
  if (v) return {key: 'variant:' + d.toLowerCase(), ...v};
  if (isImage(d)) return {key: 'src:' + d, light: d, dark: d};
  return main;
}

/**
 * Every logo a deck can show, so all of them load with the deck and a slide's swap is instant.
 * @param {DeckLogo} logo @param {(string|null|undefined)[]} directives the slides' <!-- logo: … -->
 * @returns {LogoChoice[]}
 */
export function deckLogos(logo, directives){
  /** @type {Map<string, LogoChoice>} */
  const all = new Map();
  if (logo.main) all.set('main', {key: 'main', ...logo.main});
  for (const [name, p] of Object.entries(logo.variants)) all.set('variant:' + name, {key: 'variant:' + name, ...p});
  directives.forEach(d=>{
    const c = slideLogo(logo, d);
    if (c && !all.has(c.key)) all.set(c.key, c);
  });
  return [...all.values()];
}
