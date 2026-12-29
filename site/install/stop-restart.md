---
title: "Stop and restart a node"
guide: "Installation guide"
page: "install/stop-restart.html"
version: "development, not released"
status: "current"
---

<a id="stop-and-restart-a-node"></a>

# Stop and restart a node

You stop a [node](../glossary.md#node) to change its settings, to put in a new certificate, or to work on the computer. This page shows how to do that without harm.

> Warning: **A node is locked after every start.** Before you stop it, make sure that enough [key holders](../glossary.md#key-holder) can bring their [shares](../glossary.md#share). If too few shares can be found, nobody can unseal the node again. Only a node with a [key file](../glossary.md#key-file) unseals itself.

<a id="what-happens-when-a-node-stops"></a>

## Stop and restart a node: What happens when a node stops

- It takes no new connections.
- Requests that are being answered get up to five seconds to finish.
- The keys in its memory are gone. The data in the [storage](../glossary.md#storage) stays as it is.
- If it was the [active node](../glossary.md#active-node), a [standby node](../glossary.md#standby-node) takes over, if there is one that is unsealed.

<a id="stop-one-node"></a>

## Stop and restart a node: Stop one node

You need access to the computer as its administrator.

1. Look at the state of the other nodes, as shown in [Is the server healthy?](health.md) If you have a cluster, at least one other node should answer 429, which means that it is ready to take over. With a single node, tell the users: there will be an interruption.

2. If you changed the configuration file, [check it](configuration-file.md#check-the-file) now, while the node still runs. Also make sure that you did not change one of the [settings that must stay the same](configuration-file.md#settings-that-must-stay-the-same).

3. Stop the node. If you [run it as a service](service.md), use `sudo systemctl stop sealward`. A container system has a command of its own. Both send the program the signal `TERM`. By hand, with the process number in place of `12345`:

   ```
   sudo kill -TERM 12345
   ```

4. Wait until the program has ended. This normally takes a few seconds, with a slow disk up to half a minute.

Give the service manager at least 45 seconds before it ends the program by force. Many service managers and container systems wait for a shorter time if you do not change this.

> Warning: **Do not use `kill -9`, and do not send the signal twice.** The program then ends at once. Requests that were being answered are cut off, and audit records that had not reached the disk can be lost.

<a id="check"></a>

### Stop and restart a node: Check

A node that was stopped in the right way ends with the exit code 0. Other codes tell you what happened:

| Exit code | Meaning |
| --- | --- |
| 0 | Stopped in the right way. |
| 1 | The node refused to start. The line it printed says why. |
| 2 | The command was written in the wrong way. |
| 70 | The part of the program that does the encryption found an error in itself and stopped the node for safety. |
| 130 or 143 | A second signal ended the program at once. |

<a id="start-it-again"></a>

## Stop and restart a node: Start it again

1. Start the service:

   ```
   sudo systemctl start sealward
   ```

   With another service manager, let it run this command as the [service account](requirements.md#linux-and-a-user-account): `vault-bin server /etc/sealward/sealward.conf`

2. Ask for its [health](health.md). The code 503 and `"sealed": true` are normal now.

3. Let the key holders [unseal the node](unseal-seal.md#unseal-a-node).

4. Ask for its health again. You should see 200 for the active node or 429 for a standby node.

In a cluster, restart one node at a time. Go on to the next one only when the first is unsealed and answers 200 or 429.

<a id="stop-all-nodes-in-an-emergency"></a>

## Stop and restart a node: Stop all nodes in an emergency

If you believe that a stranger holds a powerful token, or could read the memory of a node, stop every node. Sealing or stopping one is not enough, because the others go on answering.

1. Stop all nodes at nearly the same time. In a container system, set the number of containers to zero. A single container that you delete would be started again.
2. If the nodes have a key file, take the file away. Otherwise the next start opens the data again.
3. Keep the storage, the messages of the nodes and their state folders. You need them to find out what happened.
4. Start again only when you know the cause, and in the [right order](#start-again-after-all-nodes-were-stopped).

Stopping does not end any token. A stolen token that has not expired works again after the next unseal, until you [revoke it](../user/tokens.md#end-a-token).

<a id="start-again-after-all-nodes-were-stopped"></a>

## Stop and restart a node: Start again after all nodes were stopped

Do this after a power cut, after work on all computers, or after an emergency stop.

1. **First start and unseal a node that ran before** and still has its [state folder](requirements.md#two-folders). Wait until its [health](health.md) is 200.
2. Then start and unseal the others, one after the other. Each of them must answer 429.

A new node, or one that lost its state folder, does not become active by itself. If you unseal it first, it serves nothing. It joins when a node that ran before is active, and it locks itself if none comes within 10 minutes. No data and no token is lost by this. What to do then is on the page [when a node is new, or lost its state folder](new-node.md#if-the-node-goes-on-waiting).

> Warning: **Did you put back a backup of the storage while the nodes were stopped?** Then do not unseal any node yet. Follow [after restoring the storage from a backup](restore-storage.md).

<a id="if-the-node-does-not-start"></a>

## Stop and restart a node: If the node does not start

It prints a line that begins with `sealward:` and ends. If the cause is the address of a listener, the state folder, the storage or one of the files for the storage, a second line names the one that is meant and says what to check. These are the most common first lines. For mistakes in the file, see [the configuration file](configuration-file.md#if-the-node-refuses-the-file).

| The line says | What to do |
| --- | --- |
| `the storage member cannot be reached` | Check that the storage runs, and its address, name and certificates. Check also that the account of the node is not an administrator of the storage. |
| `a storage certificate or key file cannot be read` | Check owner and mode of the three storage files. |
| `listener 1: cannot bind` | Another program uses the address, or the address does not belong to this computer. The number is the place of the listener in the file. |
| `listener 2: cannot bind (permission denied)`, for a `unix` listener | The folder of the socket file is missing. This happens after a restart of the computer, because `/run` is then empty. Make the run folder again, as shown [below](#if-the-run-folder-is-gone). |
| `listener 1:` and a text about a certificate | Check the certificate and the key: dates, order, owner and mode. |
| `the seal in the configuration does not match the seal of the cluster` | Write the `seal` group as it was at the first setup. |
| `the posture of the configuration differs from the one recorded at init` | Only with a key file: a safety setting was changed. The line names it. Set it back. With key holders, see [below](#if-the-unseal-is-refused). |
| `local state:` and a text | The state folder cannot be used. Check that it is on a local disk, belongs to the service account, has the mode `0700`, and is not used by a second node. |
| `key memory could not be locked` | See [locked memory](requirements.md#locked-memory). |
| begins with `vault-bin: a loader or resolver environment variable is set` | Remove variables such as `LD_PRELOAD` or `LD_LIBRARY_PATH` from the way you start the program. |

The signal `HUP`, which makes some programs read their settings again, does nothing here.

<a id="if-the-run-folder-is-gone"></a>

### Stop and restart a node: If the run folder is gone

```
sudo install -d -m 0700 -o sealward -g sealward /run/sealward
```

Then start the node again. The [service](service.md) in this guide makes the folder at every start, so this is needed only if you start the program in another way.

<a id="if-the-unseal-is-refused"></a>

## Stop and restart a node: If the unseal is refused

The node starts, but the unseal ends with the code 500 and `the posture of the configuration differs from the one recorded at init`. A safety setting in the file is not what it was at the first setup, and the node stays sealed.

1. Read the messages that the node prints. A line that ends with `part:` and a name tells you which setting it is.
2. Set it back in the configuration file.
3. Restart the node, and let the key holders unseal it again.
