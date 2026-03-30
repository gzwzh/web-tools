# Kunqiong WebTools

Kunqiong WebTools is a multi-tool project for common webmaster and developer tasks. The repository contains a Vite + React frontend, a Node-based API service, and an Electron desktop shell.

## Project Structure

- `src`: frontend pages, components, i18n, and utilities
- `server`: backend routes and API entry
- `electron`: desktop app entry, preload, and packaged runtime resources
- `scripts`: development and build helper scripts
- `public`: static assets used by the frontend and Electron packaging
- `deploy`: deployment-side assets and server files

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run build:electron
```

## Notes

- Build outputs, archives, and temporary packaging folders are intentionally ignored in Git.
- Keep local environment settings in `.env` and provide a sample file separately when needed.
