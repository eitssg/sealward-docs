---
title: "Release notes (draft)"
guide: "Look up"
page: "release-notes.html"
version: "development, not released"
status: "draft"
---

<a id="release-notes-draft"></a>

# Release notes (draft)

> Warning: **There is no release yet.** This page collects what people must know before they install the first one, or update a build from before it. It can still change.

<a id="before-you-update-an-earlier-build"></a>

## Release notes (draft): Before you update an earlier build

<a id="stop-all-nodes-first"></a>

### Release notes (draft): Stop all nodes first

The new version stores part of its data in a new form: the list of what is connected at which path. An older [node](glossary.md#node) cannot read it.

> Warning: **There is no way back to the older version.** The only way back is to restore the backup of the [storage](glossary.md#storage) that you made before the update. Everything that was stored after that backup is then lost, and the nodes need [some steps](install/restore-storage.md) before they accept the restored storage.

1. Make sure that enough [key holders](glossary.md#key-holder) have time. Every node is locked after its start.
2. [Check the path of the audit log](#check-the-path-of-the-audit-log), as described below.
3. **Stop every old node.** Do not update one node after the other. An old node that still runs goes on with the old list, so it does not see what changes.
4. Make a backup of the storage, with the tools of the storage. The storage itself goes on running. Because all nodes are stopped, nothing is missing in this backup. Make sure that it worked before you go on.
5. Start the new version on a node that ran before and still has its state folder, and [unseal it](install/unseal-seal.md#unseal-a-node). Wait until its [health](install/health.md) is 200. Then do the same with the others; each must answer 429. If a node says that it `has no sentinel mark of this cluster`, see [if the node goes on waiting](install/new-node.md#if-the-node-goes-on-waiting).

During this time applications get no answer.

<a id="check-the-path-of-the-audit-log"></a>

### Release notes (draft): Check the path of the audit log

An audit log may no longer lie in a folder with the configuration file, with a key file, or with the certificates and keys for the storage, and also not in any folder below one of these. Such a log gets no more records after the update, and in time the node refuses requests.

If your log lies there, move the other files before you update. See [which folders are closed](install/audit-device.md#1-make-a-folder-on-every-node) and [how to move the files](install/audit-device.md#an-audit-file-is-in-a-folder-of-the-server).

<a id="a-storage-without-the-marker-is-refused"></a>

### Release notes (draft): A storage without the marker is refused

Sealward now writes a marker into the storage at the first setup. With it, a node notices that the storage was replaced by older data. If an earlier build stopped before it had written the marker, every node of the new version stays locked and says `sealward: critical: local state shows sentinel rollback: node sealed`. What to do is described in [the backup has no marker](install/restore-storage.md#the-backup-has-no-marker).

<a id="know-this-before-you-store-anything"></a>

## Release notes (draft): Know this before you store anything

<a id="after-a-restore-nobody-can-sign-in-at-first"></a>

### Release notes (draft): After a restore, nobody can sign in at first

When the storage was restored from a backup, Sealward ends all tokens and keeps the sign-in closed, until a root token from the holders of the recovery shares says that the accounts are checked. **Without enough recovery shares, nobody can sign in any more.** See [after restoring the storage from a backup](install/restore-storage.md).

<a id="a-new-node-waits-for-a-node-that-knows-the-cluster"></a>

### Release notes (draft): A new node waits for a node that knows the cluster

A node on a new computer, or one that lost its state folder, no longer trusts the storage by itself. After the unseal it serves nothing until the active node has answered it, which normally takes some seconds. Without an answer it locks itself after 10 minutes. This was tried with etcd on one computer, not yet with etcd on three. For you this means:

- **Keep the state folder on a disk or volume that lasts.** If no node has its state folder any more, the only way back ends all tokens and closes the sign-in. Without enough recovery shares, nobody can sign in any more.
- **After all nodes were stopped, first unseal a node that ran before.**
- **When you add nodes, keep the first one running** until every new node answers 429 for its health.

See [when a node is new, or lost its state folder](install/new-node.md).

<a id="too-many-lost-unseal-keys-mean-that-all-data-is-lost"></a>

### Release notes (draft): Too many lost unseal keys mean that all data is lost

Nobody can open the data then, also not the makers of Sealward. With three key holders this is so when two keys are lost.

This version cannot replace unseal shares or escrow shares. Only recovery shares can go to other people. So everybody makes a second copy of their private key at the beginning. See [set Sealward up for the first time](install/first-setup.md#choose-the-people) and [when a key holder leaves, or a key is lost](install/replace-key-holder.md).

<a id="which-systems-it-runs-on"></a>

### Release notes (draft): Which systems it runs on

The server runs on Linux only. The command `sealward` is planned for Windows and macOS too in this version, but it is not ready there. Until it is, every key holder needs a computer with Linux. See [what you need](install/requirements.md#linux-and-a-user-account).

<a id="smaller-limit-for-some-requests"></a>

### Release notes (draft): Smaller limit for some requests

A request that ends tokens or leases, or that seals a node or makes it hand over its active role, can have a body of at most 1 MiB. A larger one gets the code 413. For most other requests the limit stays at 32 MiB. See [all limits](developer/requests.md#limits).

<a id="new-commands-for-people-and-administrators"></a>

## Release notes (draft): New commands for people and administrators

The program `sealward` now does these tasks. Before, they needed `curl`:

| Command | What it does |
| --- | --- |
| `sealward login`, `sealward logout` | [Try a password, or stay signed in, and sign out](user/sign-in.md) |
| `sealward change-password` | [Change your own password](user/sign-in.md#change-your-own-password) |
| `sealward admin create` | [Make an account](install/first-setup.md#11-make-an-account-for-each-security-administrator) for a security administrator, an administrator or an auditor |
| `sealward admin report` | [Read the administrator report](install/administrator-report.md) in plain words. The exit code 9 means that something needs action. |

**If you use `sealward setup finish` in a script, add `--yes`.** The command now asks before it ends the root token. Without a terminal and without `--yes` it stops, and nothing is changed.
