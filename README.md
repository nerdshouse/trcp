# Writual

Formerly The Right Click Projects.

Two-page static site built with [Astro](https://astro.build).

- `/` Home
- `/work` Case studies

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Edit it

All copy, numbers and the booking link live in `src/data/site.ts`.

- `site.email`: shown in the footer and used by the enquiry form.
- `site.bookingUrl`: the calendar link shown after the enquiry form is completed.
- `site.enquiry`: where the form sends its answers. With no endpoint set, it opens the visitor's email app with the answers filled in. Add a Formspree or Web3Forms endpoint to receive them directly.
- `site.availability`: the "Fully booked through…" line, shown in the hero and the closing section.

The founder letter is in `src/pages/index.astro`. The logo is `public/writual-logo.svg`, taken from the brand book.
