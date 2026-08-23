# ICEPHSS’25

Official conference website for the **International Conference on Evolving Perspectives in Humanities and Social Sciences: Theory, Practice and Transformation (ICEPHSS’25)**, held at KARE from **20–22 February 2025**.

The repository contains the static conference information site, including event details, call for papers, programme information, speakers, registration information, guidelines, venue details, and downloadable conference documents. Because the event has concluded, this repository should be treated as an **archived event website** unless the organizers decide to adapt it for a future edition.

## Technology

The site is built with [Next.js](https://nextjs.org/), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), and [Tailwind CSS](https://tailwindcss.com/). The application uses the Next.js App Router and keeps conference content in route and component files under `src/`.

## Local development

Install Node.js 20 or newer, then install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser. The production build can be checked locally with:

```bash
npm run check
npm run build
npm run start
```

The `check` command runs the TypeScript compiler without emitting files. The `build` command creates the production bundle, and `start` serves that bundle locally.

## Project structure

| Path | Purpose |
|---|---|
| `src/app/` | Conference pages and shared application layout |
| `src/components/` | Reusable navigation, hero, content, venue, speaker, and UI components |
| `public/` | Public documents and static assets |
| `CNAME` | Custom domain configuration for GitHub Pages, if that deployment is used |

## Deployment

The project can be deployed to a Next.js-compatible host such as Vercel or another Node.js service. If deploying as a static site, confirm that the chosen host supports the project’s Next.js configuration and routing requirements before enabling static export. The included `CNAME` file is only relevant when the repository is connected to a GitHub Pages deployment.

## Content ownership

Conference dates, names, affiliations, programme details, documents, logos, and photographs should be reviewed by the ICEPHSS/KARE organizing team before reuse or modification. The repository intentionally does not claim ownership of third-party marks or materials that may appear in the conference content.

## Security

Please read [SECURITY.md](SECURITY.md) before reporting a vulnerability. Do not include credentials, private personal information, or exploit details in a public issue.

## License

The original website source code in this repository is released under the [MIT License](LICENSE). Conference documents, photographs, logos, names, institutional marks, and third-party materials may have separate rights and are not automatically covered by the source-code license. See [CONTENT-NOTICE.md](CONTENT-NOTICE.md) for the scope distinction.

## Acknowledgements

This site was prepared for the ICEPHSS’25 internal conference programme at KARE. The repository has been cleaned for maintainability and publication; it is not an endorsement of any third-party framework, hosting provider, or generated template.
