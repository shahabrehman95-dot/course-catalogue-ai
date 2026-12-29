# Notes on AI Connect

Found while building this demo with `@tensorpass/aiconnect` and `@tensorpass/aiconnect-react` 0.1.30 (repository commit `79b2bab`), 29 December 2026. Nothing has been reported upstream.

## 1. Install warns about the Node version

**Type:** packaging or docs issue.

**Steps:**
1. Use Node 20.19.2 (npm 10.8.2).
2. In a new project, run `npm install @tensorpass/aiconnect`.

**Seen:** `npm warn EBADENGINE` for `pdfjs-dist@6.5.438`, a dependency of the core package, which requires `node >=22.13.0 || >=24`.

**Expected:** the SDK states its minimum Node version (in `engines` or the README). The READMEs read for this demo state React 19 but no Node version for the packages.

**Impact here:** none seen. The type check and build passed.

## 2. React package README does not show tools without a server

**Type:** confusing docs.

**Steps:**
1. Read `packages/react/README.md`.
2. Look for how to give the chat a site's data without an MCP server.

**Seen:** its main example uses `mcp="/api/mcp"`. The `tools` prop, which takes any object with `listTools` and `callTool`, is not mentioned. It is shown for Web Components in the root README, and the demo app has `apps/demo/src/demoTools.ts`.

**Suggestion:** add a short `tools` example to the React README.

## 3. PDF and MCP code is built even when unused

**Type:** observation, possibly intended.

**Steps:**
1. Render `AiChatPopup` with `tools`, without `mcp` or `attachments`.
2. Run `vite build` (Vite 8.4.6).

**Seen:** `dist/assets` contains `pdf-*.js` (444 kB), `pdf.worker.min-*.js` (1,180 kB) and `mcpToolSource-*.js` (337 kB). They are separate files, so they should only download when needed; this was not checked in the browser's network log. Vite also warns that a chunk is over 500 kB.
