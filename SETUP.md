# AURA OS

[Download the desktop](https://github.com/EklavyPatel/EklavyPatel/archive/refs/heads/main.zip), extract the archive and open `index.html` in a browser. Keep the files together. No packages or keys are required.

## Using the desktop

- Drag a window by its title bar. Use the dock to reopen it. On smaller screens, apps fill the workspace. Home reveals the wallpaper.
- Type `help`, `ls`, `open labtalk`, `stats`, `activity`, `files`, `contact` or `stack`. Use Tab for completion and the arrow keys for history.
- The terminal accepts built-in portfolio commands. It never runs input as system commands. Boot messages and the README terminal are simulations.
- Open Files to preview a project or launch the original interactive neural map in `brain.html`.

## Activity and privacy

The desktop fetches public GitHub counts, including stars across public owned repositories. If the API is offline or rate limited, the dashboard labels its saved snapshot or retains its latest successful result. Public project feedback belongs in the linked GitHub issues.

The README uses Shields.io for cached GitHub counts and Komarev for approximate profile views. The latter counts badge requests, which may include repeated loads and bots. GitHub image caching can also hide repeat loads. No visitor identity is shown.

The calendar shows GitHub contribution levels for the year ending on the date in the graphic. Generate it with `python3 scripts/calendar.py` in a GitHub Actions environment with a GitHub token in `GH_TOKEN`.

## Publishing

The GitHub Pages source is the root of `main`. Select **Deploy from a branch** under [Pages settings](https://github.com/EklavyPatel/EklavyPatel/settings/pages), then choose **main** and **/ (root)**. The profile README and the interactive website share the same static assets.
