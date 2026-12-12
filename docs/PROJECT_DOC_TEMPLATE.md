# Project documentation template (AMDG repositories)

Every AMDG repository should contain a `PROJECT_OVERVIEW.md` at its root, next to a README. Copy this file there, rename it, and fill it in. The goal is that a developer who has never seen the project can understand what it is, how it is built, which services and email addresses it uses, and who owns what.

**Rules for all AMDG repositories**
- The repository is **private**.
- No secrets in git: tokens, passwords, API keys, `.env` files. `.env.example` has blank placeholders only.
- Keep the document current whenever an email address, service, environment variable or the architecture changes.

---

# Project overview: <PROJECT NAME>

*Last reviewed: <month year>*

## 1. Summary
| | |
|---|---|
| Product / purpose | |
| Stack | |
| Hosting | |
| Database | (none / which, and where) |
| Repository | (owner/name, private) |

## 2. Architecture
Diagram (ASCII or image) of how the visitor, the app, storage and third-party services connect, followed by the key design decisions.

## 3. External services and accounts
| Service | Used for | Where configured | Cost / notes |
|---|---|---|---|

Also list what is **not** used (database, email service, analytics, payments) so nobody goes looking for it.

## 4. Emails, phone numbers and contact channels
| Address / number | Role | Where it is set in the code |
|---|---|---|

Describe how emails or messages are sent, and by what. If none are sent by the server, say so.

## 5. Environment variables
| Variable | Needed in | Purpose |
|---|---|---|

Real values only in the hosting dashboard or a local `.env.local`.

## 6. Where to change things
| I want to change… | Edit |
|---|---|

## 7. Known gaps and notes
Open items, placeholders, legacy files, planned work.

### Ownership details
| Item | Value |
|---|---|
| Hosting account / team that owns the project | |
| Domain name and registrar | |
| Mailbox owners | |
| Primary technical contact | |

## 8. Repository and access rules
Private repository, no secrets in git, commit message convention, deploy process.
