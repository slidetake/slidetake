# Changelog

All notable changes to Slidetake are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Two things ship from this repository: the app at slidetake.com and the npm
package `slidetake` (`dist/slidetake.js` for other sites, `dist/index.html`,
and the `npx slidetake` command).
An entry here is anything a deck author, a reader or a site embedding the
package can notice. Tests, CI and tooling do not belong here.

## [Unreleased]

## [0.7.2] - 2026-12-20

### Fixed

- An inline logo is the same size on screen as the corner logo (40px), on
  every slide and at any window size, so moving between a slide with its logo
  in the corner and one with it inline no longer changes its size. It had been
  about 15% larger at 1600×900. The room beside the title is set for the
  window's size, so text never reflows from slide to slide.

## [0.7.1] - 2026-12-20

### Fixed

- An inline logo (`logo_position: inline`) keeps one size on screen, the size
  it has on a full chart slide. On a card with little in it, which the camera
  zooms in on further, it had grown with the text, to about twice that size.
  It stays top right, centred on the breadcrumb and title row.

## [0.7.0] - 2026-12-20

### Added

- The logo can sit inside the card, top right in its header row, level with
  the breadcrumb and title: `logo_position: inline` for the deck, or
  `<!-- logo: inline -->` on a slide (`<!-- logo: url, inline -->` with a
  variant). The card keeps its full size, as with `<!-- logo: none -->`, the
  title wraps short of the logo, and the light and dark versions follow the
  theme. When the camera is behind a slide the card steps aside, so its logo
  shows in the corner. `<!-- logo: url, corner -->` keeps a slide's logo in the
  corner in an inline deck. Decks without either stay as they were.

## [0.6.3] - 2026-12-19

### Changed

- A table after `<!-- steps -->` reveals one row per press, as a list reveals
  one item per press. Its header row shows from the start, and a row waiting
  its turn leaves no empty gridlines. It had appeared whole, in one press.

## [0.6.2] - 2026-12-14

### Fixed

- Recording in Chrome, the slides used only part of the screen once the tab
  was shared: Chrome's grey at the sides and black strips above and below the
  frame. Chrome no longer makes the window fullscreen for a shared tab, and
  keeps the page at the shape it had when sharing started. The share now asks
  for the frame's shape (16:9, or 9:16 for a portrait deck), so the frame fills
  the screen as far as that shape allows. The recorded size is unchanged.

## [0.6.1] - 2026-12-13

### Fixed

- Leaving a slide with the camera behind it (`behind`, `behind solid`,
  `behind bottom`…) for a slide with the camera in its corner, the card filled
  the whole frame and ended up under the camera once the camera reached its
  corner. The card is now placed clear of the corner it fades in beside, going
  forward and going back.

## [0.6.0] - 2026-12-05

### Added

- A deck's logo can differ by theme and by slide. `logo:` takes `light:` and
  `dark:` images, which follow the theme and switch with it, and named
  `variants:`; a slide picks one with `<!-- logo: url -->`, hides it with
  `<!-- logo: none -->`, or names an image of its own. A slide without the
  comment shows the deck's logo. The logo changes as a slide is entered, never
  on a timer, so every take of a slide, a retake too, shows the same one and
  takes cut together cleanly. `logo: /img/l.png` works as before.
- A site that hands a deck's frontmatter over as data (a Hugo page's
  `.Params`) can pass such a `logo:` map too.

## [0.5.9] - 2026-11-08

### Changed

- A chart that a step reveals (a chart after `<!-- steps -->`) grows in when it
  appears, as a chart does when its slide opens, its copy beside the camera too.
  It had grown in unseen as the slide opened, and appeared already drawn.

## [0.5.8] - 2026-11-08

### Changed

- In a reader's viewer (a deck on a site, without recording), a slide with the
  camera behind it shows as its card. There is no camera to turn on there, so
  the empty camera frame with its outline of a person only took half the
  screen. Where you can record (slidetake.com, `npx slidetake`, a site's
  local preview) the empty frame stays, so the layout reads before the
  camera is on.

## [0.5.7] - 2026-11-08

### Changed

- A picture beside you (`behind left` or `right`, or a portrait deck's half)
  fills its part of the half at its own shape, its caption under it, instead of
  shrinking with the card's width: a phone screenshot runs most of the frame's
  height. The words above it keep only the height they need, which gives a
  diagram or chart beside you more room too. Pictures in a band along the top
  or bottom are sized as before. A long caption under a picture beside you
  stays on one line, its text a little smaller, so every picture in a carousel
  keeps one size. The
  words above a picture are its title, at most two-thirds of their full size,
  so the picture gets the height.

## [0.5.6] - 2026-11-08

### Fixed

- Retaking a deck's first slide (← during its take) starts on that slide. It
  started on whichever slide was on screen before you went back to the first
  one, and flew or faded in from there. A retake's entry is now always from the
  slide before it in the deck, as every take's is.
- A take no longer loses about a quarter of a second as the camera's box starts
  to move (the words swapping sides, a split screen opening, the camera
  shrinking to its corner). Chrome's capture settles on the area that is moving,
  the live camera, and dropped frames while it found a new one; while a take
  records, two out-of-sight specks in the frame's corners now change every
  frame, so there is no new area to find (#35).
- A downloaded video no longer stutters where the recording was smooth: the
  join kept each frame on a 1/30-second grid, so two frames that came a few
  milliseconds apart landed on one slot, one of them hidden and the next slot
  left empty. Each frame now keeps its own time. Download again to get it; the
  takes don't change (#35).

## [0.5.5] - 2026-11-07

### Changed

- A chart grows in when you reach its slide going forward, the camera's
  copy beside you too; going back to it shows it already drawn, so a take that
  steps back has no chart redrawing itself. A retake, a restarted slide and a
  recording's first slide grow it again.
- Moving between a split slide (the words beside you) and a plain card is a
  cross-fade where the cards stand, instead of a flight across the map that
  came into view halfway.
- The Home page, Features, Showcase and Docs cover Shorts in easy mode, full
  cards that are 9:16 in a portrait deck and hold a chart, and when charts
  animate.

### Fixed

- A line chart's lines and points are their intended width and size again.

## [0.5.4] - 2026-11-07

### Changed

- In a portrait deck, a `<!-- view: full -->` card is 9:16 and fills the
  column, and a chart on a full card (either shape) fills the card under its
  heading.
- A bar or line chart's value labels are in the deck's text colour with no
  outline, readable in dark mode as a pie chart's already were.

## [0.5.3] - 2026-11-07

### Changed

- The editor's bar is two lines: the buttons, then what the text below is (the
  deck, read-only or your copy) with **Your copy →** beside it.
- In a deck embedded on a site, **Keys** and **Fullscreen** in the header are
  icons, beside light/dark: a site's header has little room.

## [0.5.2] - 2026-11-07

### Changed

- Portrait takes are scaled by Chrome, as landscape ones are, instead of being
  copied through a canvas, which cost a full-frame copy each frame and dropped
  frames. Chrome scales down but never up, so the size is now chosen from the
  frame being captured, Chrome's sharing bar taken into account: a 14" MacBook
  records portrait at 720p, where it asked for 1080p and got odd sizes.
- A deck's first and last slides no longer scramble their title as they open:
  every line, the title too, just fades up: the scramble redrew the title on
  every frame, extra work while recording. A deck's own `title-scramble` still
  works.

### Fixed

- A downloaded video no longer freezes for a moment where two takes join: a
  take whose first frame came a little after its recorder started now starts at
  that frame, its sound too. Download again to get it; the takes don't change
  (#35).

## [0.5.1] - 2026-11-06

### Added

- A **Short** template: **New** → **Short** (`/new?template=short`) opens a 9:16
  deck to start from, with the words above you, a split screen, a chart, the
  camera full screen and a closing slide. The Docs, Showcase and Features point
  at it.

## [0.5.0] - 2026-11-06

### Added

- **Shorts and Reels:** `format: portrait` in a deck's top block makes it a 9:16
  column and its video 1080×1920 (or 720×1280), recorded in the browser from
  the middle of the screen. With the camera behind, `top` and `bottom` are
  halves and `left` and `right` go below you; a slide's words are larger, to
  read on a phone; the corner camera is wider; the bottom bar and the map sit
  beside the column. Takes are drawn to the exact size, since Chrome doesn't
  scale a tall frame to the size asked for. `examples/portrait.md` shows one
  (#30).

### Fixed

- The camera's moves (corner ↔ full frame, split screens) drop far fewer frames
  from a recording: the box is scaled and clipped, which the browser composites,
  instead of being laid out again on every frame.
- Takes recorded in the browser all come out the same size: the recorded frame is
  whole pixels at a whole-pixel place, so a portrait deck's takes no longer
  differ by a pixel or two and fail to join.
- The words over the camera on a deck's first or last slide no longer go
  missing while its entrance plays.

## [0.4.6] - 2026-11-06

### Added

- **Mirror** in Setup's camera section flips the camera like a mirror, and is
  remembered. It's off unless you turn it on, so the camera shows you as others
  see you; a deck's `pip_mirror:` decides until you choose.
- The Showcase has a card for the camera behind the slide.
- With the camera **behind**, the slide's content sits beside you: `left` (the
  default) or `right` (a half), `top` or `bottom` (a quarter band), as in
  `<!-- camera: behind right -->` or `pip: behind bottom`. The content is
  scaled to fill its place and never past it, and steps reveal there as they do
  on a card.
- The words sit on a half see-through card, edge to edge. `solid` makes it a
  split screen: the card hides the camera and the camera glides into the rest
  of the frame, so sitting in the middle of your camera puts you in the middle
  of your side. `clear` takes the card away, for a plain wall or green screen.
  Moving the words to the other side (`left` ↔ `right`, `top` ↔ `bottom`) slides
  them across while the camera slides the other way.
- Pictures, Graphviz, D2, SVG and charts come along in a placement, with their
  own share of it (below the words beside you, to their right in a band), drawn
  as on the card and scaled to fit. The Showcase has a card for each.

### Changed

- The camera no longer stretches as it moves between its corner and the full
  frame: the box glides and resizes, and the video keeps its shape.
- Arriving on a slide with the camera behind it, the camera grows to fill the
  frame first, then the words fade in around you.
- `behind` no longer lays the whole slide over the camera: on its own it puts
  the content beside you, on the left.
- With the camera off, a slide with the camera behind it still shows its layout,
  over an empty frame (*Camera off · press C*) in the deck's own light or dark
  colours, and its steps still step.
- The words around you keep the deck's colours, camera on or off: dark in light
  mode, light in dark, the accent as it is, the card white or dark to match.
- The camera remembers being on or off: a reload brings it back as it was.
- The camera is no longer mirrored by default (Mirror in Setup turns it on).
- The overview (O) and a map moment show the map from a slide with the camera
  behind it: the camera waits in its corner until you're back on the slide.
- The camera **behind** stays on its own slide: the slides after it go back to
  the camera in its corner (or the deck's `pip:`), instead of carrying it on.

## [0.4.5] - 2026-11-04

### Added

- **● Record** is back in the bottom bar, and **R** starts a take straight away:
  the first time it opens Setup; after that it records the slides without a take
  (all of them if none is recorded yet); with every slide done, it records from
  the slide on screen to the end, so going to a slide and pressing R redoes it.
  With OBS it records the whole deck, connecting first if OBS is remembered
  (#24).
- In Studio, **R** presses its ● Record (the ticked slides, or the whole deck),
  **P** ▶ Preview and **D** ↓ Download (with OBS, ⧉ ffmpeg).
- ● Record looks the same in the bottom bar and in Studio, and fills red on hover.
- **`behind`**, a camera layout: the camera fills the frame under the slide,
  which stays on top, with no other cards around it: a talking head with
  slides. Use it on a slide (`<!-- camera: behind -->`), in steps, in the deck's
  `camera:` list, or as the deck's default (`pip: behind`). Both recording modes
  record it (#27).
- Setup shows the chosen camera live, and the microphone as a live waveform.
- Studio's header: **Slidetake Studio**, **Pro** in pro mode and **/ Settings**
  in its setup view, with the size beside it and the camera and microphone on
  the right. In Setup, a **Pro** toggle before ← Back switches to OBS and back
  (always on in browsers that can't record themselves).
- Each button shows the key that does it, its letter in the accent: Keys,
  Camera, Record, Fullscreen, Editor and Studio.

### Changed

- **● Studio** opens with **S** (it was R).
- **⚙ Setup** is its own view of Studio's dialog: camera, microphone, sound,
  video, OBS and files, saved as they're chosen. ⚙ Setup swaps Studio for it and
  becomes **← Back**; the first ● Record opens straight on it, with its own
  ● Record to start. Studio itself is for recording and picking takes (#26).
- **/** opens the keys panel too, as **?** does, without Shift. The panel also
  lists Home and End, a clicker's PgDn and PgUp, = for +, and the keys while
  recording (← take again, B pause, Esc stop).
- A take keeps the layout the deck is shown in; Setup's Layout choice for takes
  is gone. Recording differs from presenting only in its keys: → goes to the
  next slide, ← takes the current one again.
- The microphone's Sound is **Voice** (Chrome's noise suppression) by default;
  **Raw** is still there for a good mic in a quiet room. A choice already made
  is kept.

## [0.4.4] - 2026-10-31

### Added

- The home deck's title slide shows the whole flow as one SVG: write in markdown
  with AI, present on a spatial canvas, record in Chrome or with OBS, and edit by
  picking the best take.
- The home deck's Write section: the loop of an AI agent, `deck.md`,
  `npx slidetake` and Chrome, drawn as an SVG in the deck's colours, with why
  it's fast (only content to write; diagrams and charts as text).
- Diagrams explain the flow, in the deck's colours: on the home deck, takes
  becoming one video and one deck in three places (SVG), and the headings'
  hierarchy (Graphviz, written in the deck); in the Docs, easy and pro mode
  side by side, with the comparison table on its own slide, Which mode?

### Changed

- The home deck and Features follow the four steps: Write, Present, Record and
  Edit, then Run it anywhere. The Docs get a step of their own for Edit.
- Pro mode is for OBS on the same computer. The docs no longer describe OBS on
  another computer, and the message for an address other than localhost says
  to run OBS on this computer.

## [0.4.3] - 2026-10-31

### Added

- slidetake.com's own pages (home, Features, Showcase, Docs, Privacy) carry
  their deck as text, with their own title and description, so search engines
  and AI tools that don't run JavaScript read the real page. Without
  JavaScript the page shows it.
- Docs → A prompt to copy: a short prompt that has any AI write a Slidetake
  deck, following llms.txt.

### Fixed

- The no-JavaScript message no longer mentions the removed YouTube
  description.
- On a site's page (read-only, no editor) the keys panel no longer lists
  **E** for the editor.

## [0.4.2] - 2026-10-31

### Fixed

- On a site's page, the site's colours (`colors` in `window.SLIDETAKE`) win over
  the deck's own `accent:`, which only applies on slidetake.com and with
  `npx slidetake`.
- The privacy page link in the Privacy & analytics dialog is in the accent
  colour, readable in dark mode (it was the browser's default dark blue).
- The Privacy & analytics dialog's ✕ Close is the small button, in scale
  with its heading.

## [0.4.1] - 2026-10-31

### Added

- `recording: true` in `window.SLIDETAKE` brings ● Studio, Camera and the
  bottom bar back to an embedded deck, for a page only its author sees, such
  as a site's local preview. Without it an embedded deck stays a viewer.

## [0.4.0] - 2026-10-31

### Added

- **Easy mode: record in the browser**, with nothing to install. In Chrome,
  Edge and other Chromium browsers on a computer, the deck records itself:
  only its 16:9 frame (slides and camera), at 1080p or 720p, with your
  microphone, each take its own file in the browser's private storage.
- **Slidetake Studio**, one screen for both modes, opened by **● Studio**
  beside ✎ Editor (or R). Every slide with every take from every recording,
  the newest picked; click one to preview it. **▶ Preview** plays the final
  cut, **⧉ Chapters** copies the YouTube chapters, and in easy mode
  **↓ Download** joins the picked takes into one MP4 without re-encoding the
  video, in a folder picked once. A line beside **⚙ Setup** shows what a take
  uses (`Easy · Chrome · 1080p · camera · mic`).
- **Retake any slide later**: tick slides (shift-click for a range) and
  ● Record records just those. A take starts with the entry from the slide
  before it, so editing a slide, or the one before it, marks its takes
  outdated, and every final cut stays seamless.
- **Pro mode: OBS**, for Safari, Firefox or any browser, in the same Studio:
  the deck's latest OBS recording, and **⧉ ffmpeg** copies the command that
  cuts it. ⚙ Setup switches modes; Studio opens in the one used last.
- **Purge takes** in ⚙ Setup → Files: unused takes, all of this deck's, or
  every deck's (it says the total size first).
- The bottom bar is Keys, Camera and Fullscreen, each in the accent colour
  while it's on; Studio is hidden on phones and tablets.
- Recording turns the camera on by itself: the camera chosen for the deck in
  Setup (or **No camera**), on before the countdown and back to how it was
  afterwards, so a forgotten **C** no longer costs a take. If fullscreen
  doesn't stick (a share prompt can take it away), the countdown asks for **F**.
- The microphone list shows each microphone once, the system default marked
  "(system default)", rather than listing it twice.
- The microphone's sound, in Setup: **Sound: Raw** (no processing, the
  default) or **Voice** (Chrome's noise suppression). **🔊 Volume boost** (on
  by default) measures the final cut the way YouTube does (ITU-R BS.1770
  integrated loudness) and raises it towards -14 LUFS, stopping where its
  loudest peak would reach -1.5 dB and saying so. **Peak limiter** (off by
  default) catches those few peaks (a click, a plosive) with a look-ahead
  limiter so the boost reaches -14, measured again so it lands there. Only the
  sound is re-encoded; the ffmpeg command gets `loudnorm`.

### Changed

- A retake (←) replays the slide's entry: the deck goes back to where the slide
  before ended and flies in again, camera moves included, so every take starts
  with the entry and picking a retake no longer cuts straight to the slide
  already in place. The take that was redone ends where ← was pressed. The
  jump back shows that slide exactly as it ended (no entrance replayed, nothing
  easing into place), so a retake joins without a flicker.
- Studio's player is larger, with the takes beside it at the same height and
  every take labelled (Take 1 included); the final length and expected size
  sit under it, and lengths read as `1m 09s`, not `1:09`.
- Device names drop their USB ids (`(1377:1100)`).
- A card widens for its code, as it does for a table, so a code block only
  scrolls when it's wider than the widest card.
- Graphviz diagrams are drawn in the deck's own colours for dark and light,
  as D2 is, instead of on a light panel; colours a diagram sets itself still win.
- Slidetake's own decks write the name as in the header, the logo and
  Slide*take* in two colours, wherever it appears in a card's text.

### Fixed

- An image (or video) with text beside it is a split card again, the image on
  the side it was written on; it had been laid out above the text.
- Image cards use one heading and caption size: a square or tall image's card
  no longer has larger text than the rest.
- An image card for a square or tall image no longer pushes its caption past
  the bottom of the card.
- A full-screen card (`view: full`) with an image nearly 16:9, such as a
  1200×630 link preview, fills the frame instead of showing grey bars above and
  below it in light mode; images further from 16:9 sit on black.
- Closing Studio (a click outside it, ✕ or Esc) stops a preview that is
  playing, instead of leaving its sound running.
- With OBS, a retake's cut no longer starts with a moment of the attempt
  before it and the jump back. OBS reports its time as encoded, a few hundred
  ms behind the screen; a retake now holds still for 0.6 s before its entry,
  and the cut starts inside that hold.
- With OBS, the last slide's cut ends where Stop was pressed, so the browser
  leaving full screen and the Studio opening are no longer at the end.
- In Safari and Firefox, the “Use my OBS recordings folder…” button (which
  they can't use) is hidden, and it no longer warns when the file isn't in the
  chosen folder.

### Removed

- The Record dialog: its OBS connection, camera choice and take layout moved
  into Studio's ⚙ Setup.
- The review's YouTube section (title, description, tags) and the publish
  pack download; ⧉ Chapters copies the chapters. The deck keys `summary`,
  `related`, `tags` and `permalink` are no longer read for it.
- The list of earlier OBS recordings: Studio shows the latest one.
- Recording from embedded decks: `slidetake.js` is now only a viewer, and
  `?obs` and `recording: true` no longer bring Camera and Studio to a site's
  page. Record the deck's markdown on slidetake.com or with `npx slidetake`
  (`?obs=host:port` still connects OBS there).

## [0.3.4] - 2026-10-28

### Fixed

- On a site page in light mode, the "Made with Slidetake" credit's logo and
  "take" use the header's ink instead of the accent, which was the band's own
  colour (navy on navy, gold on gold) and made them invisible.

## [0.3.3] - 2026-10-28

### Changed

- ` ```svg ` drawings are drawn inline instead of as images, so they can use
  the deck's colours: `currentColor` is the text colour, and `var(--text)`,
  `var(--text-muted)` and `var(--accent)` switch with dark and light. Only
  drawing elements are kept: scripts, `<style>`, links, `<foreignObject>`,
  images, animation, event handlers and external `url()` references are
  removed, and each drawing's ids are made its own. `![](drawing.svg)` is
  unchanged, an image as drawn.

## [0.3.2] - 2026-10-28

### Added

- Carousels for diagrams and charts as well as images: a list of Graphviz, D2,
  SVG or ECharts blocks is a gallery, and a carousel under `<!-- steps -->`.
  After `<!-- steps -->`, two or more images, diagrams or charts in a row are
  a carousel on their own, one per press, without writing them as a list.

### Changed

- `<!-- steps -->` reveals everything after it on the card, not just the next
  list: a list item by item, and a paragraph, quote, table or diagram as one
  press each, so a closing line no longer shows before the points it sums up.
  `<!-- steps: off -->` ends the steps early; what follows it shows from the
  start.

### Fixed

- On a site page, the header trail and the active layout button stay in the
  header's text colour instead of the accent, which could vanish into a header
  in the same colour (gold on gold). The current page is underlined instead.

## [0.3.1] - 2026-10-28

### Fixed

- The header's layout switch and Editor are exactly as tall as its icon buttons
  (32px) whatever the font, so they line up on every machine.
- No false "image(s) use relative paths" warning for images addressed from the
  site's root, such as the logo in Slidetake's own decks.
- The keys card's link to the docs works on embedded decks too: it points at
  slidetake.com/docs rather than the host site's /docs.

## [0.3.0] - 2026-10-27

### Added

- `npx slidetake deck.md`: Slidetake on your own computer. It serves the deck
  and its folder on localhost, so images next to the markdown load as they
  are; saving the file reloads the deck where you are, and typing in the
  browser's editor saves back to the file, so an AI agent can write the deck
  while you watch. A folder opens its `index.md`, `deck.md`, `slides.md` or
  `README.md`; `--port` and `--open` as expected. Needs Node 20 or later.
- `/features`, every feature on one line; `/showcase`, one deck that shows
  them all working, with blue, coral and violet versions of itself in share
  links; `/privacy`, what slidetake.com collects and which services a deck can
  reach. `/examples` still opens the showcase.
- A **Privacy & analytics** button on slidetake.com: Google Analytics stays on
  by default and can be turned off, which stops it and removes its cookies.
- The header's left side links Features, Showcase, Docs and GitHub.
- Camera messages (no camera found, waiting for permission) show inside the
  camera box.

### Changed

- Slidetake's own colour is seafoam, calmer than the earlier neon green, and
  dimmer in dark mode; the logo, favicon, icon and link preview match.
- The guide moves to `/docs` and reads step by step: get started, write,
  present, record, share. `/help` still opens it.
- The home deck covers OBS recording, camera moves, the special comments,
  colours and logo, and the three places Slidetake runs.
- Layouts are offered in alphabetical order, with keys 1–4 following it, and
  **path** is the default until you pick one; a deck no longer chooses.
- The header: name, then the links, then layouts, analytics, light/dark and
  Editor, all one height; the tagline is gone from it.
- A full-screen card is a 16:9 frame placed like any other slide, keeping the
  same margins in the window and when presenting.

### Fixed

- Editing a deck updates it as you type again. Since 0.2.3, re-reading the deck
  stopped at the camera check for full-screen cards, so no edit showed until
  the page was reloaded.
- D2 diagrams no longer sit on a black box in dark mode.
- Pie and donut labels no longer bleed in dark mode.
- A camera message keeps its look after going fullscreen and back.
- HTML in a heading no longer reaches a card's title or address.

## [0.2.4] - 2026-10-27

### Changed

- slidetake.com's header, left to right: the name and tagline (now *plain
  markdown → spatial deck → video, no timeline editing*), then layouts,
  **Docs**, **Editor**, GitHub and light/dark. **Docs** opens the guide and
  replaces the **?** button; **?** and **K** still show the keys.
- **Your copy →** moves from the header into the editor's toolbar.

## [0.2.3] - 2026-10-27

### Added

- A GitHub button beside light/dark on slidetake.com, linking to the
  repository. Embedded decks don't show it.

### Changed

- A full-screen card whose image leaves room beside it (a screenshot or photo
  narrower than 16:9) puts the image on the right and the heading and caption
  in that room, as a portrait card does, rather than over the image. Images
  close to 16:9 still fill the card with the text over them.
- A full-screen card is a 16:9 frame placed like every other slide, with the
  same margins in the window and when presenting, instead of filling the screen
  edge to edge (which left it touching the top and bottom, under the
  breadcrumbs).
- A full-screen card turns the camera off while it's on screen, unless the
  card has its own `<!-- camera: … -->`; **V** still brings the camera back,
  and the slides after it keep their camera as before.

### Fixed

- D2 diagrams sit on their card: the colour D2 paints behind a diagram is now
  the card's own, not the page's near-black.
- A camera layout picked with **V** shows the camera even on a slide whose
  `<!-- camera: … -->` turns it off; before, a size such as `24%` stayed hidden.

## [0.2.2] - 2026-10-27

### Changed

- A full-screen card (`<!-- view: full -->`) fits its image whole, with bars
  where its shape differs from the screen's, instead of cropping it to fill.
  A screenshot keeps every edge.

## [0.2.1] - 2026-10-27

### Fixed

- **K** (or **?**) again closes the keys card, as **O** returns from the map and
  **F** leaves fullscreen; before, only **Esc** closed it.

## [0.2.0] - 2026-10-27

### Added

- Themeable colours. Every colour comes from a few tokens, and two things can
  set them: `window.SLIDETAKE.colors` for a site embedding a deck (`accent`,
  `accentSoft`, `line`, `ring`, `header`, `headerText`, for both modes or under
  `light` / `dark`), and `accent:` in a deck's top block, one colour that
  Slidetake sets bright for dark mode and deep for light mode.
- A host's `header` colour is a band behind the deck's header, with
  `headerText` for the trail and buttons on it, so a deck can wear its site's
  header.
- Charts and D2 diagrams take the deck's colours: the accent leads the chart
  palette and tints D2's shapes, whatever it is.

### Changed

- Slidetake's own colour is terminal green (`#4ade80` on dark, `#15803d` on
  light), replacing gold: the logo, favicon, link preview and every default.
  Decks and sites that set their own colours are unaffected.

## [0.1.1] - 2026-10-26

### Added

- Plain markdown, richer cards: `<!-- steps -->` before a list reveals one item
  per press, and ` ```d2 ` and ` ```svg ` blocks join ` ```dot ` and
  ` ```echarts `. Charts and D2 diagrams use the deck's palette and redraw when
  the theme flips between dark and light.
- Image cards laid out by the image's shape: a phone or near-square screenshot
  sits beside the heading and caption, a wider image spans the card between
  them, and a 16:9 image fills the card with the text over it.
- A list of images is a gallery, and under `<!-- steps -->` a carousel that
  shows one image per press, captioned **1 / N**. Several images in one
  paragraph form a grid of up to four a row.
- A YouTube link alone on a line embeds the video (youtube-nocookie.com); the
  next press plays it and leaving the slide pauses it.
- `<!-- view: full -->` makes a card fill the whole screen.
- The first and last cards animate in on their own.
- `examples/`: a showcase deck of every feature, served at `/examples`, and the
  starter templates.
- Embeds open as a viewer: the host site's trail, layouts and light/dark in the
  header, no bottom bar. `?obs` brings back the camera and recording controls.

### Changed

- `type: slides` alone no longer forces the reveal.js parser; a deck without
  `---` or `--` separators is read by its headings.
- Published from GitHub Actions with npm provenance, linking the package to the
  commit and build that made it.

## [0.1.0] - 2026-10-25

First release on npm: `dist/slidetake.js` turns a markdown deck on any page into
a Slidetake deck (`window.SLIDETAKE = {markdown, …}`), and `dist/index.html` is
the whole app in one file.
