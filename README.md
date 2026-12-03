<div align="center">

# Group 02 · Netlify Clone

### A presentation that is deployed by the platform it presents

Coaching update of **4 December 2026**: eleven animated slides about our self-hosted deployment platform.

![Slides](https://img.shields.io/badge/slides-11-63d2c1?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML-CSS%20%2B%20JS-e34f26?style=for-the-badge&logo=html5&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.12.5-88ce02?style=for-the-badge&logo=greensock&logoColor=white)
![Build](https://img.shields.io/badge/build%20step-none-1f2937?style=for-the-badge)
![Offline](https://img.shields.io/badge/works-offline-0ea5e9?style=for-the-badge)

<img src="docs/preview.jpg" alt="Slide 2, From Git to live: the platform clones, builds and checks; version 1 stays live when version 2 fails" width="800">

</div>

> [!IMPORTANT]
> **This is a copy.** The presentation comes from our team's project repository,
> `howest-ti-sep/group-02-netlify-clone` (private), where we build it for a **school assignment** at Howest.
> This public copy was made on 3 December 2026 so that our platform has a repository to clone and deploy.
> It contains only the presentation, not the source code of the platform.
>
> **Team (Group 02):** [@jonas-lesage](https://github.com/jonas-lesage) ·
> [@LeventGov](https://github.com/LeventGov) · [@SeasonThapa](https://github.com/SeasonThapa) ·
> [@victoria-ghoos](https://github.com/victoria-ghoos)

---

## Contents

- [What is this?](#what-is-this)
- [Team](#team)
- [The slides](#the-slides)
- [The platform in one picture](#the-platform-in-one-picture)
- [Quick start](#quick-start)
- [Deploy it on our platform](#deploy-it-on-our-platform)
- [Controls](#controls)
- [Project structure](#project-structure)
- [Credits and licenses](#credits-and-licenses)

## What is this?

Our group builds a **self-hosted Netlify clone**: you give it the URL of a Git repository, it builds the site in a
locked-down container and puts it live on its own subdomain.

This repository holds our coaching presentation as a plain static website. That makes it two things at once:

| | |
| --- | --- |
| **The talk** | What the platform does, how it works, what changed since 27 November and our bachelor thesis questions |
| **The demo** | A public repository that our platform clones and deploys, so the slides are served by the product they describe |

## Team

<table>
  <tr>
    <td width="50%"><a href="https://github.com/jonas-lesage"><img src="https://www.gitskins.com/api/section/hero?username=jonas-lesage&theme=github-dark&style=aura" alt="Jonas Lesage on GitHub" width="100%"></a></td>
    <td width="50%"><a href="https://github.com/LeventGov"><img src="https://www.gitskins.com/api/section/hero?username=LeventGov&theme=github-dark&style=aura" alt="Levent Govaerts on GitHub" width="100%"></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/SeasonThapa"><img src="https://www.gitskins.com/api/section/hero?username=SeasonThapa&theme=github-dark&style=aura" alt="Season Thapa on GitHub" width="100%"></a></td>
    <td width="50%"><a href="https://github.com/victoria-ghoos"><img src="https://www.gitskins.com/api/section/hero?username=victoria-ghoos&theme=github-dark&style=aura" alt="Victoria Ghoos on GitHub" width="100%"></a></td>
  </tr>
</table>

| Member | GitHub | Bachelor thesis question |
| --- | --- | --- |
| **Jonas Lesage** | [@jonas-lesage](https://github.com/jonas-lesage) | **Build isolation:** what stops hostile builds? |
| **Levent Govaerts** | [@LeventGov](https://github.com/LeventGov) | **Modular monolith:** can the boundaries hold in one process? |
| **Season Thapa** | [@SeasonThapa](https://github.com/SeasonThapa) | **Queue:** does a deployment run once and never get lost? |
| **Victoria Ghoos** | [@victoria-ghoos](https://github.com/victoria-ghoos) | **Live switch:** can we switch versions without errors? |

## The slides

| # | Slide | The point |
| :-: | --- | --- |
| 1 | What is Netlify? | A push becomes a website on an address; our version does this on one machine |
| 2 | From Git to live | Clone, build, check: a failing version never replaces the live one |
| 3 | One switch, never half a site | Each version gets its own folder; the route changes in one step |
| 4 | Gradual shifting, later | The MVP switches all at once; gradual shifting is a *Could* and is not built |
| 5 | The URL is known before the build | A project has its address from the start, and the build receives it as `URL` |
| 6 | The request does not wait | A queue in PostgreSQL: the API answers `202` while a worker builds |
| 7 | We check our own code | `lint`, `build-and-test`, `adapter-tests` and `system-test` guard `main` |
| 8 | Since 27 November | The loose parts now work together: a website goes live |
| 9 | A hostile build stays in its box | No root, no Docker socket, limits on processes, CPU, memory and time |
| 10 | Bachelor thesis | One pipeline, four questions |
| 11 | Thank you | Questions |

## The platform in one picture

```mermaid
flowchart TD
    A([Git repository]) -->|deploy request| B[API]
    B -->|202 Accepted| C[(PostgreSQL queue)]
    C --> D[Worker]
    D --> E[Isolated build container]
    E --> F{Ready?}
    F -->|yes| G[Caddy switches the route]
    F -->|no| H[Previous version stays live]
    G --> I([name.platform.localhost])
```

**Stack:** a .NET modular monolith, PostgreSQL 17, Docker build containers and Caddy as the proxy.

## Quick start

No install, no build. Clone and open `index.html` in a browser:

```bash
git clone https://github.com/LeventGov/group-02-presentation.git
cd group-02-presentation
```

Everything the deck needs, including the animation library and the fonts, is inside this folder.

## Deploy it on our platform

> [!NOTE]
> This needs the group's platform running locally. Its source is in a private team repository.
> There is no dashboard yet, so the Git URL goes to the HTTP API.

1. Start the platform and check that `http://platform.localhost/healthz` answers `Healthy`.
2. On that page, open the browser console (<kbd>F12</kbd>) and run:

```js
const post = (url, body) => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: body && JSON.stringify(body)
}).then(r => r.json());

const project = await post('/api/projects', {
  name: 'presentation',
  repositoryUrl: 'https://github.com/LeventGov/group-02-presentation'
});
const { id } = await post(`/api/projects/${project.id}/deployments`);

let deployment;
do {
  await new Promise(done => setTimeout(done, 1000));
  deployment = await fetch(`/api/deployments/${id}`).then(r => r.json());
} while (!['succeeded', 'failed'].includes(deployment.status));

console.log(deployment.status, project.url);
```

3. On `succeeded`, wait a second or two and open the printed URL. On `failed`, `deployment.log` tells why.

Because `index.html` is in the root, the project needs no build command and no output directory.

## Controls

| Key | Action |
| --- | --- |
| <kbd>→</kbd> / <kbd>Page Down</kbd> | Next slide |
| <kbd>←</kbd> / <kbd>Page Up</kbd> | Previous slide |
| <kbd>Space</kbd> | Pause or play |
| <kbd>R</kbd> | Replay the current slide |
| <kbd>C</kbd> | Cinema mode: the slides advance by themselves |
| <kbd>A</kbd> | Animations on or off |
| <kbd>Home</kbd> / <kbd>End</kbd> | First or last slide |

## Project structure

```text
.
├── index.html          # the eleven slides
├── assets/
│   ├── css/            # shared style and one file per slide where needed
│   ├── js/             # slide engine, slide animations, mascot, GSAP
│   └── fonts/          # Inter and JetBrains Mono, with their licenses
└── docs/
    └── preview.jpg     # image in this README
```

## Credits and licenses

| Component | License |
| --- | --- |
| [GSAP 3.12.5](https://gsap.com) | [GreenSock standard license](https://gsap.com/standard-license) |
| [Inter](https://github.com/rsms/inter) | [SIL Open Font License](assets/fonts/OFL-Inter.txt) |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | [SIL Open Font License](assets/fonts/OFL-JetBrainsMono.txt) |

The team cards are generated live by [GitSkins](https://www.gitskins.com/) from public GitHub profile data.

<div align="center">

---

Made by **Group 02**: Jonas · Levent · Season · Victoria

</div>
