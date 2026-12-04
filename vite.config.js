import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves project sites below /<repository-name>/.
  base: process.env.GITHUB_ACTIONS === 'true'
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    : '/',
});
