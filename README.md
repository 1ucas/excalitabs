<div align="center">
  <img src="./public/excalitabs-logo.png" alt="ExcaliTabs" width="620" />

  <p><strong>Multiple drawings. One Excalidraw session.</strong></p>

  <p>
    <a href="https://1ucas.github.io/excalitabs/"><strong>Try the live demo</strong></a>
    ·
    <a href="https://github.com/excalidraw/excalidraw">Upstream Excalidraw</a>
    ·
    <a href="https://github.com/excalidraw/excalidraw/compare/master...1ucas:excalitabs:master">Review the clean patch</a>
  </p>
</div>

<br />

<div align="center">
  <a href="https://1ucas.github.io/excalitabs/">
    <img src="./public/excalitabs-product.png" alt="ExcaliTabs — Every idea gets a tab. A sketch, a wireframe and a flowchart are open in separate tabs." width="760" />
  </a>
</div>

## What is ExcaliTabs?

ExcaliTabs is an experimental fork that adds a multi-drawing workspace to the Excalidraw app. Each drawing keeps its own elements and scene state, while a compact tab strip makes switching feel as immediate as moving between documents in a browser.

The feature is intentionally app-scoped: the reusable `@excalidraw/excalidraw` package and upstream product surfaces remain intact.

## Try the workflow

1. Create a second drawing with the **+** button in the footer.
2. Draw something different in each tab, then switch between them.
3. Click the active tab to rename it.
4. Open an `.excalidraw` file: it becomes a drawing instead of replacing the current one.
5. Reload the page and continue where you left off.

On phones, the same drawings are available from **Main menu → Drawings**.

## Implementation tour

| Area | Behavior |
| --- | --- |
| Local drawing model | Stores elements, scene state, names, timestamps, and the active drawing in browser storage. |
| Scene switching | Snapshots the current scene before restoring the selected drawing and clearing cross-document history. |
| Import flows | Opens incoming drawings as tabs, reusing an empty active drawing when appropriate. |
| Desktop UI | Scrollable tabs with create, rename, and guarded deletion controls. |
| Mobile UI | A dedicated drawings submenu with selection, creation, and deletion. |
| Collaboration safety | Prevents switching drawings during a live collaboration session. |

The [master branch](https://github.com/1ucas/excalitabs/tree/master) tracks Excalidraw with drawing tabs and optional image borders. The [showcase branch](https://github.com/1ucas/excalitabs/tree/codex/github-pages-showcase) adds the ExcaliTabs welcome screen, favicon, GitHub Pages deployment and sharing support for static hosting.

## Sharing on GitHub Pages

Choose **Share → Export to Link** to send a copy of the active drawing, including its images. The browser compresses and encrypts the drawing, then puts both the payload and key in the URL fragment. Anyone with the full link can open it. No drawing upload is needed. Changes made after sharing stay local.

Links can be long. If the link exceeds 1 MiB or a messaging app truncates it, save and share an `.excalidraw` file instead.

### Live collaboration

GitHub Pages serves static files. Live editing also needs a running [Excalidraw room server](https://github.com/excalidraw/excalidraw-room). The **Start session** control appears when a relay is configured.

1. Host the room server with HTTPS and WebSocket support. Set its `CORS_ORIGIN` to the site origin, e.g. `https://1ucas.github.io`.
2. Set the GitHub Actions repository variable `VITE_APP_WS_SERVER_URL` to the server's HTTPS URL.
3. For image synchronization and room persistence, set `VITE_APP_FIREBASE_CONFIG` to your Firebase web client configuration JSON with Firestore and Storage configured. These values ship to browsers. Never use service account credentials. With only the room server, participants can edit shapes and text while the room is active. Keep a participant connected and save a local copy before leaving.
4. Rebuild the showcase with the **Deploy ExcaliTabs showcase** workflow. To test locally, pass the same variables to the Pages build command below.

## Project story

This experiment started with a straightforward product question: could Codex help implement the kind of multi-drawing workflow people know from tools such as draw.io, directly inside a large open-source codebase?

The result covers the feature end to end—from the local drawing model and import behavior to responsive UI, tests, browser validation, and a clean upstream-ready commit.

The supplied English and Portuguese social copy is kept in [`showcase/linkedin-post.txt`](./showcase/linkedin-post.txt).

## Local development

This fork keeps the original Excalidraw monorepo workflow:

```bash
pnpm install --frozen-lockfile
pnpm start
```

Then open the local URL printed by Vite.

To build the GitHub Pages showcase locally, run `GITHUB_PAGES=true pnpm --dir excalidraw-app build`. Serve the resulting `excalidraw-app/build` directory at `/excalitabs/`.

## Upstream and license

ExcaliTabs is not an official Excalidraw distribution. For the official editor, package, documentation, and contribution process, visit:

- [Excalidraw](https://excalidraw.com)
- [Excalidraw repository](https://github.com/excalidraw/excalidraw)
- [Excalidraw documentation](https://docs.excalidraw.com)

This fork preserves Excalidraw's [MIT license](./LICENSE).
