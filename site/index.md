---
title: "Sealward documentation"
guide: "Start"
page: "index.html"
version: "development, not released"
status: "current"
---

<a id="sealward-documentation"></a>

# Sealward documentation

Sealward is an open-source secrets server. A secrets server is one guarded place for passwords, keys and other secrets: it keeps them encrypted, decides who may read them, and records who did. You run Sealward on your own computers. It is free to use under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).

> Warning: **Sealward is still being built. Do not keep real secrets in it yet.** There is no release so far. The list below says what works today.

<a id="who-it-is-for"></a>

## Sealward documentation: Who it is for

- **People who set it up and keep it running.** You know your way around a Linux server. You do not need to be a security expert.
- **People who use it every day,** to store secrets and to decide who may see them.
- **Programmers** whose applications need a password or a key while they run.

<a id="what-works-today"></a>

## Sealward documentation: What works today

- Starting a server, setting it up for the first time, sealing it and unsealing it.
- Running several servers as one cluster, in which one is active and the others stand by.
- Tokens and policies, which decide who may do what.
- Signing in with a user name and password, and accounts for administrators.
- The audit log, which records requests and their answers.

<a id="what-does-not-work-yet"></a>

## Sealward documentation: What does not work yet

- Signing in an application.
- Storing and reading secrets.
- Handing over a secret with a token that works only once.
- Backup and restore as a feature of Sealward.

The [glossary](glossary.md) explains these words.

<a id="which-guide-to-open"></a>

## Sealward documentation: Which guide to open

The guides are growing. You can read these pages now:

| You want to | Guide | Pages |
| --- | --- | --- |
| Set Sealward up and keep it running | Installation guide | [What you need](install/requirements.md), [Prepare the computer](install/prepare-computer.md), [Make the certificates](install/certificates.md), [Prepare the storage](install/prepare-storage.md), [The configuration file](install/configuration-file.md), [Run Sealward as a service](install/service.md), [Set Sealward up for the first time](install/first-setup.md) (draft), [Unseal, seal and look at the state](install/unseal-seal.md) (draft), [Switch on the audit log](install/audit-device.md), [Is the server healthy?](install/health.md), [Read the administrator report](install/administrator-report.md) (draft), [Stop and restart a node](install/stop-restart.md), [When a node is new, or lost its state folder](install/new-node.md) (draft), [Make a new root token](install/new-root-token.md), [When no administrator can sign in](install/administrators-locked.md) (draft), [When a key holder leaves, or a key is lost](install/replace-key-holder.md) (draft), [Hand in shares from your own computer](install/holder-ssh.md) (draft), [After restoring the storage from a backup](install/restore-storage.md) (draft) |
| Work with Sealward and decide who has access | User guide | [Sign in with a name and a password](user/sign-in.md) (draft), [Tokens explained](user/tokens.md), [Policies explained](user/policies.md), [Somebody knows a password](user/stolen-password.md) (draft) |
| Connect an application to Sealward | Developer guide | [How requests work](developer/requests.md), [Errors and trying again](developer/errors.md) |
| Look up a word | [Glossary](glossary.md) |  |
| Know what to watch out for before an update | [Release notes](release-notes.md) (draft) |  |

Nobody has followed the pages marked “draft” from beginning to end yet. Pages about secrets, making a backup and upgrades are still to come.
