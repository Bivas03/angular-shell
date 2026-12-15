# Angular shell

A basic Angular application that lazy-loads a React feature installed as an npm library. Companion repository: [react-ui](https://github.com/Bivas03/react-ui).

## Prerequisites

- Install Git and Node.js **22.24.0**, including npm. This is the version used by CI and recorded in `.nvmrc`.
- Confirm `git --version`, `node --version`, and `npm --version` work in your terminal.
- No global Angular CLI installation, npm login, environment variables, or `.env` file is required.

## Run from a fresh clone

```sh
git clone https://github.com/Bivas03/angular-shell.git
cd angular-shell
npm ci
npm start
```

Keep the terminal running and open http://127.0.0.1:4200. Use **React feature**, increment the counter, and watch Angular receive callbacks. Navigate to Overview and return to verify the counter resets after unmounting. Press Ctrl+C to stop the server.

**You only need this repository to run the complete Angular + React application.** `npm ci` installs the React library from public npm automatically. You do not need to clone or start the React repository, and port 4201 does not need to be running.

On Windows PowerShell, if `npm.ps1` is blocked by execution policy, use `npm.cmd` in place of `npm` and `npx.cmd` in place of `npx`. Install Node on your own machine; the original author's workspace-local `.tools` directory is not part of this repository. If port 4200 is already in use, stop the other server or use `npm start -- --port 4300` and open that port instead.

## Code entry points

| File | Role |
| --- | --- |
| `src/index.html` | Contains the `<app-root>` element. |
| `src/main.ts` | Bootstraps Angular and configures `/` and `/react`. |
| `src/app/app.ts` | Shared navigation and `<router-outlet>`. |
| `src/app/home.ts` | Overview page. |
| `src/app/react-page.ts` | Imports `mount` from the React package, renders it in a container, and unmounts it on navigation. |

## Architecture

- Angular CLI owns navigation, layout, lazy route loading, and application builds.
- React is built with Vite library mode in its own repository.
- The wrapper at `src/app/react-page.ts` imports `mount`, passes a callback to an Angular signal, and calls `unmount` in `ngOnDestroy`.
- React styles are contained in a shadow root. React and React DOM are explicit dependencies of the shell.
- This is build-time package integration. Deploying a new React package does not update the shell until its dependency is upgraded and the shell is rebuilt and redeployed.

## React package

The shell installs the public npm package [`@bivas03/react-ui`](https://www.npmjs.com/package/@bivas03/react-ui), pinned to version `0.1.0`. A fresh clone only needs `npm ci`; no sibling checkout or npm login is required.

The current install command is:

```sh
npm install --save-exact @bivas03/react-ui@0.1.0
npm run build
```

For an upgrade, replace `0.1.0` with a newly published version, run the validation commands below, and commit both package.json and package-lock.json. Restart the development server after changing the dependency. React source changes in a separate checkout are not automatically reflected in this shell.

For local verification before publishing a new release, follow the [React repository's local package instructions](https://github.com/Bivas03/react-ui#local-package-verification). This installs a snapshot; it does not watch the React source. Restore the registry dependency with `npm install --save-exact @bivas03/react-ui@0.1.0` after testing; use the current published version if it has changed. Do not commit a dependency on a file that only exists on your computer.

## Validation

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser test verifies React rendering, callbacks into Angular, reset, navigation cleanup, direct route reload, browser errors, and mobile overflow. Playwright starts the Angular development server automatically. On Linux CI use `npx playwright install --with-deps chromium`.

Run browser tests on the default port 4200. No React development server is required. GitHub Actions runs a fresh `npm ci`, the type check, production build, and browser test for pushes and pull requests.

## Deployment

`npm run build` creates static output in `dist/angular-shell/browser`. Host that directory with an SPA fallback to `index.html` so direct visits to `/react` work. The repository includes CI validation, not production hosting or automatic deployment.
