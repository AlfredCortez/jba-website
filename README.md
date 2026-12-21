# JBA Ventures website

Marketing site for an awning and canopy company in Charlotte, NC, with an interactive design tool that draws a canopy on a building as you choose it.

Built with Next.js (App Router), React and plain CSS. Every page is prebuilt as HTML, so it can be hosted for free on any static host.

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

Copy `.env.example` to `.env.local` and add a free access key from web3forms.com. Without a key, the form writes out the request for the visitor to email.

## Folders

| Folder | What is in it |
| --- | --- |
| `app/` | One folder per page, plus the shared layout and styles |
| `components/` | Reusable pieces of the interface |
| `components/scene/` | The building and canopy drawings |
| `data/` | Text, photos, colors, cities and map shapes |
| `lib/` | Design tool rules and their tests |
| `public/photos/` | Job photos |
