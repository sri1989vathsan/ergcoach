# ErgCoach v17 — GitHub Pages / Android PWA

This folder is ready to publish directly as the root of a GitHub Pages repository.
All PWA paths are relative, so it works both at `username.github.io/ergcoach/` and with a custom Pages domain.

## Publish

1. Create a GitHub repository, for example `ergcoach`.
2. Upload **the files in this folder to the repository root** (do not upload the enclosing `ErgCoach` folder as an extra level unless you intend to serve that subfolder).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your default branch (usually `main`) and folder `/ (root)`, then Save.
6. Open the Pages URL on Android Chrome.
7. Use the ⬇️ install button in ErgCoach when it appears, or Chrome's menu → **Install app / Add to Home screen**.

## Updating ErgCoach

Replace the repository files with the newer build and change the cache name in `sw.js` (for example `ergcoach-v17-github-pages-1`). The current service worker already checks the network first for page navigations and requests service-worker updates without HTTP cache reuse.

## Data

ErgCoach data stays in the browser/PWA's local storage. Publishing a new version does not intentionally upload your workout history to GitHub. Export a JSON backup from ErgCoach before clearing browser storage or uninstalling the PWA.

## Concept2 sync

Concept2 Logbook synchronization still requires network access and your personal Concept2 API token. If the Concept2 API rejects requests from the Pages origin because of browser CORS policy, the UI will report the sync error; that is independent of PWA installation.


## v17 fitness-history fix
The fitness estimate and Fitness Index now use qualifying workouts from the selected Logbook history window, including sessions from before ErgCoach was installed. The Stats tab shows how many historical sessions are currently contributing to the model.
