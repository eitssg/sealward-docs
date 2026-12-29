---
title: "Prepare the storage"
guide: "Installation guide"
page: "install/prepare-storage.html"
version: "development, not released"
status: "current"
---

<a id="prepare-the-storage"></a>

# Prepare the storage

Sealward keeps its encrypted data in etcd, a separate open-source database. In these pages it is called the [storage](../glossary.md#storage). This page sets the storage up so that only your nodes can use it, and so that each node can touch only Sealward’s own data.

The page describes one storage computer. That is enough to try Sealward out. If its disk fails, all secrets are lost, also with a cluster of several nodes. For real use, etcd can run on three or more computers. How to do that is described in the documentation of etcd.

<a id="what-must-be-true"></a>

## Prepare the storage: What must be true

If you already run etcd, check these points. A node needs all of them:

- etcd answers only over TLS and asks every caller for a certificate.
- The access control of etcd is on.
- The certificate of the node has the name of an etcd user, here `sealward-node`. This user may read and write the names that begin with `rv/`, and nothing else.
- etcd accepts requests of at least 2 MiB. Its normal limit is lower.
- No proxy and no load balancer stands between the node and etcd.

`rv/` is the normal value of the setting `product_prefix`. If you change the setting, use the same text here.

<a id="what-you-need"></a>

## Prepare the storage: What you need

- The programs `etcd` and `etcdctl`, installed on the storage computer as the documentation of etcd says.
- The files from [make the certificates](certificates.md#carry-the-files-to-the-computers), on the storage computer: `ca.pem`, `etcd-server.crt`, `etcd-server.key`, `etcd-root.crt` and `etcd-root.key`. On this page, `ca.pem` is always the one of the folder `storage-authority`.
- Access to the storage computer as its administrator.

> Warning: **Do these steps on a new, empty etcd.** Switching the access control on in an etcd that other programs use shuts these programs out until they have users of their own.

<a id="steps"></a>

## Prepare the storage: Steps

<a id="1-make-the-account-and-the-folders"></a>

### Prepare the storage: 1. Make the account and the folders

etcd gets an account of its own, here `etcd`. If you installed it as a package of your Linux system, the account may be there already. Look with `id etcd`. If it says `no such user`, make it:

```
sudo useradd --system --user-group --no-create-home \
  --home-dir /var/lib/etcd --shell /usr/sbin/nologin etcd
```

Then make the data folder. All data of Sealward will be in it, so use a disk that you trust and that has room.

```
sudo install -d -m 0700 -o etcd -g etcd /var/lib/etcd
```

In the folder with the files from the authority, put the ones for etcd in place:

```
sudo install -d -m 0700 -o etcd /etc/etcd-tls
sudo install -m 0600 -o etcd ca.pem etcd-server.crt etcd-server.key \
  /etc/etcd-tls/
```

<a id="2-start-etcd-with-tls"></a>

### Prepare the storage: 2. Start etcd with TLS

Give etcd these options in the way in which it is started on your computer. Replace the address and the data folder.

```
etcd --name=storage1 \
  --data-dir=/var/lib/etcd \
  --listen-client-urls=https://192.0.2.20:2379,https://127.0.0.1:2379 \
  --advertise-client-urls=https://storage.example.com:2379 \
  --cert-file=/etc/etcd-tls/etcd-server.crt \
  --key-file=/etc/etcd-tls/etcd-server.key \
  --trusted-ca-file=/etc/etcd-tls/ca.pem \
  --client-cert-auth \
  --tls-min-version=TLS1.3 \
  --max-request-bytes=4194304
```

To try it by hand, put `sudo -u etcd` before the command. etcd then runs until you close the terminal or press Ctrl+C, so do the next steps in a second terminal. For real use, let the service manager of the computer start it as the account `etcd`. The documentation of etcd shows how.

`--client-cert-auth` is the option that refuses callers without a certificate. Never leave it out.

Let a firewall allow port 2379 only for your nodes.

<a id="3-tell-etcdctl-who-you-are"></a>

### Prepare the storage: 3. Tell `etcdctl` who you are

In the folder with the files `etcd-root.crt` and `etcd-root.key`, as a user who may read them:

```
export ETCDCTL_ENDPOINTS=https://127.0.0.1:2379
export ETCDCTL_CACERT=ca.pem
export ETCDCTL_CERT=etcd-root.crt
export ETCDCTL_KEY=etcd-root.key
etcdctl endpoint health
```

The last command must say that the address is healthy. These settings count until you close the terminal.

<a id="4-make-the-administrator"></a>

### Prepare the storage: 4. Make the administrator

etcd needs an administrator named `root` before its access control can be switched on:

```
etcdctl user add root --no-password
etcdctl role add root
etcdctl user grant-role root root
```

`--no-password` means that this user can prove who he is only with a certificate.

<a id="5-make-the-user-of-the-nodes"></a>

### Prepare the storage: 5. Make the user of the nodes

```
etcdctl user add sealward-node --no-password
etcdctl role add sealward-node
etcdctl role grant-permission sealward-node readwrite rv/ --prefix=true
etcdctl user grant-role sealward-node sealward-node
```

All nodes of a cluster use this user.

<a id="6-switch-the-access-control-on"></a>

### Prepare the storage: 6. Switch the access control on

> Warning: **From now on, only the certificate with the name `root` can administer this etcd.** Keep `etcd-root.crt`, `etcd-root.key` and the key of the authority safe. Without them you cannot change its users any more.

```
etcdctl auth enable
```

<a id="check"></a>

## Prepare the storage: Check

```
etcdctl role get sealward-node
```

The answer must show `rv/` for reading and for writing, and nothing else.

Then try it as a node would. Copy `storage.crt` and `storage.key` into the folder for a moment and open a new terminal in it:

```
export ETCDCTL_ENDPOINTS=https://127.0.0.1:2379
export ETCDCTL_CACERT=ca.pem
export ETCDCTL_CERT=storage.crt
export ETCDCTL_KEY=storage.key
etcdctl get rv/ --prefix --keys-only
etcdctl get other
```

- The first `get` must end without an error. It shows nothing, because there is no data yet.
- The second one must fail with `permission denied`. If it does not, the access control is off or the user has too many rights.

Then remove the copies of `storage.crt` and `storage.key`, and also `etcd-root.crt` and `etcd-root.key`, from the storage computer. Keep the originals in the safe place of the authority.

<a id="if-it-does-not-work"></a>

## Prepare the storage: If it does not work

| What you see | What to do |
| --- | --- |
| `etcdctl` cannot connect | Check that etcd runs, and look at its messages. Check that the names and addresses in `etcd-server.ext` are right. |
| `context deadline exceeded` or `unhealthy cluster` | `etcdctl` got no good answer in time. The text does not say why. Either etcd does not run, or it refuses your certificate because another authority signed it. Check with `openssl verify -CAfile ca.pem etcd-root.crt` in the same folder: it must say `OK`. |
| `certificate required` | `etcdctl` showed no certificate. Do the `export` lines again in this terminal. |
| Later, the node says `the storage member cannot be reached` | The text has several causes: a wrong address or `server_name`, a wrong certificate, access control that is off, or a node that uses the certificate of the administrator. Do the check above with the files of the node. |

<a id="next-step"></a>

## Prepare the storage: Next step

Write [the configuration file](configuration-file.md). Its group `storage` needs the address and the name of this computer: `https://storage.example.com:2379` and `storage.example.com`.
