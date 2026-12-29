---
title: "What you need"
guide: "Installation guide"
page: "install/requirements.html"
version: "development, not released"
status: "current"
---

<a id="what-you-need"></a>

# What you need

Check this list before you install Sealward. Each point is something a [node](../glossary.md#node) needs at its first start. If one is missing, the node refuses to start and says why in one line.

> Warning: **Sealward is still being built. Do not keep real secrets in it yet.**

<a id="in-short"></a>

## What you need: In short

- A Linux computer or container, with a user account that is used only for Sealward.
- Permission for that account to lock memory.
- Two folders on a local disk.
- An etcd database that is reached over TLS, with access control switched on.
- Certificates for the storage and for the addresses at which Sealward answers.

<a id="linux-and-a-user-account"></a>

## What you need: Linux and a user account

The server runs on Linux only. Give it a user account of its own, without other tasks. These pages call it the **service account** and use the name `sealward` in examples. Do not run Sealward as `root`.

[Key holders](../glossary.md#key-holder) use the command `sealward` on their own computers. It is planned for Windows and macOS too, but it is not ready there. Until it is, a key holder needs a computer with Linux. On Windows, key holders use the Linux command inside WSL 2, the Linux that runs within Windows; nobody has tried this yet.

Some commands on these pages begin with `sudo -u sealward`, which means that they run as the service account. **Only a person who has full `sudo` rights on the computer anyway does this.** Do not make a limited `sudo` rule for it, and give no such right to [key holders](../glossary.md#key-holder): whoever acts as the service account can read its keys.

The configuration file and all key files must belong to the service account. Nobody else may be able to read them.

<a id="locked-memory"></a>

## What you need: Locked memory

Sealward keeps keys in memory. They must never be written to the swap area of a disk, where they could be found later. Linux can prevent that: a program may *lock* memory, if it is allowed to.

The best choice is to let the program lock all its memory. Do one of these:

- set the limit for locked memory (`memlock`) of the service account to unlimited, or
- give the program the Linux capability `CAP_IPC_LOCK`.

If you cannot do that, switch swap off for the computer or the container. The node then locks only the small part that holds the keys, and that must still be allowed.

If the protection is not there, the node stops with one of these lines:

- `key memory could not be locked`: it may not lock even the small part.
- `secret memory is not protected: memory could not be locked and swap is not off for this process`: it may not lock all its memory, and swap is on.

When it works, the node says `memory: key arena locked; heap locked`, or `memory: key arena locked; heap not locked, swap is off for this process`.

<a id="memory"></a>

## What you need: Memory

With the normal settings a node needs about 850 MiB of memory at the least, and somewhat more on a computer with many processors. Most of it is room for a copy of the stored data. It is not all used from the start.

If the node runs in a container with a memory limit, it compares its settings with that limit when it starts, and refuses to start if they do not fit. You can then raise the limit, or make the copy smaller. This takes five settings that must fit each other. The page about [the configuration file](configuration-file.md#sizes-and-memory) shows values for a small container.

<a id="two-folders"></a>

## What you need: Two folders

| Folder | Normal place | What is in it |
| --- | --- | --- |
| State folder | `/var/lib/sealward/state` | Small protected records of this node, and audit records on their way to an [audit device](../glossary.md#audit-device) |
| Run folder | `/run/sealward` | Files that matter only while the node runs |

The **state folder** must

- be on a local disk with the file system ext4 (or ext2, ext3), XFS or Btrfs. A network drive is refused;
- belong to the service account and have the mode `0700`, so that nobody else can open it;
- be used by one node only;
- stay when the computer restarts or the container is replaced. So a container needs a volume of its own for it that lasts.

A node that lost its state folder no longer trusts the storage. It serves nothing until an active node has answered it. **If it is the only node, the way back ends all tokens and closes the sign-in,** and it needs the holders of the [recovery shares](../glossary.md#recovery-share). See [when a node is new, or lost its state folder](new-node.md).

Both folders must be there before the node starts, because the service account may normally not make folders in `/var/lib` or `/run`. [Prepare the computer](prepare-computer.md) shows the commands for the state folder.

Most Linux systems empty `/run` when the computer starts. So the run folder must be made again before each start. The [service](service.md) in this guide does that for you.

> Warning: **Do not delete the state folder, and do not share it between nodes.** It holds what this node remembers of the cluster, records of what happened on this node, and audit records that may not be delivered yet. Deleted records cannot be brought back.

<a id="storage"></a>

## What you need: Storage

Sealward keeps its data in etcd, a separate open-source database. In these pages it is called the [storage](../glossary.md#storage). Sealward encrypts its data before it sends it there. You run the storage yourself; it is not part of Sealward.

Sealward asks this of the storage:

- **It is reached over TLS.** Every address begins with `https://`. Each node proves who it is with a certificate of its own.
- **Access control is switched on.** The account of the node may read and write only names that begin with `rv/`. A node refuses to start if its account is an administrator of the storage, or if access control is off.
- **Nodes connect to it directly.** Do not put a load balancer or a proxy between a node and the storage. It could make a write that succeeded look like one that failed.
- **It accepts requests of at least 2 MiB.** [Prepare the storage](prepare-storage.md) sets 4 MiB.

<a id="certificates"></a>

## What you need: Certificates

You need two sets of files in PEM format. If you do not have them, [make the certificates](certificates.md) yourself.

**For the storage,** three files:

- the certificate of the authority that signed the storage’s certificate,
- a certificate for the node,
- the private key of that certificate.

All three, also the two that are not secret, must belong to the service account, be closed to everybody else, and be no larger than 64 KiB.

**For each network address at which Sealward answers,** two files: a certificate and its private key.

- The key is an ECDSA key on the curve P-256 or P-384, or an RSA key of at least 3072 bits.
- The certificate is valid today, belongs to the key, and is not the certificate of an authority.
- The file may hold up to four certificates: the one of the server first, then those that link it to the authority.
- The key file belongs to the service account and is closed to everybody else.

<a id="network-addresses"></a>

## What you need: Network addresses

A node needs at least two [listeners](../glossary.md#listener):

| Purpose | Who uses it | Usual address |
| --- | --- | --- |
| `api` | Applications and users | Port 8200 |
| `api`, a second one | The key holders, when they unseal the node | Port 8210 on `127.0.0.1`, which only the computer itself can reach |
| `admin` | The people who run Sealward | A socket file on the computer itself, or a second port that only they can reach |

Keep the port after each `api` port free. For the ports 8200 and 8210 that is 8201 and 8211: Sealward reserves them for later use and refuses another listener there. If `admin` gets a port, use, for example, 8220.

If the `admin` listener has a network address, the program that connects to it must know a new kind of key exchange that also resists future quantum computers (`X25519MLKEM768` or `SecP256r1MLKEM768`). Many programs do not know it yet. A socket file has no such condition.

<a id="next-steps"></a>

## What you need: Next steps

Do these in order:

1. [Prepare the computer](prepare-computer.md): the service account, the folders and the programs.
2. [Make the certificates](certificates.md).
3. [Prepare the storage](prepare-storage.md).
4. Write [the configuration file](configuration-file.md).
5. [Run Sealward as a service](service.md).
6. [Set Sealward up for the first time](first-setup.md).
7. [Switch on the audit log](audit-device.md).
