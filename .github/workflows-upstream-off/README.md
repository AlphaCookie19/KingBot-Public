# Switched off: OpenMausBot's own GitHub workflows

PEAK FORK: these are the upstream OpenMausBot workflows (tests, releases, Docker, docs and so on). GitHub only runs
workflows in `.github/workflows/`, so keeping them here switches them off. They would otherwise use this private repo's
GitHub Actions minutes and try to publish to places KingBot doesn't use.

KingBot has no workflows of its own. To bring one of these back, move it to
`.github/workflows/` and read it first: most need secrets this repo doesn't have.
