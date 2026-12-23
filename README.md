# JBA Ventures website

**Live site:** https://jbaventures.app

Marketing website for a canopy and awning company in Charlotte, NC, with an interactive design tool that draws a canopy on a building as you choose it.

> A portfolio project by Alfred Cortez, not a real business. Built with help from Claude, an AI assistant. I set the requirements and design direction, supplied the job photos, set up the hosting, domain and email, and tested each page.

Built with Next.js (App Router), React and plain CSS. Every page is prebuilt as plain HTML and hosted on Cloudflare.

## Highlights

- **Design tool** (`components/DesignStudio.jsx`): the drawing is made of React components that return SVG, and it redraws from one state object.
- **Shareable links**: `/design?building=warehouses&type=Fabric` opens the tool with those choices, and a finished design carries over to the quote form.
- **Service map** (`components/ServiceMap.jsx`): cities are placed from real coordinates, and the map sends no JavaScript to the browser.
- **Data kept apart from display**: text, photos and colors live in `data/`. Adding a project takes one new entry.
- **Accessible**: real form controls, keyboard support, focus styles, text alternatives and reduced-motion support.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # checks the design tool's rules
npm run build   # writes the finished site to /out
```

## Quote form

The form sends requests through Web3Forms. Its access key is set as the `NEXT_PUBLIC_WEB3FORMS_KEY` build variable in Cloudflare (or in `.env.local` when running locally). Without a key, the form writes out the request for the visitor to email. A hidden spam trap filters out bots.

## Hosting

Cloudflare Workers serves the `out` folder (`wrangler.jsonc`), rebuilding on every push to `main`. The customer portal is a separate project: [jba-portal](https://github.com/AlfredCortez/jba-portal), live at https://portal.jbaventures.app

## Folders

| Folder | What is in it |
| --- | --- |
| `app/` | One folder per page, plus the shared layout and styles |
| `components/` | Reusable pieces of the interface |
| `components/scene/` | The building and canopy drawings |
| `data/` | Text, photos, colors, cities and map shapes |
| `lib/` | Design tool rules and their tests |
| `public/photos/` | Job photos |
