# keybeomm.github.io

Portfolio of Gibeom Kim, built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Where to edit

| What | File |
|---|---|
| Intro, research interests, skills, links, news | `src/data/profile.ts` |
| Projects (one file per project, sorted by `order`) | `src/content/projects/*.md` |
| CV (not published while the file name starts with `_`) | `src/pages/_cv.astro` |
| Colours and fonts | `src/styles/global.css` |

### Add a project

Copy any file in `src/content/projects/`, change the front matter, and write the details below it.
Set `draft: true` to hide a project without deleting it.

### Add images or video

- Put images or GIFs in `public/projects/` and set `image: /projects/<file>` in the project's front matter.
- For YouTube, set `video: https://www.youtube.com/embed/<id>`.

### Publish the CV

Rename `src/pages/_cv.astro` to `src/pages/cv.astro`, then add `{ name: 'CV', url: '/cv/' }` to `links` in `src/data/profile.ts`.

## Run locally

```bash
npm install
npm run dev
```

The blog lives in a separate repository and is served at `/blog/`.
