# TiMN landing page

React + TypeScript + plain CSS (Vite), built from the TiMN Figma file: desktop 1440, mobile 390 and the mobile menu.

Requires Node 20 or newer (tested on 20.11 and 22.9).

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
```

## How sizes work

CSS uses the exact px values from Figma; `postcss-pxtorem` compiles them to rem.

- 1440px and up: the desktop frame, centred
- 1200–1439px: the desktop frame scaled down as a whole
- below 1200px: the mobile frame scaled to the screen width

Text and links live in `src/content.ts`.

## Fonts

Satoshi loads from Fontshare. Montserrat, Work Sans and Inter are bundled.

## Open points in the design

- The section between the companies and the form is empty; kept as an empty block (`.blank`).
- Only the first FAQ answer exists. The other three are marked as placeholders.
- The mobile frame has no contact form or footer. Both follow the spacing of the other mobile sections.
- The mobile frame shows three of the six services, and so does the page.
- "Full Branding" and "Strategic Planning" have empty icon boxes on desktop.
- "Georiga" in the footer address is spelled as in the design.
- Social links point to `#`; the form is not connected to a backend.
- `work-*.webp` and the Nespola, Fahrly, Palitra and Joma logos are captures; replace them with the original exports.
