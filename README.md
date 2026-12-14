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

Install Node.js 26 (recommended) and Git, then clone this repository:

```sh
git clone https://github.com/dbelebel/aiconnect-it-helpdesk.git
cd aiconnect-it-helpdesk
node --version
npm install
npm test
npm run check
npm start
```

In Windows PowerShell, use `npm.cmd` instead of `npm` if the execution policy blocks npm.ps1. Keep the terminal running and open http://127.0.0.1:7107 in Chrome. Review AI Wallet permissions via https://tensorpass.app/wallet, connect a supported personal test account and approve this local site if comfortable. Do not enter real credentials or customer information. Provider limits or costs may apply.

## Verification record

### Live browser demonstration — 14 December 2026

Daniel ran the published project locally on Windows with Node.js v26.15.0, npm 11.21.3, Chrome, AI Wallet connected to ChatGPT, and the page served at `http://127.0.0.1:7107`. The Web Component script is pinned to 0.1.23.

All six sample scenarios below passed the manual demonstration. Screenshots show a completed **Searching support articles** tool call and the expected article identifier in the response.

| Scenario | Actual prompt | Article | Language | Result |
| --- | --- | --- | --- | --- |
| Outlook email | Outlook is not receiving email | IT-001 | English | PASS |
| MFA/sign-in | Problème de connexion ou de MFA | IT-002 | French | PASS |
| Wi-Fi | Problème de Wi-Fi ou de connexion Internet | IT-003 | French | PASS |
| Google Drive | Accès refusé à Google Drive | IT-004 | French | PASS |
| Windows performance | Ordinateur Windows lent | IT-005 | French | PASS |
| Phishing | Courriel suspect ou hameçonnage | IT-006 | French | PASS |

Each response provided relevant troubleshooting and escalation guidance. The MFA response also referred to the preceding Outlook question, demonstrating conversational context in that session. These observations are limited to the six demonstrated prompts; they are not exhaustive security, performance, cross-browser or production-readiness tests.

### Remaining checks

- The isolated knowledge-base tests (8/8) and syntax checks passed in the original authoring environment; the exact published revision still needs a recorded `npm test` and `npm run check` result.
- Local server startup, SDK loading, AI Wallet connection and six live tool-backed answers were observed. Dependency installation output and lockfile were not independently inspected.
- Standalone self-service search, unknown topics, disconnected-wallet fallback and other browsers are not yet verified.
- No upstream SDK test suite was run, and no upstream bug or pull request is claimed.

See [the manual test report](TEST-REPORT.md) for expected and observed behavior. For any future bug report, reproduce on the current SDK release and distinguish SDK issues from integration issues.

## Deployment

This is a public source repository, not a publicly hosted application. GitHub Pages alone cannot run the Node/MCP backend. To deploy on a Node-compatible platform, review security and dependencies, use HTTPS, set `HOST=0.0.0.0` and `PUBLIC_ORIGIN` to the exact public origin, and let the platform supply `PORT`. Do not expose a development server directly to the Internet.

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
