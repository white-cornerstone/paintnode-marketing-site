// Central content + config for the PaintNode marketing site.
// Pulled out of markup so copy can be edited in one place and the pages stay
// pre-rendered as static HTML (good for SEO).

export const site = {
  name: 'PaintNode',
  url: 'https://paintnode.com',
  ogImage: 'assets/social-preview.jpg',
  repo: 'https://github.com/white-cornerstone/paintnode',
  releases: 'https://github.com/white-cornerstone/paintnode/releases',
  releasesLatest: 'https://github.com/white-cornerstone/paintnode/releases/latest',
  releasesApi:
    'https://api.github.com/repos/white-cornerstone/paintnode/releases/latest',
  company: 'White Cornerstone Pty Ltd',
  license: 'GPL-3.0-or-later',
} as const;

export type Feature = {
  /** Screenshot asset used as a cropped background thumbnail. */
  shot: string;
  /** background-size */
  shotBs: string;
  /** background-position-x */
  shotPx: string;
  /** background-position-y */
  shotPy: string;
  title: string;
  body: string;
};

export const features: Feature[] = [
  {
    shot: 'assets/paintnode-editor.png',
    shotBs: '231.71%',
    shotPx: '20.82%',
    shotPy: '86.44%',
    title: 'Generate onto the canvas',
    body: 'Write a prompt and place the generated image directly on your canvas as a new layer — no downloads folder in between.',
  },
  {
    shot: 'assets/paintnode-editor.png',
    shotBs: '491.52%',
    shotPx: '73.53%',
    shotPy: '61.18%',
    title: 'Mask fill and replace',
    body: 'Paint a mask over any region and let the CLI fill or replace just that part of the image, non-destructively.',
  },
  {
    shot: 'assets/retouch-fragment.png',
    shotBs: '100%',
    shotPx: '0%',
    shotPy: '100%',
    title: 'Retouch in place',
    body: 'Fix a selected area — spot healing, cleanup, small edits — while the original document stays open and intact.',
  },
  {
    shot: 'assets/paintnode-editor.png',
    shotBs: '491.52%',
    shotPx: '99.07%',
    shotPy: '22.85%',
    title: 'Extract assets',
    body: 'Pull foreground objects and useful elements out of an image into standalone project files, ready to reuse.',
  },
  {
    shot: 'assets/provider-fragment.png',
    shotBs: '117.43%',
    shotPx: '32.79%',
    shotPy: '13.46%',
    title: 'Two CLIs, one project',
    body: 'Run Codex CLI and Antigravity on the same project in separate runs, with per-provider settings and per-run overrides.',
  },
  {
    shot: 'assets/paintnode-editor.png',
    shotBs: '491.52%',
    shotPx: '73.53%',
    shotPy: '47.65%',
    title: 'Layered, portable files',
    body: 'Everything lives in OpenRaster (.ora) documents you own — with PNG and PSD export paths when you need them.',
  },
];

export type Audience = { tag: string; title: string; body: string };

export const audiences: Audience[] = [
  {
    tag: 'CLI USERS',
    title: 'Codex CLI & Antigravity users',
    body: 'You already pay for and trust your CLI. PaintNode makes its image output land in an editable document instead of a folder of loose PNGs.',
  },
  {
    tag: 'MAKERS',
    title: 'Developers & designers',
    body: 'App mockups, product visuals, game assets, storyboards, marketing images — generated, retouched, and composed in one workspace.',
  },
  {
    tag: 'LOCAL-FIRST',
    title: 'People who own their files',
    body: 'No hosted AI image account, no cloud library. Local files, portable formats, and the CLI setup already on your machine.',
  },
];

export type TrustPoint = { title: string; body: string };

export const trustPoints: TrustPoint[] = [
  {
    title: 'GPL-3.0 source code',
    body: 'The full editor source is public. Read it, build it, contribute to it.',
  },
  {
    title: 'No hosted PaintNode model',
    body: 'AI work runs through your local CLIs — PaintNode never proxies your prompts or images through its own servers.',
  },
  {
    title: 'Signed & notarized builds',
    body: 'macOS releases are signed and notarized by White Cornerstone Pty Ltd.',
  },
  {
    title: 'Updates from GitHub Releases',
    body: 'The in-app updater verifies signed Tauri updater metadata published with every release.',
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'Does PaintNode have its own AI model or account?',
    a: 'No. There is no hosted PaintNode model and no extra API-key billing layer. PaintNode drives the AI CLIs already installed and logged in on your machine — you keep your existing subscription and limits.',
  },
  {
    q: 'Which AI CLIs are supported?',
    a: 'Codex CLI and Antigravity at launch, with provider settings and per-run overrides. Both can work on the same project in separate runs, through separate assets, tasks, and layers.',
  },
  {
    q: 'What file formats does it use?',
    a: 'Projects are layered OpenRaster (.ora) documents — an open, portable format. You can export to PNG and PSD, and macOS gets Quick Look thumbnails and previews for .ora files.',
  },
  {
    q: 'Is PaintNode free?',
    a: 'Yes. The source code is licensed under GPL-3.0-or-later and the app is free to download. The PaintNode name and brand assets are covered by a separate trademark policy.',
  },
  {
    q: 'What platforms are supported?',
    a: 'macOS 10.15+ today, with signed and notarized builds for both Apple Silicon and Intel. The app checks GitHub Releases for signed updates automatically. PaintNode is built on Tauri, which natively supports Windows and Linux — builds for other platforms are coming soon.',
  },
  {
    q: 'Is this a Photoshop replacement?',
    a: 'Not the goal. PaintNode focuses on making AI CLI output useful inside a practical editing workflow — layers, masks, selections, assets, project files, review, edit, export. MVP status: the editor surface and provider contracts are still evolving.',
  },
];
