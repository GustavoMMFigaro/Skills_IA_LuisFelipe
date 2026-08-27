# AGENTS.md

- **Tech Stack:** Node.js (>=20) with ESM (`"type": "module"`), native `node:http`, native test runner (`node --test`). Zero external dependencies.
- **Commands:**
  - Dev server: `npm run dev` (`http://localhost:3000`, env `PORTA`)
  - Run all tests: `npm test`
  - Run single test file: `node --test verificacoes/livros.spec.js`
- **Architecture & Quirks:**
  - In-memory storage (`Map` in `src/repositorios/livros-repositorio.js`). Data resets on server restart.
  - Portuguese naming and domain messages across code, routes, and errors (`src/`, `verificacoes/`).
  - Tests use Node.js built-in `node:test` and `node:assert/strict`.
