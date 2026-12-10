# keybeomm.github.io

Portfolio of Gibeom Kim, built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Where to edit

| What | File |
|---|---|
| Name, tagline, links, careers, skills | `src/data/profile.ts` |
| Projects (one file per project, sorted by `order`) | `src/content/projects/*.md` |
| CV (not published while the file name starts with `_`) | `src/pages/_cv.astro` |
| Colours and fonts | `src/styles/global.css` |

### Add a project

Copy any file in `src/content/projects/`, change the front matter, and write the details below it.
Set `draft: true` to hide a project without deleting it.

### Add photos and videos

Put files in `public/projects/`, then set these in the project's front matter (each file already has commented examples):

- `cover`: the tile on the home page and the top of the project page. A short muted `.mp4` loop or a `.gif` works best.
- `video`: the main video on the project page. A `.mp4` path or a YouTube embed URL (`https://www.youtube.com/embed/<id>`).
- `gallery`: extra photos shown on the project page.

Keep text short: `highlights` takes up to three one-line points.

### Publish the CV

Rename `src/pages/_cv.astro` to `src/pages/cv.astro`, then add `{ name: 'CV', url: '/cv/' }` to `links` in `src/data/profile.ts`.

## Run locally

```bash
npm install
npm run dev
```

The blog lives in a separate repository and is served at `/blog/`.
