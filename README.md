# Angular shell

A basic Angular application that lazy-loads a React feature installed as an npm library. Companion repository: [react-ui](https://github.com/Bivas03/react-ui).

## Start

Use Node.js 22.24.0 or a compatible newer version (see `.nvmrc`).

```sh
npm ci
npm start
```

Open http://127.0.0.1:4200. Use **React feature**, increment the counter, and watch Angular receive callbacks. Navigate to Overview and return to verify the counter resets after unmounting.

## Architecture

- Angular CLI owns navigation, layout, lazy route loading, and application builds.
- React is built with Vite library mode in its own repository.
- The wrapper at `src/app/react-page.ts` imports `mount`, passes a callback to an Angular signal, and calls `unmount` in `ngOnDestroy`.
- React styles are contained in a shadow root. React and React DOM are explicit dependencies of the shell.
- This is build-time package integration. Deploying a new React package does not update the shell until its dependency is upgraded and the shell is rebuilt and redeployed.

## React package

The shell installs the public npm package [`@bivas03/react-ui`](https://www.npmjs.com/package/@bivas03/react-ui), pinned to version `0.1.0`. A fresh clone only needs `npm ci`; no sibling checkout or npm login is required.

To adopt a later release, install its explicit version, test, and redeploy the shell:

```sh
npm install --save-exact @bivas03/react-ui@0.1.0
npm run build
```

Commit both package.json and package-lock.json after upgrading.

For local verification before publishing a new release, run `npm pack` in the React repository and install its generated `.tgz` using `npm install <path-to-archive>`. This installs a snapshot; it does not watch the React source. Restore the registry dependency and lockfile before committing the shell.

## Validation

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser test verifies React rendering, callbacks into Angular, reset, navigation cleanup, direct route reload, browser errors, and mobile overflow. Playwright starts the Angular development server automatically. On Linux CI use `npx playwright install --with-deps chromium`.

## Deployment

`npm run build` creates static output in `dist/angular-shell/browser`. Host that directory with an SPA fallback to `index.html` so direct visits to `/react` work. The repository includes CI validation, not production hosting or automatic deployment.
