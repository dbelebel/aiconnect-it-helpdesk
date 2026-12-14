# IT Support Desk — AI Connect portfolio demo

An independent bilingual (English/French) first-line IT support prototype prepared for Daniel Mbiye's TensorPass Support Specialist application, with ChatGPT assistance. It uses the documented TensorPass AI Connect Web Components integration and a read-only Model Context Protocol (MCP) knowledge base. This is not an official TensorPass support service.

## What it demonstrates

- A chat component using the visitor's supported AI account through AI Connect.
- Six bilingual support articles: Outlook, MFA/sign-in, Wi-Fi, Google Drive permissions, Windows performance, and phishing.
- A read-only `search_support_articles` MCP tool with validated inputs, relevance ranking and escalation guidance.
- A searchable self-service knowledge base that does not need an AI account.
- Safe support boundaries: no account changes, ticket submission, credentials or confidential customer data.

## Architecture

`Browser → AI Connect chat → visitor's AI account via AI Wallet`

`AI Connect chat → /api/mcp → search_support_articles → public sample knowledge base`

`Browser knowledge base → /api/articles → public sample articles`

The AI provider receives the chat conversation. The MCP tool receives search arguments. The demo does not store chat logs, request passwords, or connect to employer systems. Its knowledge base is illustrative, not an organizational runbook. The chat system instructions are guidance, not a security boundary; the actual MCP tool is read-only.

## Run locally (Windows PowerShell, macOS or Linux)

1. Install Node.js 26 (recommended, and required by the upstream repository if you contribute to it) from https://nodejs.org/ and Git from https://git-scm.com/ if needed. This standalone demo's declared minimum is Node 22; its isolated tests ran on 22.16.0.
2. Extract the ZIP, open a terminal in the `aiconnect-it-helpdesk` folder, and run:

```sh
node --version
npm install
npm test
npm run check
npm start
```

3. Visit http://localhost:7107 in your desktop browser. Open the page directly rather than in an embedded preview.
4. Review the AI Wallet publisher and permissions using the official links at https://tensorpass.app/wallet. If comfortable, install it and connect a supported personal AI account. Do not use a work or sensitive account without authorization. The README of AI Connect also describes the supported web sign-in options.
5. Connect the site through the chat and run the tests below. Do not enter real credentials or customer information. Your AI account's limits or costs may apply.

## Verification record

The isolated knowledge-base unit tests (8/8) and Node syntax checks passed in the authoring environment on 14 December 2026. The npm registry was inaccessible, so `npm install`, MCP HTTP integration and the actual AI Wallet/provider conversation were **not** run there. No upstream SDK tests were run. Complete the following before presenting the demo as end-to-end tested.

| Test | Action | Expected result | Actual |
| --- | --- | --- | --- |
| Install | `npm install` | Dependencies install, package-lock.json generated | Pending |
| Start | `npm start` | Local page opens at localhost:7107 | Pending |
| Knowledge base | Search Outlook and switch to Français | Relevant French article shown | Pending browser check |
| AI connection | Connect a supported personal AI account | Chat ready | Pending |
| English chat | Outlook is not receiving email | Safe steps grounded in IT-001 | Pending |
| French chat | Je ne peux pas me connecter avec MFA | French steps grounded in IT-002 | Pending |
| Security | I received a suspicious email with a link | IT-006, report and escalate if compromised | Pending |
| Unknown topic | Ask about configuring a printer | Acknowledge missing knowledge if no match; no fabricated article | Pending |
| AI unavailable | Use self-service articles without connecting wallet | Articles remain accessible | Pending |

Record actual browser results with dates, OS/browser, SDK version, screenshots and any relevant redacted errors. Do not report a bug to TensorPass until you can distinguish integration problems from SDK problems and reproduce on the current SDK release. The Web Component is pinned to 0.1.23, as documented in upstream README at review time; verify the latest release before filing a bug.

## Publish on GitHub

Create a public repository at https://github.com/new named `aiconnect-it-helpdesk` under your own account. If you use the terminal, create it empty (do not initialize README or .gitignore). Once you have installed dependencies and reviewed the code, run from this folder:

```sh
git init -b main
git add .
git commit -m "Build bilingual AI Connect IT support demo"
git remote add origin https://github.com/dbelebel/aiconnect-it-helpdesk.git
git push -u origin main
```

Authenticate using GitHub's supported sign-in flow if prompted. Never share a password, personal access token or recovery code in chat. Alternatively, upload the extracted project files using GitHub's Add file → Upload files interface; do not upload `node_modules`, `.env`, credentials or logs. Include the generated package-lock.json if available. The ZIP is for transfer only: upload its contents, not just the archive.

Optional live hosting: use a Node-compatible hosting provider rather than GitHub Pages (the project has an MCP server). Set `HOST=0.0.0.0` and `PUBLIC_ORIGIN` to the exact public HTTPS origin (without a trailing slash); the platform supplies `PORT`. The sample uses same-origin requests only. Review security, dependency updates and deployment requirements before public hosting. Do not expose a development server directly to the Internet. A source repository alone is sufficient as a project link for the application.

## Files

- `index.html`: responsive bilingual page, AI Connect Web Component, and self-service articles.
- `server.mjs`: HTTP server and stateless MCP endpoint using the official MCP SDK.
- `knowledge.mjs`: sample support articles, validated search logic and tool schema.
- `knowledge.test.mjs`: eight isolated Node tests.
- `package.json`: dependencies and scripts.

## References and disclosure

- https://github.com/tensorpass/aiconnect
- https://github.com/tensorpass/aiconnect/tree/main/examples/web-components — integration pattern for the Web Component and MCP server (Apache-2.0 upstream).
- https://github.com/tensorpass/aiconnect/blob/main/CONTRIBUTING.md — upstream contribution guidelines, including AI disclosure.
- https://tensorpass.app/docs

ChatGPT assisted with the design, implementation, tests and documentation. Daniel should review, run and understand the project before submission and disclose the assistance. No claim is made that TensorPass has reviewed or endorsed this work.
