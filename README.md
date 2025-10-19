# CRUD App (React + Redux + Vite)

A small user-management CRUD app scaffolded with Vite, React, Redux Toolkit and React Router.

This README provides the most common commands to run and build the project.

## Quick Start

Requirements
- Node.js (>=16) and npm/yarn/pnpm installed

Install dependencies

```bash
npm install
```

Run locally (development)

```bash
npm run dev
```

Build for production

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

Lint the project

```bash
npm run lint
```


## Project Structure

```
crud app/
  public/
  src/
    components/
      Create.jsx
      Home.jsx
      Update.jsx
      NotFound.jsx
    redux/
      UserReducer.js
    store/
      store.js
    App.jsx
    main.jsx
  package.json
  vite.config.js
  README.md
```

## Important Notes

- File name casing: On Windows the filesystem is case-insensitive, but bundlers, the Node module resolver in some environments, and CI systems can be case-sensitive. Ensure imports exactly match filenames (e.g. `UserReducer.js` vs `Userreducer.js`).
- The Redux store is configured in `src/store/store.js` and uses the reducer exported from `src/redux/UserReducer.js`.

## Troubleshooting

- "Module not found" or "file differs only in casing" errors: verify the actual filename under `src/redux/` matches the import path in `src/store/store.js` exactly.

## Next steps / Suggestions

- Add a `CONTRIBUTING.md` with naming and linting rules
- Add a GitHub Actions workflow to run `npm ci && npm run lint && npm run build`
- Add tests (Vitest/Jest) and TypeScript if you want type-safety

---

Created for the User-Management-CRUD-App project.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
