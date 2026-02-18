# Online Docs Setup (VitePress + GitHub Pages)

This project includes a ready-to-use docs site configuration.

## Local Preview

From repository root:

```bash
npm install
npm run docs:dev
```

Open the local URL shown by VitePress.

## Build

```bash
npm run docs:build
npm run docs:preview
```

Build output:

- `Assets/HyperMegaPixel/POLocalization/.vitepress/dist`

## GitHub Pages Deploy

Workflow file:

- `.github/workflows/deploy-docs.yml`

It runs on push to `main` and deploys to GitHub Pages automatically.

Required repository setting:

1. GitHub repository -> `Settings` -> `Pages`.
2. Source: `GitHub Actions`.

## Notes

- Docs root is `Assets/HyperMegaPixel/POLocalization`.
- Home page is `Assets/HyperMegaPixel/POLocalization/index.md`.
- Base path for Pages is injected by workflow via `DOCS_BASE`.
