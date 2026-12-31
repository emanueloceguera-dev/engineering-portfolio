# Engineering portfolio frontend

Personal portfolio built with React, TypeScript, and Vite.

From the repository root, use the Node.js version pinned in `.nvmrc`.

```sh
nvm use
cd frontend
npm ci
npm run dev
```

## Production checks

Run these commands from `frontend/`.

```sh
npm run lint
npm run build
npm run preview
```

The build type-checks the project and writes static files to `dist/`.
Use the preview URL printed by Vite to inspect the production build locally.
Files in `public/` are copied into the build and must be safe to publish.
