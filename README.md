# TsqrSupport

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.9.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

The end-to-end (e2e) tests use Playwright and `playwright-bdd` (Gherkin features in `e2e/features`, steps in `e2e/steps`).

1. Start the Docker stack with `support-ui`, the gateway and `tsqr-support`.
2. Install the browser one time:

```bash
npx playwright install chromium
```

3. Set `TSQR_SUPPORT_UI_URL` to the address of the support UI. The default is `http://localhost:4200`.
4. Run the tests:

```bash
npm run test:e2e
```

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
