import {test} from 'node:test';
import assert from 'node:assert/strict';
import {deckLogo, slideLogo, deckLogos} from '../src/core/logo.js';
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
