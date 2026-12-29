---
title: "How Sealward is built, and why"
guide: "About Sealward"
page: "about/how-it-is-built.html"
version: "development, not released"
status: "current"
---

<a id="how-sealward-is-built-and-why"></a>

# How Sealward is built, and why

Every choice in the design of a secrets server has a price. This page names the main choices in Sealward: what we chose, why, and what it costs you. It describes what is built. Where something is only planned, the sentence says so.

You do not need this page to install or use Sealward.

> Warning: **Sealward is still being built. Do not keep real secrets in it yet.**

<a id="the-parts"></a>

## How Sealward is built, and why: The parts

| Part | What it does | What it can read |
| --- | --- | --- |
| Your applications and people | Send requests to Sealward over an encrypted connection | Only what a [policy](../glossary.md#policy) allows them |
| Sealward, one or more [nodes](../glossary.md#node) | Checks each request, records it, encrypts and decrypts | All data, while it is [unsealed](../glossary.md#unseal). Nothing, while it is [sealed](../glossary.md#seal). |
| The [storage](../glossary.md#storage), etcd | Keeps the data | Only encrypted data |
| [Key holders](../glossary.md#key-holder) | Unseal a node after its start | Nothing alone. Enough of them together can open the data. |
| The [audit log](../glossary.md#audit-log) | Shows who asked for what | Paths and names, but no secret values |

A request goes this way: an application sends it to the [active node](../glossary.md#active-node). The node checks the [token](../glossary.md#token) and its policies, records the request, reads the encrypted data, decrypts it in its own memory, records the answer, and then answers.

<a id="written-in-rust"></a>

## How Sealward is built, and why: Written in Rust

- **What we chose:** Sealward is written in Rust, a programming language that prevents many common mistakes in the use of memory.
- **Why:** Such mistakes are a frequent cause of security holes in servers. Rust can switch its protection off for a piece of code. In our own code only one small part may do that: the one that locks the memory for keys.
- **What it costs you:** Nothing in daily use. But it is no proof that there are no mistakes. Rust does not find an error in the logic, and Sealward also uses the works of others. The encryption, for example, comes from the open-source library AWS-LC, which is not written in Rust. We do not invent encryption of our own.

<a id="the-storage-is-a-separate-program"></a>

## How Sealward is built, and why: The storage is a separate program

- **What we chose:** Sealward keeps its data in etcd, an open-source database that runs next to it. Sealward encrypts the content before it leaves the node, with AES-256-GCM, a widely used standard. Each entry is also bound to its place, so an entry that somebody changed or moved to another place does not open.
- **Why:** To keep several copies of data in step is hard to do right. etcd has done that for years, so we did not write it again. And whoever steals a disk or a backup of the storage has only encrypted data.
- **What it costs you:** One more program to install, watch and [back up](../install/restore-storage.md). Whoever can read the storage still sees how many entries there are, about how large they are, and when they change. Whoever can write to it can delete data, so [protect it](../install/prepare-storage.md).

<a id="sealed-after-every-start"></a>

## How Sealward is built, and why: Sealed after every start

- **What we chose:** A node is locked when it starts. It can read its data only after enough key holders have each given a [share](../glossary.md#share) of the key. With a [threshold](../glossary.md#threshold) of two of three, no single key holder can open the data.
- **Why:** The key never lies on the disk of the server. Whoever steals the computer while it is switched off, or a copy of its disks, cannot open the data.
- **What it costs you:** After every start, people must be there to unseal each node. If too many of them lose their keys, **all data is lost for good.** One person alone can also hold everything, but then this protection is gone.

For test systems there is a [key file](../glossary.md#key-file) in place of shares: the node then unseals itself. Whoever can read this file can open the data, so Sealward refuses it for a production system.

<a id="keys-that-protect-other-keys"></a>

## How Sealward is built, and why: Keys that protect other keys

The shares together make one key, and this key opens only one thing: the root key of the [cluster](../glossary.md#cluster). The root key opens a ring of data keys, and the data keys encrypt what is stored. In this way the data key can be replaced by a new one while Sealward runs, without new shares for the people. Keys for other purposes, such as the ones for tokens, are keys of their own. While a node is unsealed, the keys that open its data are only in its memory, which is locked so that they are not written to the swap area of a disk.

What it costs you: whoever controls the computer of an unsealed node can reach these keys.

<a id="refuse-unless-it-is-allowed"></a>

## How Sealward is built, and why: Refuse, unless it is allowed

- **What we chose:** What no policy allows is refused. When Sealward is not sure, it refuses as well. For example, a node that can no longer confirm that its data is current stops answering requests for data, and a new node trusts the storage only after a node that knows the cluster has [confirmed it](../install/new-node.md).
- **Why:** A mistake in a policy should shut somebody out, not let somebody in. And old data can be dangerous: it could bring back a person whom you removed.
- **What it costs you:** Sometimes Sealward refuses although nobody attacks it, for example when the network to the storage is bad. An application must be ready for that: see [errors and trying again](../developer/errors.md).

<a id="tokens-in-place-of-passwords"></a>

## How Sealward is built, and why: Tokens in place of passwords

- **What we chose:** After the sign-in, a person or a program shows a [token](../user/tokens.md), a long random text. It carries the names of policies and always has an end. Sealward keeps no copy of it that could be read.
- **Why:** A password is needed only once, at the sign-in. A stolen token is of use only until it ends, and you can end it earlier.
- **What it costs you:** Programs must ask for more time before their token ends. A lost token cannot be shown again. The light kind, the [batch token](../user/tokens.md#two-kinds-of-tokens), is not stored and cannot be ended early by itself.

Signing in with a name and a password works. Signing in an application is planned.

<a id="recorded-before-it-is-answered"></a>

## How Sealward is built, and why: Recorded before it is answered

- **What we chose:** Sealward takes a request with a valid token into its [audit log](../install/audit-device.md) before it does the work, and the answer before it sends it. If it cannot record, it refuses.
- **Why:** A record that is missing just when something went wrong is of no use.
- **What it costs you:** Without a place for the log, or with a full disk, Sealward stops serving. So watch that disk.

Three exceptions, so that you do not count on more than there is:

- The record goes first into a waiting line. The record of a sensitive action, such as a changed policy, is on the disk of the node before the answer goes out. Other records follow about ten times a second. If the computer fails at that moment, the last of them can be missing.
- If the disk hangs, sealing a node and ending tokens still work. A broken disk must not keep a stolen token alive.
- Requests without a valid token are recorded too, but in a flood of them some records are dropped and only counted.

A log that shows by itself whether somebody changed it later is planned, not built. Until then, [send a copy of the log](../install/audit-device.md#let-another-program-read-the-log) to another computer.

<a id="one-active-node-the-others-stand-by"></a>

## How Sealward is built, and why: One active node, the others stand by

- **What we chose:** In a cluster one node does the work. The others are on [standby](../glossary.md#standby-node), and one of them takes over when the active node stops.
- **Why:** With one node that makes the changes, there is always one clear order. So two nodes do not decide differently about the same token.
- **What it costs you:** More nodes give you safety, not speed. A change of the active node interrupts the service for a moment. Only an unsealed node can take over, so all of them must be unsealed. In this version a standby node does not pass requests on, so you need [a load balancer](../install/health.md#connect-a-load-balancer) that finds the active one. And the storage must survive a failure as well: etcd needs at least three computers for that.

A tested setup of three servers that goes on when one of them fails is planned for the first beta. Copies at a second site are planned for later.

<a id="separate-addresses-for-running-the-server"></a>

## How Sealward is built, and why: Separate addresses for running the server

- **What we chose:** Each address at which a node answers, a [listener](../glossary.md#listener), has a purpose. The first setup, sealing, and the steps for a new root token work only at the `admin` address. Applications and users have the `api` address.
- **Why:** The steps with the most power are then not reachable from everywhere. In the [configuration](../install/configuration-file.md) that we recommend, `admin` is a socket file, which only the computer itself can reach.
- **What it costs you:** One more address to set up, and access to the computer for these steps.

**The daily work of administrators uses the `api` address:** accounts, policies and the administrator report. A separate address for that work too is planned.

<a id="ready-for-quantum-computers-where-it-matters-first"></a>

## How Sealward is built, and why: Ready for quantum computers, where it matters first

- **What we chose:** When the `admin` address is a network address, it accepts only connections with a [hybrid key exchange](../glossary.md#hybrid-key-exchange). This joins the usual method with a newer one, which is made to resist future quantum computers. The `api` address prefers it, but also accepts older programs.
- **Why:** Somebody could record encrypted connections today and open them in many years. Both methods would have to be broken for that.
- **What it costs you:** Many programs do not know the new method yet and cannot connect to an `admin` network address. A socket file has no such condition.

The certificates with which a server proves who it is still use the usual methods only.

<a id="nobody-has-all-power-for-long"></a>

## How Sealward is built, and why: Nobody has all power for long

- **What we chose:** The first token, the [root token](../glossary.md#root-token), may do nearly everything. It ends when you finish the first setup, and at the latest after one hour. From then on people work with [built-in roles](../install/administrator-report.md#the-built-in-roles), each with a part of the rights. No role can read your secrets by itself, and no role can give a role to somebody else.
- **Why:** One stolen password should not be enough to take everything.
- **What it costs you:** Some tasks, such as a new administrator, need a new root token. For that, enough holders of [recovery shares](../glossary.md#recovery-share) must come together. If they work together, they can have all power again, for one hour. The audit log shows it.

<a id="no-contact-to-the-outside"></a>

## How Sealward is built, and why: No contact to the outside

- **What we chose:** Sealward connects only to what you have named: the storage, and the places for the audit log, which are on the same computer in the normal settings. It sends no usage figures, looks for no updates, and has no licence check. These pages also load nothing from other websites.
- **Why:** What is never sent cannot be read by somebody else. And Sealward works in a network without internet access.
- **What it costs you:** Sealward does not tell you about a new version. You must look for security updates yourself.

<a id="read-on"></a>

## How Sealward is built, and why: Read on

- [What Sealward does not protect against](limits.md)
- [What you need](../install/requirements.md), if you want to install it
- [Glossary](../glossary.md)
