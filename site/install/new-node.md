---
title: "When a node is new, or lost its state folder"
guide: "Installation guide"
page: "install/new-node.html"
version: "development, not released"
status: "draft"
---

<a id="when-a-node-is-new-or-lost-its-state-folder"></a>

# When a node is new, or lost its state folder

> Warning: **Draft.** Nobody has followed the steps on this page from beginning to end yet. That a new node waits and then joins was tried with etcd on one computer, not yet with etcd on three. Try it with test data first.

Each [node](../glossary.md#node) remembers in its [state folder](requirements.md#two-folders) what it has seen of the [cluster](../glossary.md#cluster). A node without this memory cannot know whether the [storage](../glossary.md#storage) holds the newest data, or an old copy that somebody put back. So it does not trust the storage. It waits for a node that knows the cluster.

This is so for

- a node on a new computer,
- a node whose state folder was lost, emptied or [moved aside](#move-the-state-folder-aside),
- a container that was replaced without keeping the state folder.

<a id="what-such-a-node-does"></a>

## When a node is new, or lost its state folder: What such a node does

1. You unseal it as usual, or it unseals itself with a [key file](../glossary.md#key-file).
2. It serves nothing and does not become the [active node](../glossary.md#active-node). Its [health](health.md) is 503. It asks the active node for a proof that the cluster is alive.
3. When the active node answers, the new node joins, and its health is 429. This normally takes some seconds. Several new nodes join one after the other.
4. If no active node answers for 10 minutes, it locks itself. Time in which it cannot read the storage does not count.

No token ends when a node joins in this way.

> Warning: **`sealward status` does not show that a node waits.** It says `The server is unlocked. This node is on standby`, although the node serves nothing yet. Ask for the [health](health.md#ask-a-node) of this node, at its own address: only 429 or 200 means that it is ready.

<a id="add-a-node-to-a-cluster"></a>

## When a node is new, or lost its state folder: Add a node to a cluster

You need a cluster that is [set up](first-setup.md), with an active node that you leave running, and enough [key holders](../glossary.md#key-holder) to unseal the new node.

> Warning: **Keep a node that already works running until every new node answers 429.** If you stop it earlier, the new nodes cannot join, and none of them takes over.

1. On the new computer, [prepare the computer](prepare-computer.md), put the [certificates](certificates.md#which-file-goes-where) in place, write [the configuration file](configuration-file.md), and [run the service](service.md). The certificate for users must hold the name and address of this node. The [settings that must stay the same](configuration-file.md#settings-that-must-stay-the-same) are as on the other nodes.
2. [Make the folder for the audit log](audit-device.md#1-make-a-folder-on-every-node) on it, and a [login for each key holder](unseal-seal.md#make-a-login-for-each-key-holder).
3. **Do not run `sealward init` on it.** The new node belongs to the cluster that is there. If its health is 501, its storage address or its `product_prefix` is wrong: correct it first.
4. Check that one of the other nodes answers 200 for its [health](health.md).
5. [Unseal the new node](unseal-seal.md#unseal-a-node), with the same shares as the others.
6. Ask for the health of the new node until it is 429.
7. Only then add the next node, or stop another one.

If the health stays 503, see [if the node goes on waiting](#if-the-node-goes-on-waiting).

<a id="if-the-node-goes-on-waiting"></a>

## When a node is new, or lost its state folder: If the node goes on waiting

Look at the messages of the node that waits:

```
sudo journalctl -u sealward -n 100
```

| The line | When | What it means |
| --- | --- | --- |
| `sealward: critical: no local state found: this node serves nothing until the active node has proved the storage to it` | At the unseal | The node has no memory of a cluster. **If this node ran before, its state folder was lost or removed: find out why.** |
| `sealward: critical: first use: this node took its marks over from the cluster` | When the node joins | The active node has answered. From now on this node remembers the cluster. |
| `sealward: this node has no sentinel mark of this cluster: it asks the active node and does not take the lead` | At once | The node waits. |
| `sealward: critical: no active node answers this new node:`, and more text | After one minute | Nobody has answered. See below. |
| `sealward: critical: no active node answered for 10 minutes: this node seals itself.`, and more text | After 10 minutes | The node has locked itself. |

**If any node still has its state folder from before,** start and [unseal](unseal-seal.md#unseal-a-node) that node. It becomes active, and the new node joins. No token ends. If the new node has locked itself already, unseal it again; one with a key file needs [`keyfile-unseal`](#unseal-a-key-file-node-that-stays-locked).

**If an active node runs** and the new node waits all the same, check that both use the same storage and the same `product_prefix`, and run the same version of Sealward.

**If no node has its state folder any more,** go on with the next part.

<a id="if-no-node-has-its-state-folder-any-more"></a>

## When a node is new, or lost its state folder: If no node has its state folder any more

This is so when a cluster has one node and that node lost its state folder, or when all nodes lost theirs. There is one way back. It tells one node, on purpose, to trust the storage as it is.

> Warning: **This ends all tokens and closes the sign-in for everybody,** and it cannot be undone. Only enough holders of [recovery shares](../glossary.md#recovery-share) can open the sign-in again. **Without them nobody can sign in any more, also no administrator.** Check their shares first.

> Warning: **Do this only if you know why the state folder is gone, and that nobody has changed the storage.** The node then accepts what is there, also if a stranger has put it there. If you are not sure, leave all nodes locked and keep the storage and the messages.

The steps are on the page [after restoring the storage from a backup](restore-storage.md), also if you restored nothing:

1. Do its [step 1](restore-storage.md#1-be-sure-of-the-reason) and [step 2](restore-storage.md#2-close-the-port-then-stop-all-nodes): check the shares, close the port, stop all nodes. The shares that count are the present ones.
2. Leave out step 3. There is no backup to put back.
3. Do [step 4](restore-storage.md#4-tell-the-nodes-that-this-is-right) on **one** node only, and all further steps after it. Write the true reason into the command, for example `--reason "state folder lost, disk replaced"`.

<a id="unseal-a-key-file-node-that-stays-locked"></a>

## When a node is new, or lost its state folder: Unseal a key-file node that stays locked

A node with a [key file](../glossary.md#key-file) that has locked itself stays locked, also after a restart. Its messages say `this node is held sealed since`, with the time. First find out why it locked itself. If the reason was that no active node answered, and there is an active node now, run this on the locked node, together with a [witness](restore-storage.md#the-witness), and with your own two names and your own reason:

```
sudo -u sealward vault-bin keyfile-unseal /etc/sealward/sealward.conf \
  --operator amina --witness ben --reason "an active node runs again"
```

The answer must be `keyfile-unseal: applied`.

<a id="if-the-state-file-cannot-be-read"></a>

## When a node is new, or lost its state folder: If the state file cannot be read

The node then stays locked and says `sealward: critical: local state unusable`, with a cause:

| Cause | What to do |
| --- | --- |
| `cause=read` | The disk may be slow or broken. Repair it. The node tries again every 10 seconds by itself. |
| `cause=newer-version` | An older version of Sealward runs than the one that wrote the file. Start the right version. Reset nothing. |
| `cause=decode`, or a disk that you cannot repair | The file is damaged. Go on below. |

For a damaged file, it matters whether another node is active:

- **Another node is active** and answers 200 for its health: [move the state folder aside](#move-the-state-folder-aside). The node then joins like a new one, and nobody has to sign in again.
- **No other node can become active:** the only way is `mark-reset` with `--mark all`, as in [if no node has its state folder any more](#if-no-node-has-its-state-folder-any-more). **It ends all tokens and closes the sign-in, and you need the holders of the recovery shares.** Do not move the folder. The node keeps the damaged file under the name `local-state.corrupt-` and a number. Keep it too: it can help to find the cause. A node with a key file then also needs [`keyfile-unseal`](#unseal-a-key-file-node-that-stays-locked).

<a id="move-the-state-folder-aside"></a>

## When a node is new, or lost its state folder: Move the state folder aside

> Warning: **Do this only on a node that is not needed, while another node is active,** and only when a page of this guide sends you here. Never do it to get rid of a line with the word `rollback`: that line is a warning about the storage, and the node would forget what it has seen.

**Not if the node was locked on purpose,** by a person or because it found something wrong: its messages then say `this node is held sealed since`. The folder also remembers that lock. Without the folder, a node with a [key file](../glossary.md#key-file) unlocks itself at the next start. Find the reason for the lock first. Do not do it either while a [restore](restore-storage.md) is not finished.

Do it together with a second person, the [witness](restore-storage.md#the-witness), and write down the date, both names, the node, and the reason. The server cannot record this step for you.

Audit records that wait in the old folder are not sent any more. So move the folder, and never delete it. If the state folder is a disk or volume of its own, it cannot be moved like this: attach a new, empty volume in its place, and keep the old one.

On the node whose state folder you move, with the date of today in the name:

```
sudo systemctl stop sealward
sudo mv /var/lib/sealward/state /var/lib/sealward/state-old-2030-01-31
sudo install -d -m 0700 -o sealward -g sealward /var/lib/sealward/state
sudo systemctl start sealward
```

Then [unseal the node](unseal-seal.md#unseal-a-node) and ask for its [health](health.md), until it is 429.

<a id="so-that-this-does-not-happen"></a>

## When a node is new, or lost its state folder: So that this does not happen

- **Keep the state folder on a disk or volume that lasts.** In a container it needs a volume of its own that stays when the container is replaced. Each node has its own.
- **After all nodes were stopped, first unseal a node that ran before.** See [start again after all nodes were stopped](stop-restart.md#start-again-after-all-nodes-were-stopped).
- **Have at least two nodes for real use.** If one loses its state folder, it joins the other.
- **Know that enough holders of recovery shares can be found,** and keep `generate-root` in the [configuration file](configuration-file.md#a-way-back-to-a-root-token). Without both there is no way back when no node has its state folder.
