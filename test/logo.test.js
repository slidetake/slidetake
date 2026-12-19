import {test} from 'node:test';
import assert from 'node:assert/strict';
import {deckLogo, slideLogo, deckLogos, splitLogoDirective, logoPlace, cardLogoSlot, cardLogoHeight} from '../src/core/logo.js';
import {parseDeck} from '../src/core/parse.js';

const logo = deckLogo({light: '/l.svg', dark: '/d.svg', variants: {url: {light: '/u-l.svg', dark: '/u-d.svg'}, mono: '/m.svg', Half: {dark: '/h-d.svg'}}});

test('logo: one image serves both themes, as before', ()=>{
  assert.deepEqual(deckLogo('/l.png'), {main: {light: '/l.png', dark: '/l.png'}, variants: {}});
  assert.deepEqual(deckLogo(''), {main: null, variants: {}});
  assert.deepEqual(deckLogo(undefined), {main: null, variants: {}});
  assert.deepEqual(deckLogo([]), {main: null, variants: {}});
});

test('logo: light and dark, either alone serving both; variants by lowercased name', ()=>{
  assert.deepEqual(logo.main, {light: '/l.svg', dark: '/d.svg'});
  assert.deepEqual(logo.variants, {url: {light: '/u-l.svg', dark: '/u-d.svg'}, mono: {light: '/m.svg', dark: '/m.svg'},
    half: {light: '/h-d.svg', dark: '/h-d.svg'}});
  assert.deepEqual(deckLogo({dark: '/d.svg'}).main, {light: '/d.svg', dark: '/d.svg'});
  // only variants: slides without a comment show none
  assert.equal(deckLogo({variants: {url: '/u.svg'}}).main, null);
});

test('a slide shows the deck logo, a variant, its own image, or none', ()=>{
  assert.deepEqual(slideLogo(logo, null), {key: 'main', light: '/l.svg', dark: '/d.svg'});
  assert.deepEqual(slideLogo(logo, 'default'), {key: 'main', light: '/l.svg', dark: '/d.svg'});
  assert.deepEqual(slideLogo(logo, 'URL'), {key: 'variant:url', light: '/u-l.svg', dark: '/u-d.svg'});
  assert.equal(slideLogo(logo, 'none'), null);
  assert.equal(slideLogo(logo, 'off'), null);
  assert.deepEqual(slideLogo(logo, '/img/x.svg'), {key: 'src:/img/x.svg', light: '/img/x.svg', dark: '/img/x.svg'});
  assert.deepEqual(slideLogo(logo, 'https://a.com/x.png').key, 'src:https://a.com/x.png');
  // a name the deck does not define shows the deck's logo
  assert.equal(/** @type {any} */ (slideLogo(logo, 'nope')).key, 'main');
  assert.equal(slideLogo(deckLogo(''), null), null);
});

test('every logo a deck can show, once each, so all load with the deck', ()=>{
  assert.deepEqual(deckLogos(logo, [null, 'url', '/x.svg', '/x.svg', 'none', 'nope']).map(c=>c.key),
    ['main', 'variant:url', 'variant:mono', 'variant:half', 'src:/x.svg']);
});

test('a deck: the same slide always gets the same logo, whatever came before it', ()=>{
  const {deck, nodes} = parseDeck([
    '---', 'logo:', '  light: /l.svg', '  dark: /d.svg', '  variants:', '    url: {light: /u-l.svg, dark: /u-d.svg}', '---',
    '# Title', '<!-- logo: url -->', '## Middle', '## Quiet', '<!-- logo: none -->', '## End', '<!-- logo: url -->', ''].join('\n'));
  const set = deckLogo(deck.logo);
  const pick = id=>{ const c = slideLogo(set, nodes.get(id).logo); return c ? c.key : 'none'; };
  const forward = ['title', 'middle', 'quiet', 'end'].map(pick);
  const backward = ['end', 'quiet', 'middle', 'title'].map(pick).reverse();
  assert.deepEqual(forward, ['variant:url', 'main', 'none', 'variant:url']);
  assert.deepEqual(backward, forward);
});

test('logo placement: the corner by default, inline by the deck or by the slide', ()=>{
  assert.deepEqual(splitLogoDirective('url, inline'), {pick: 'url', place: 'inline'});
  assert.deepEqual(splitLogoDirective('inline url'), {pick: 'url', place: 'inline'});
  assert.deepEqual(splitLogoDirective('INLINE'), {pick: '', place: 'inline'});
  assert.deepEqual(splitLogoDirective('url corner'), {pick: 'url', place: 'corner'});
  assert.deepEqual(splitLogoDirective('/img/x.svg, inline'), {pick: '/img/x.svg', place: 'inline'});
  assert.deepEqual(splitLogoDirective('url'), {pick: 'url', place: null});
  assert.deepEqual(splitLogoDirective(null), {pick: '', place: null});
  // existing decks: no logo_position and no placement word keep the corner
  assert.equal(logoPlace(undefined, null), 'corner');
  assert.equal(logoPlace(undefined, 'url'), 'corner');
  assert.equal(logoPlace('', 'none'), 'corner');
  assert.equal(logoPlace('inline', null), 'inline');
  assert.equal(logoPlace(' Inline ', 'url'), 'inline');
  assert.equal(logoPlace('inline', 'url, corner'), 'corner');
  assert.equal(logoPlace(undefined, 'inline'), 'inline');
  assert.equal(logoPlace('nonsense', null), 'corner');
});

test('a placement word picks no logo of its own: the deck\'s, or the variant beside it', ()=>{
  assert.equal(/** @type {any} */ (slideLogo(logo, 'inline')).key, 'main');
  assert.equal(/** @type {any} */ (slideLogo(logo, 'url, inline')).key, 'variant:url');
  assert.equal(/** @type {any} */ (slideLogo(logo, 'corner url')).key, 'variant:url');
  assert.equal(slideLogo(logo, 'none inline'), null);
  assert.deepEqual(deckLogos(logo, ['inline', 'url corner', '/x.svg inline']).map(c=>c.key),
    ['main', 'variant:url', 'variant:mono', 'variant:half', 'src:/x.svg']);
});

test('an inline logo is the corner logo\'s height on screen, on a sparse card and a dense one', ()=>{
  const corner = 40;                       // #brand img, on screen
  const full = 1.216;                      // a full 16:9 card at 1600×900
  const slot = cardLogoSlot(full, corner);
  assert.equal(slot, 38);                  // 40 / 1.216 = 32.9: the header row's 38px is room enough
  const onScreen = (/** @type {number} */ zoom)=>cardLogoHeight(zoom, slot, corner) * zoom;
  // a dense card (a chart) at the full card's zoom, and sparse cards zoomed in further: all as tall as the corner logo
  for (const zoom of [full, 1.6, 2.4, 3.28]) assert.ok(Math.abs(onScreen(zoom) - corner) < 1e-9, String(zoom));
  // never taller than its slot: the overview shows it smaller, with the cards
  assert.equal(cardLogoHeight(0.1, slot, corner), slot);
});

test('a smaller screen gives the inline logo a taller slot, so it stays the corner logo\'s size', ()=>{
  const corner = 40, full = 0.8;           // a full card at about 1050 px wide
  const slot = cardLogoSlot(full, corner);
  assert.equal(slot, 50);
  for (const zoom of [full, 1.2, 2]) assert.ok(Math.abs(cardLogoHeight(zoom, slot, corner) * zoom - corner) < 1e-9);
  // nothing measured yet
  assert.equal(cardLogoSlot(0, corner), 38);
  assert.equal(cardLogoHeight(0, 38, corner), 38);
});
