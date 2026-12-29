---
title: "Prepare the computer"
guide: "Installation guide"
page: "install/prepare-computer.html"
version: "development, not released"
status: "current"
---

<a id="prepare-the-computer"></a>

# Prepare the computer

This page makes the user account, the folders and the place for the programs on one Linux computer. Do it on every computer that will be a [node](../glossary.md#node). It takes a few commands and changes nothing outside Sealward’s own places.

<a id="what-you-need"></a>

## Prepare the computer: What you need

- A Linux computer that meets the [requirements](requirements.md), and access to it as its administrator (`sudo`).
- The two programs: `vault-bin`, which is the server, and `sealward`, the tool for the command line.

> Warning: **There is no release to download yet.** For now you get the two programs only by building them from the source code of the project. Do not take them from anywhere else.

<a id="steps"></a>

## Prepare the computer: Steps

<a id="1-make-the-service-account"></a>

### Prepare the computer: 1. Make the service account

```
sudo useradd --system --user-group --no-create-home \
  --home-dir /var/lib/sealward --shell /usr/sbin/nologin sealward
```

The [service account](requirements.md#linux-and-a-user-account) `sealward` gets a group with the same name. Nobody can sign in to the computer with this account. Use it for nothing else.

<a id="2-make-the-folders"></a>

### Prepare the computer: 2. Make the folders

```
sudo install -d -m 0700 -o sealward -g sealward /etc/sealward
sudo install -d -m 0700 -o sealward -g sealward /var/lib/sealward
sudo install -d -m 0700 -o sealward -g sealward /var/lib/sealward/state
```

| Folder | What goes into it |
| --- | --- |
| `/etc/sealward` | The configuration file, the certificates and their keys |
| `/var/lib/sealward/state` | The [state folder](requirements.md#two-folders). It must be on a disk that lasts, because a node that loses it [no longer trusts the storage](new-node.md). |

Only the service account can open them. To look into one, use `sudo`.

You do not make the run folder `/run/sealward` here. It would be gone after the next start of the computer. The [service](service.md) makes it each time.

<a id="3-put-the-programs-in-place"></a>

### Prepare the computer: 3. Put the programs in place

In the folder in which the two programs are:

```
sudo install -m 0755 -o root -g root vault-bin sealward /usr/local/bin/
```

They belong to `root`, so the service account can run them, but cannot change them.

<a id="4-make-the-names-known"></a>

### Prepare the computer: 4. Make the names known

These pages use names for the computers: `storage.example.com` for the [storage](../glossary.md#storage) and `sealward.example.com` for the node. Choose your own names. Each computer must be able to find the address that belongs to a name:

- the node must find the name of the storage,
- the computer of everybody who uses Sealward must find the name of the node.

The best way is an entry in the DNS of your network. Ask the person who looks after it. For a trial, you can write the names into the file `/etc/hosts` instead, on each computer that needs them. Use your own names and addresses:

```
echo '192.0.2.20 storage.example.com' | sudo tee -a /etc/hosts
echo '192.0.2.10 sealward.example.com' | sudo tee -a /etc/hosts
```

Run each line only once: `tee -a` adds a line to the end of the file each time.

<a id="check"></a>

## Prepare the computer: Check

```
id sealward
sudo ls -ld /etc/sealward /var/lib/sealward /var/lib/sealward/state
sudo -u sealward /usr/local/bin/sealward version
getent hosts storage.example.com sealward.example.com
```

You should see the account with its group, three folders that begin with `drwx------` and belong to `sealward`, the version of the tool, and one line with the right address for each name.

<a id="if-it-does-not-work"></a>

## Prepare the computer: If it does not work

| What you see | What to do |
| --- | --- |
| `useradd` says that the user already exists | Check with `id sealward` that it is really the account for Sealward. Then go on with step 2. |
| `sudo` does not find `vault-bin` or `sealward` | On some systems `sudo` does not look into `/usr/local/bin`. Write the full path, for example `/usr/local/bin/vault-bin`, also on the other pages. |
| `getent` shows no line for a name | The name is not known on this computer. Do step 4 again and look for a spelling mistake. |
| `Permission denied` when you start a program | The disk may not allow programs. Look for `noexec` in the settings of that disk. |

<a id="next-step"></a>

## Prepare the computer: Next step

[Make the certificates](certificates.md).
