# How to update this site

No dashboard, no login, no database. The site is a folder of files.
Change a file, push it, and the site rebuilds itself in about 30 seconds.

---

## Adding images to a project

1. Open `public/images/` and find the project folder, e.g. `kamin-science-center/`.
2. Drop your images in. Name them plainly: `wayfinding-01.jpg`, `logo-01.jpg`.
3. Open the matching file in `src/content/projects/`, e.g. `kamin-science-center.md`.
4. Find the section you want, and add a line under `images:`

```yaml
  - title: Environmental
    roles: [Art Direction, Graphic Design]
    images:
      - src: /images/kamin-science-center/wayfinding-01.jpg
        alt: Entrance signage at the main doors
      - src: /images/kamin-science-center/wayfinding-02.jpg
        alt: Directional sign in the atrium
        width: full
```

`alt` describes the image for screen readers and search engines — one short
sentence, always worth writing.

`width: full` makes that one image run the full width of the screen, breaking
out of the column. Use it rarely. One per project at most, on your strongest
shot. It stops working as a move if everything does it.

## Setting the cover image

The cover is what shows on the home page and at the top of the project page.

```yaml
cover: /images/kamin-science-center/cover.jpg
coverAlt: New exterior signage at the entrance
```

## Adding a video

Only the YouTube ID is needed — the part after `v=` or after `youtu.be/`.
From `https://youtu.be/RmrNW8FloJ0?si=xxxx` the ID is `RmrNW8FloJ0`.

```yaml
  - title: Film
    roles: [Art Direction, Editing]
    videos:
      - id: RmrNW8FloJ0
        title: Ignite Your Curiosity
```

Videos don't load until someone clicks them, so having a lot of them on a page
costs nothing in speed.

## Adding a whole new project

Copy any file in `src/content/projects/`, rename it (the filename becomes the
web address — `foo-bar.md` becomes `/work/foo-bar/`), and edit the contents.
Set `order:` to decide where it sits on the home page. Lower numbers first.

To hide a project without deleting it, add `draft: true`.

## Changing the typeface

One place only — the top of `src/styles/global.css`. Put the `.woff2` files in
`public/fonts/`, replace the `@import` line with a `@font-face` block, and
change `--font-serif`. Nothing else in the site names a font.

## Changing colours

Also `src/styles/global.css`, in `:root`. `--paper` is the background,
`--ink` is the text. There's a dark-mode block near the bottom you can
delete if you'd rather the site always stay light.

---

## Publishing

If the repo is connected to Cloudflare Pages, pushing to GitHub is all it
takes. The site rebuilds on its own.

To check your work before pushing:

```
npm install     # first time only
npm run dev     # then open http://localhost:4321
```

Nothing you do locally touches the live site until you push.
