# LiveTerm — Brian Yip

A terminal-styled personal site, live at [terminal.brianyip.dev](https://terminal.brianyip.dev). Built with React, Vite, and Tailwind CSS.

## Getting Started

Requires Node.js 20.19+ (22 recommended).

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Commands

Type `help` in the terminal for the full list, or `man <command>` for a one-line description of any command.

| Command | Description |
|---------|-------------|
| `about` / `whois` | Bio (long / one-line) |
| `experience` | Work experience |
| `skills` | Technical skills |
| `projects` | Side projects |
| `education` | Education background |
| `uses` | Tools and tech I use |
| `contact` | Contact info with clickable links |
| `sumfetch` / `neofetch` | System-style summary with ASCII art |
| `resume` / `portfolio` / `github` / `linkedin` / `email` / `repo` | Open the corresponding link |
| `theme` / `theme <name>` | List themes / switch theme |
| `weather <city>` | Show the weather (via wttr.in) |
| `google <query>` / `duckduckgo <query>` | Web search |
| `history` | Commands entered this session |
| `clear` | Clear the terminal |

Plus the usual shell gags: `ls`, `cd`, `pwd`, `echo`, `date`, `sudo`, `vim`, `cowsay`, `fortune`, `sl`, `matrix`, and more.

**Keys:** `Tab` completes commands (and lists matches when ambiguous), `↑`/`↓` recall previous commands (saved across visits), `Ctrl+L` clears, `Ctrl+C` cancels the current line.

**Links:** add `?cmd=<command>` to run a command on load, e.g. [`?cmd=projects`](https://terminal.brianyip.dev/?cmd=projects) or `?cmd=theme+nord`. Only commands that just print output are allowed (see `src/utils/deepLink.ts`).

## Customization

- **`config.json`:** name, social links, email, prompt (`ps1_*`), URLs, and default colors.
- **`themes.json`:** 9 built-in themes (default, gruvbox, dracula, Nord, Monokai, Mocha, Solarized, OneDark, Paraiso). The selected theme persists in localStorage.
- **Commands:** add an exported async function in `src/utils/bin/commands.ts`. It's picked up automatically by `help`, `man`, and tab completion. Add a description to the `descriptions` map for `man`.
- **Banner:** edit `banner` in `src/utils/bin/commands.ts`.

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Type-check with `tsc` |
| `npm run lint` / `lint:fix` | ESLint (Airbnb + Prettier) |
| `npm run format` | Prettier |
| `npm test` | Vitest test suite |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, type-checks, tests, builds, and publishes `dist/` to GitHub Pages. The custom domain comes from `public/CNAME`.

### Docker

```bash
docker compose up
```

Runs the dev server on [http://localhost:5173](http://localhost:5173) with `src/` mounted for live reload.

## Credit

Based on [LiveTerm](https://github.com/Cveinnt/LiveTerm) by Cveinnt, which was based on [Terminal](https://github.com/m4tt72/terminal) by M4TT72.
