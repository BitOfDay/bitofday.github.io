# bitofday.github.io

BitOfDay is an indie studio site for small, privacy-first everyday apps. No ads, and we don't sell data. The site is static HTML and CSS for GitHub Pages. Nunito is self-hosted from `assets/fonts` under the SIL Open Font License (`assets/fonts/OFL.txt`). There are no analytics or ad scripts.

The homepage, Close Call, and Stashfold use a CSS 3D material layer (raised surfaces, soft shadows, and pressable buttons). `depth.js` tilts those featured scenes toward a fine pointer. It makes no network requests, and it does nothing when the visitor prefers reduced motion or has no fine pointer. Privacy Policy, Terms, and the 404 page stay flat so they stay easy to read.

Stashfold is the homepage flagship. Close Call is the next section. Both are tabs in the header, and each tab opens that product's full feature page.

## Stashfold

Stashfold is a Chromium extension that saves groups of tabs by project. A saved project is a stash. Version 2.0.2, linked from the site, keeps a browser tab group's name and color in step with the stash, and can open a PC or Mac folder as an HTML workspace tab using the browser's own folder prompt. Free is 5 stashes plus 1 read-only folder preview. Pro is $7 once, through ExtensionPay, for unlimited stashes and folder workspaces with read, edit, create, rename, and delete. The download points at the v2.0.2 release: [https://github.com/BitOfDay/stashfold/releases/tag/v2.0.2](https://github.com/BitOfDay/stashfold/releases/tag/v2.0.2). Pages:

- [Stashfold](https://bitofday.com/stashfold/)
- [Privacy Policy](https://bitofday.com/stashfold/privacy/) — public URL for the Chrome Web Store
- [Terms of Use](https://bitofday.com/stashfold/terms/)
- [Brand](https://bitofday.com/stashfold/brand/)

The store button is a “Coming soon” state. To point it at a listing, search this repo for `CHROME WEB STORE CTA` and follow the comment in `stashfold/index.html`. Update both the hero and the install section.

### Palette

Taken from the extension UI, so the site and the popup match. Primary `#1F4F4A`, deep `#163B37`, accent mist `#9ED9D1`. Light paper `#FBF8F2` on canvas `#F3F0E8`, ink `#1C1915`, muted `#5C564C`. Dark canvas `#141311`, dark paper `#1E1C19`, dark ink `#F4F0E7`. In dark mode the mist carries buttons and links. Full swatches and contrast notes are on the brand page.

### Logo

The mark is one ribbon folded twice, with the middle run in mist. It is an original mark: not a browser tab, a document, or a stack of windows.

- `assets/stashfold/logo-mark.svg` — mark
- `assets/stashfold/logo-lockup.svg` — mark plus wordmark (Inter SemiBold; “fold” in primary)
- `assets/stashfold/icon16.png`, `icon32.png`, `icon48.png`, `icon128.png` — store and extension sizes
- `assets/stashfold/og.png` — 1200×630 share image
- `assets/stashfold/tile-440x280.png` — Chrome Web Store promo tile

Leave clear space of about one ribbon-stroke around the mark. Don't stretch it, recolor the mist bar outside this palette, or redraw it as a tab. On this site, headings stay in Nunito so Stashfold sits with the rest of BitOfDay. Use the SVG lockup when the logo is used on its own. The popup header still draws a small two-bar glyph in the same teal; this mark is the one for the site and the store.
