# Heitor Folim | Software Engineer

[View the live portfolio](https://heitor-folim.vercel.app)

My personal portfolio covers full-stack web development, language models, retrieval-augmented generation (RAG), and workflow automation. It includes selected work at D&C Technology, a public service assistant, and my undergraduate research on knee X-rays.

## Explore the terminal

Click a shortcut or type a command and press Enter. Both languages work regardless of the selected interface language. Use ↑ and ↓ to browse command history.

| English | Português | Section |
| --- | --- | --- |
| `home` | `inicio` | Introduction |
| `about` | `sobre` | Background and languages |
| `experience` | `experiencia` | Professional experience |
| `education` | `formacao` | Degree and undergraduate thesis |
| `projects` | `projetos` | Selected projects |
| `stack` | `stack` | Tools and technologies |
| `contact` | `contato` | Contact links |
| `help` | `ajuda` | Terminal instructions |

The interface defaults to English. The PT/EN switch saves the language preference locally. Commands only navigate the portfolio and never run shell commands.

## Run locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/Folym/portfolio.git
cd portfolio
npm ci
npm run dev
```

Run `npm run build` to type-check the project and generate the static site in `dist/`. Use `npm run preview` to serve that build locally.

## Project structure

| Directory | Purpose |
| --- | --- |
| [src/app](./src/app) | React application, navigation state and language selection |
| [src/components](./src/components) | Clock and SVG trefoil knot |
| [src/content](./src/content) | Portuguese profile, shared contact details and English copy |
| [src/terminal](./src/terminal) | Commands, aliases and page labels |
| [src/games](./src/games) | One folder per game with separate rules and React dialogs |
| [src/styles](./src/styles) | Global theme and responsive layout |
| [tests](./tests) | Game logic and bilingual command tests |

Run `npm test` to execute the test suite with Node.js. Keep new features in their own directories under `src/` and mirror the feature names under `tests/`.

This repository contains the portfolio itself. Professional projects are described at a high level, with no client source code included.
