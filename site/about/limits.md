---
title: "What Sealward does not protect against"
guide: "About Sealward"
page: "about/limits.html"
version: "development, not released"
status: "current"
---

<a id="what-sealward-does-not-protect-against"></a>

# What Sealward does not protect against

No program makes your secrets safe by itself. This page says honestly where the protection of Sealward ends, what is still missing, and what you can do. The list of what works today is on the [start page](../index.md#what-works-today).

> Warning: **Sealward is still being built. Do not keep real secrets in it yet.** There is no release so far.

<a id="what-somebody-already-knows"></a>

## What Sealward does not protect against: What somebody already knows

If you take away access, Sealward refuses the next request. It cannot take back a password that a person or a program has already read. **Change such a password where it is used,** for example in the database itself.

<a id="somebody-who-controls-the-server-computer"></a>

## What Sealward does not protect against: Somebody who controls the server computer

A [node](../glossary.md#node) that is [unsealed](../glossary.md#unseal) has the keys in its memory. Whoever fully controls that computer can reach them, and with them all data. This person can also catch the [shares](../glossary.md#share) that pass through it.

What you can do: use a computer or container only for Sealward, give very few people full rights on it, keep it up to date, and never unseal a node that you suspect.

<a id="key-holders-who-work-together-or-lose-their-keys"></a>

## What Sealward does not protect against: Key holders who work together, or lose their keys

Enough [key holders](../glossary.md#key-holder) together can open all data, if they also have the node or a copy of the storage. That is on purpose: otherwise you could not open it either.

> Warning: **If too many unseal keys are lost, all data is lost for good.** Nobody can open it then, also not [EITS](https://eits.com.sg), the company that makes Sealward. In this version unseal shares cannot be replaced.

What you can do: choose the people with care, and let each keep a second copy of the private key. See [choose the people](../install/first-setup.md#choose-the-people).

<a id="a-stolen-password-or-token"></a>

## What Sealward does not protect against: A stolen password or token

Whoever has a valid [token](../glossary.md#token) can do what the token may do, until it ends. Administrators sign in with a name and a password only. A second proof, such as a code on the telephone, is planned, but does not work yet.

What you can do: give tokens a short life, and [limit each account](../install/first-setup.md#11-make-an-account-for-each-security-administrator) of an administrator to the addresses from which that person works. If it has happened, see [somebody knows a password](../user/stolen-password.md).

<a id="an-administrator-who-means-harm"></a>

## What Sealward does not protect against: An administrator who means harm

The [built-in roles](../install/administrator-report.md#the-built-in-roles) divide the power, but one administrator can still act alone. For example, one [security administrator](../glossary.md#security-administrator) can lock the accounts of others or seal the server, and so stop the work. A step that needs the consent of a second administrator is planned, not built.

What you can do: read the [administrator report](../install/administrator-report.md) every month, and let somebody else read it too.

<a id="somebody-who-changes-the-audit-log"></a>

## What Sealward does not protect against: Somebody who changes the audit log

The [audit log](../glossary.md#audit-log) is an ordinary file, or goes to a program of yours. Whoever controls the computer can change or delete its lines, and Sealward does not warn you. A log that shows such changes by itself is planned, not built.

What you can do: [send a copy](../install/audit-device.md#let-another-program-read-the-log) to a computer that other people look after.

<a id="loss-of-the-storage"></a>

## What Sealward does not protect against: Loss of the storage

Sealward has no backup of its own yet. If the disk of the [storage](../glossary.md#storage) fails and you have no copy, the data is gone.

What you can do: make backups of the storage with the tools of etcd, and [try the way back](../install/restore-storage.md) on a test system.

<a id="mistakes-in-sealward-itself"></a>

## What Sealward does not protect against: Mistakes in Sealward itself

Our changes go through automated tests and our own security reviews. Even so, there will be mistakes that nobody has found yet. A test by outside specialists is planned before version 1.0; it has not taken place.

<a id="standards-and-certificates"></a>

## What Sealward does not protect against: Standards and certificates

We design Sealward with these standards in mind: FIPS 140-3, Common Criteria, ISO 27001 and SOC 2. **Sealward does not claim today that it meets any of them, and it has no certificate or validation under any of them.** If your business needs such a proof, Sealward cannot give it to you.

<a id="what-is-planned"></a>

## What Sealward does not protect against: What is planned

None of this works yet. The plan can change, and we give no dates.

| Planned for | What |
| --- | --- |
| The first beta, a version for testing | Storing and reading secrets, also with earlier versions of them; signing in applications; handing over a secret with a token that works only once; a tested setup of three servers that goes on when one fails; a container image; a library for programs written in Rust |
| Later | A web page for administrators and users; making certificates; encrypting data for applications; database and cloud passwords that last only a short time; a second proof at the sign-in; copies in a second place |

The first beta is not meant for real secrets in daily business. It is there so that you can try Sealward and tell us what is missing.

<a id="read-on"></a>

## What Sealward does not protect against: Read on

- [What Sealward is, and why it exists](what-and-why.md)
- [How Sealward is built, and why](how-it-is-built.md)
- [Release notes](../release-notes.md)
