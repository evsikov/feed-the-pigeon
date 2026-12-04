# Feed the Pigeon

A small browser game about mixing colours and choosing treats for Pip. Built with Phaser 4 and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Play

- Tap two seeds to mix them. Red + Yellow makes Orange, Yellow + Blue makes Green, and Blue + Red makes Purple.
- Tap a seed, then tap Pip to feed it.
- Each garden has a different favourite-colour goal and may include poisonous colours.
- The seed names are written below each seed so colour learning does not depend on distinguishing hues alone.

The three starter levels introduce mixing, then add preferences and poisonous seeds. The seed palette includes seven basic colours plus Sunflower, Mint, Berry, and Moon auxiliary seeds.

## Contributing with an agent

Create an issue with the **Game feature** template. Assign it to the repository's enabled coding agent; it should open a pull request for review rather than publishing directly. Pull requests build automatically. Merging to `main` publishes the game through GitHub Pages. In repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Automatic Copilot issue queue

The **Copilot issue queue** workflow can assign the next ready feature after a Copilot-authored pull request is merged. It also has a manual trigger for starting the first queued issue. Ready issues are the ones created from the feature template with its required agent hand-off checkbox checked; the workflow picks the oldest open, unassigned issue first.

To enable the queue, create a fine-grained personal access token for this repository and add it under **Settings → Secrets and variables → Actions** as `COPILOT_AGENT_TOKEN`. GitHub's Copilot issue-assignment API currently requires a user-to-server token. Grant the token read access to repository metadata and read/write access to Actions, Contents, Issues, and Pull requests. Keep the token in the Actions secret; do not commit it. The public-preview API or an unavailable Copilot plan can prevent assignment.

After merging the workflow, run **Actions → Copilot issue queue → Run workflow** once to assign the oldest ready issue. Later, the workflow advances the queue after each Copilot PR is merged. A human still reviews and merges every PR.
