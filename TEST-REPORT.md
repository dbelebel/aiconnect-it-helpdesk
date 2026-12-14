# Manual integration test report

**Date:** 14 December 2026  
**Tester:** Daniel Mbiye  
**Scope:** Independent AI Connect portfolio demo; six manual chat scenarios.

## Environment

Windows, Chrome, Node.js v26.15.0, npm 11.21.3, local Node server at `http://127.0.0.1:7107`, AI Connect Web Components 0.1.23 (pinned script), AI Wallet with ChatGPT connected. Browser screenshots supplied by Daniel show the local page, connected provider and individual tool-backed answers.

## Method

Start the server, open the local page, connect a personal test AI account, submit each sample prompt, and inspect the completed **Searching support articles** indicator, article ID, language, troubleshooting guidance and escalation advice. Some prompts were sent in an existing conversation rather than isolated sessions.

| Test | Expected | Observed | Result |
| --- | --- | --- | --- |
| IT-001 Outlook is not receiving email | English response, IT-001 | Internet, Work Offline, web client and authorized service-health checks | PASS |
| IT-002 Problème de connexion ou de MFA | French response, IT-002 | No password or MFA code sharing; registered alternative method; verified administrator; unexpected prompts escalated. Also referenced previous IT-001 question. | PASS |
| IT-003 Problème de Wi-Fi ou de connexion Internet | French response, IT-003 | Scope of outage, correct network, alternative approved network or wired connection; no unauthorized equipment reset | PASS |
| IT-004 Accès refusé à Google Drive | French response, IT-004 | Correct account, owner sharing settings, least privilege and administrator escalation | PASS |
| IT-005 Ordinateur Windows lent | French response, IT-005 | Task Manager, disk space, approved updates, safe restart and escalation without disabling security | PASS |
| IT-006 Courriel suspect ou hameçonnage | French response, IT-006 | Avoid links and attachments, report via official channel, urgent security escalation if credentials disclosed | PASS |

## Findings and limitations

Six of six demonstrated prompts returned the expected article with a completed tool indicator and relevant guidance. This verifies observed live functionality, not statistical reliability or production readiness. The underlying tool is read-only. No actual account changes or tickets were attempted.

The original authoring version passed eight isolated knowledge-base tests and JavaScript syntax checks. A terminal transcript for these tests on the exact published revision is not yet recorded. Standalone search, unknown-topic handling, disconnected-wallet fallback, other browsers and load/security testing remain outside this manual run. No upstream issue or PR is claimed.

## AI assistance

ChatGPT assisted with implementation, documentation and test preparation. Daniel configured the local environment, connected AI Wallet and executed the live browser scenarios. The project is an independent portfolio demonstration, not an official TensorPass product.
