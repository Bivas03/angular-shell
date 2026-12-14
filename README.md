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

## Initial package / npm release

The initial build uses `vendor/bivas03-react-ui-0.1.0.tgz`, a real npm archive built from the companion React repository. It is committed so a fresh clone and CI work before the first npm publication. No sibling checkout is required.

The name `@bivas03/react-ui` is provisional until npm account ownership is verified. Once the package has been published, replace the archive dependency:

```sh
npm install --save-exact @bivas03/react-ui@0.1.0
npm run build
```

Commit package.json and package-lock.json. After switching, the vendor archive can be removed. If your npm scope differs, update the package name, the wrapper import, the displayed package name in `src/app/home.ts`, and these instructions. Public npm installs need no token.

For later upgrades, install the new explicit version, test, and redeploy the shell. To test locally without npm publishing, copy a newly packed archive into `vendor/` and install it using `npm install ./vendor/<filename>.tgz`.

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
