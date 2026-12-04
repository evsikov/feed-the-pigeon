# Agent guide

## Product

Feed the Pigeon is a friendly colour-mixing game for children that should also offer thoughtful choices for adults. Keep instructions short, use encouraging language, and show seed names in addition to colour. Preserve keyboard and touch usability when adding interactions.

## Working on an issue

- Treat the issue description and acceptance criteria as the product brief. Inspect the existing game before changing it.
- Make sensible, small implementation choices without asking about details that can be inferred from the request or current design.
- Ask a question only when a missing decision blocks implementation or could change the requested behaviour in a material way. Otherwise state assumptions in the pull request.
- Keep dependencies lean. Do not add a dependency for a small feature that fits the existing Phaser/Vite stack.
- Keep the game playable at desktop and mobile sizes. Prefer the existing visual style unless the issue asks for a redesign.
- Do not publish, merge, or change repository settings. Open a pull request and let the maintainer review it.
- Before opening a pull request, run `npm run build`. Describe the change, list assumptions, report checks, and include screenshots or a preview link when available.
- Update the README when setup or player instructions change.

## Project commands

- `npm run dev` starts the local Vite server.
- `npm run build` creates the production site in `dist/`.
- `npm run preview` serves the production build locally.
