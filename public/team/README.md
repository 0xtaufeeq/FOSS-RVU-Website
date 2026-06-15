# Team photos

Each member currently has a generated **placeholder** SVG in this folder
(e.g. `taufeeq-riyaz.svg`).

## Swapping in a real photo

1. Drop the real image into this folder. A square-ish portrait works best
   (the card crops to a 4:5 ratio). JPG, PNG or WebP are all fine.
2. Name it after the member's slug, e.g. `taufeeq-riyaz.jpg`.
3. Open `src/lib/team.ts` and update that member's `image` extension — or
   change the shared `.map(...)` at the bottom from `.svg` to your format if
   you replace them all at once.

No code changes are needed beyond the file extension.
