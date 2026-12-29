---
title: "Make the certificates"
guide: "Installation guide"
page: "install/certificates.html"
version: "development, not released"
status: "current"
---

<a id="make-the-certificates"></a>

# Make the certificates

Sealward, its [storage](../glossary.md#storage) and the programs that use them check each other with certificates. A certificate says “this key belongs to this name” and is signed by an *authority*, which both sides trust. This page makes two small authorities of your own and the four certificates that one node and one storage computer need.

If your organisation already has an authority, you can let it make the certificate for the users’ side, `server.crt`. For the storage, always use an authority that does nothing else. The reason is in the [warning below](#1-make-the-authority-for-the-storage).

<a id="what-you-will-have"></a>

## Make the certificates: What you will have

| Folder | File | For |
| --- | --- | --- |
| `storage-authority` | `ca.pem` | Shows who may talk to the storage. The storage and every node need it. |
| `storage-authority` | `etcd-server.crt`, `etcd-server.key` | The storage computer |
| `storage-authority` | `storage.crt`, `storage.key` | The node, when it talks to the storage |
| `storage-authority` | `etcd-root.crt`, `etcd-root.key` | You, when you set up the storage |
| `sealward-authority` | `ca.pem` | Everybody who uses Sealward. The examples in this documentation call it `ca.pem` too. |
| `sealward-authority` | `server.crt`, `server.key` | The node, when it talks to users and applications |

The files that end with `.key` are secret. The others are not.

<a id="what-you-need"></a>

## Make the certificates: What you need

- A computer that you trust, with the program `openssl`. It need not be the one for the node.
- The names and addresses of your computers. The examples use `storage.example.com` with 192.0.2.20, and `sealward.example.com` with 192.0.2.10.

<a id="steps"></a>

## Make the certificates: Steps

<a id="1-make-the-authority-for-the-storage"></a>

### Make the certificates: 1. Make the authority for the storage

> Warning: **Keep this authority for the storage only, and keep its `ca.key` safe.** The storage reads the name of a user from the certificate. So whoever has this key can make a certificate for the administrator of the storage, and can then change or delete all data there.

```
umask 077
mkdir storage-authority &&
cd storage-authority &&
openssl ecparam -name secp384r1 -genkey -noout -out ca.key &&
openssl req -new -x509 -key ca.key -sha384 -days 3650 \
  -subj "/CN=Example storage authority" \
  -addext "basicConstraints=critical,CA:TRUE" \
  -addext "keyUsage=critical,keyCertSign,cRLSign" -out ca.pem
```

The first line makes sure that only you can read the new files. It counts until you close the terminal, so do all steps in the same one.

If `mkdir` says that the folder already exists, nothing more happens. Then you made an authority here before. Do not make it again: a new `ca.key` would replace the old one, and you could make no more certificates that fit the old authority.

<a id="2-describe-the-certificates"></a>

### Make the certificates: 2. Describe the certificates

With a text editor, make two files in the same folder. `etcd-server.ext` holds the names and addresses under which the storage is reached:

```
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature
extendedKeyUsage=serverAuth
subjectAltName=DNS:storage.example.com,DNS:localhost,IP:192.0.2.20,IP:127.0.0.1
```

`client.ext` is for those who connect to the storage:

```
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature
extendedKeyUsage=clientAuth
```

<a id="3-make-the-certificate-of-the-storage"></a>

### Make the certificates: 3. Make the certificate of the storage

```
openssl ecparam -name secp384r1 -genkey -noout -out etcd-server.key
openssl req -new -key etcd-server.key -subj "/CN=storage.example.com" \
  -out etcd-server.csr
openssl x509 -req -in etcd-server.csr -CA ca.pem -CAkey ca.key \
  -CAcreateserial -sha384 -days 365 -extfile etcd-server.ext \
  -out etcd-server.crt
```

<a id="4-make-the-certificate-of-the-node"></a>

### Make the certificates: 4. Make the certificate of the node

The name after `CN=` is the name of the user in the storage. Do not change `sealward-node`, unless you also change it when you [prepare the storage](prepare-storage.md).

```
openssl ecparam -name secp384r1 -genkey -noout -out storage.key
openssl req -new -key storage.key -subj "/CN=sealward-node" \
  -out storage.csr
openssl x509 -req -in storage.csr -CA ca.pem -CAkey ca.key \
  -CAcreateserial -sha384 -days 365 -extfile client.ext \
  -out storage.crt
```

For a second node, make another certificate in the same way, in files with other names. The name after `CN=` stays the same.

<a id="5-make-the-certificate-of-the-storages-administrator"></a>

### Make the certificates: 5. Make the certificate of the storage’s administrator

This one must have the name `root`:

```
openssl ecparam -name secp384r1 -genkey -noout -out etcd-root.key
openssl req -new -key etcd-root.key -subj "/CN=root" -out etcd-root.csr
openssl x509 -req -in etcd-root.csr -CA ca.pem -CAkey ca.key \
  -CAcreateserial -sha384 -days 365 -extfile client.ext \
  -out etcd-root.crt
```

Never put these two files on a node. A node that is an administrator of the storage refuses to start.

<a id="6-make-the-authority-and-the-certificate-for-users"></a>

### Make the certificates: 6. Make the authority and the certificate for users

```
cd ..
mkdir sealward-authority &&
cd sealward-authority &&
openssl ecparam -name secp384r1 -genkey -noout -out ca.key &&
openssl req -new -x509 -key ca.key -sha384 -days 3650 \
  -subj "/CN=Example Sealward authority" \
  -addext "basicConstraints=critical,CA:TRUE" \
  -addext "keyUsage=critical,keyCertSign,cRLSign" -out ca.pem
```

Make the file `server.ext`. It must hold every name and address that people and programs will type to reach the node:

```
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature
extendedKeyUsage=serverAuth
subjectAltName=DNS:sealward.example.com,IP:192.0.2.10,IP:127.0.0.1
```

Do not leave out `IP:127.0.0.1`. The [key holders](../glossary.md#key-holder) use this address when they unseal the node.

Then:

```
openssl ecparam -name secp384r1 -genkey -noout -out server.key
openssl req -new -key server.key -subj "/CN=sealward.example.com" \
  -out server.csr
openssl x509 -req -in server.csr -CA ca.pem -CAkey ca.key \
  -CAcreateserial -sha384 -days 365 -extfile server.ext -out server.crt
```

<a id="check"></a>

## Make the certificates: Check

In the folder `sealward-authority`:

```
openssl verify -CAfile ca.pem server.crt
openssl x509 -in server.crt -noout -subject -enddate -ext subjectAltName
```

The first command must answer `server.crt: OK`. The second shows the names and the last day. Do the same in `storage-authority` for `etcd-server.crt`, `storage.crt` and `etcd-root.crt`. The last two have no `subjectAltName`, so leave out `-ext subjectAltName` for them.

<a id="which-file-goes-where"></a>

## Make the certificates: Which file goes where

There are two files with the name `ca.pem`, one from each authority. Mixing them up is the most common mistake. This is where they belong:

| File | Goes to | Its name there |
| --- | --- | --- |
| `storage-authority/ca.pem` | The storage computer | `ca.pem`, later `/etc/etcd-tls/ca.pem` |
| `storage-authority/ca.pem` | Every node | `/etc/sealward/storage-ca.pem` |
| `sealward-authority/ca.pem` | Everybody who uses Sealward, also you on the node | `ca.pem`, in the folder in which you run `curl` |
| Both files `ca.key` | Nowhere. They stay in a safe place. |  |

So on the pages about the storage, `ca.pem` is the one of the storage. On all other pages, in `--cacert ca.pem`, it is the one of `sealward-authority`.

If you do not know which one you have in front of you, ask it for its name:

```
openssl x509 -in ca.pem -noout -subject
```

<a id="carry-the-files-to-the-computers"></a>

## Make the certificates: Carry the files to the computers

`scp` copies files over an encrypted connection. It works wherever you can sign in with `ssh`. Go back to the folder that holds both authorities:

```
cd ..
```

To the storage computer:

```
scp storage-authority/ca.pem \
  storage-authority/etcd-server.crt storage-authority/etcd-server.key \
  storage-authority/etcd-root.crt storage-authority/etcd-root.key \
  storage.example.com:
```

To the node. The first command gives the `ca.pem` of the storage its new name on the way:

```
scp storage-authority/ca.pem sealward.example.com:storage-ca.pem
scp storage-authority/storage.crt storage-authority/storage.key \
  sealward-authority/server.crt sealward-authority/server.key \
  sealward-authority/ca.pem \
  sealward.example.com:
```

The files are then in your home folder on that computer. The colon at the end belongs to the command. If the names are not known yet, see [make the names known](prepare-computer.md#4-make-the-names-known). If your user name is another one there, add `-o User=NAME` after `scp`.

<a id="put-the-files-on-the-node"></a>

## Make the certificates: Put the files on the node

On the node, in the folder with the files:

```
sudo install -m 0600 -o sealward -g sealward \
  storage-ca.pem storage.crt storage.key server.crt server.key \
  /etc/sealward/
```

Then delete the copies that you made on the way, but keep `ca.pem`. You need it for the checks with `curl`:

```
rm storage-ca.pem storage.crt storage.key server.crt server.key
```

What to do with the files on the storage computer is on the page [prepare the storage](prepare-storage.md).

<a id="afterwards"></a>

## Make the certificates: Afterwards

- **Put both files `ca.key` away safely,** for example on an encrypted disk that is not connected to a network. You need them again to make new certificates. If one is lost, no data is lost, but you must make a new authority and all its certificates again.
- **Give the `ca.pem` of `sealward-authority` to everybody who uses Sealward.** It is not secret, but it must arrive unchanged: whoever could exchange it could pretend to be your server. To be sure, both sides run `openssl x509 -in ca.pem -noout -fingerprint -sha256` and compare the result on the telephone. Each user keeps the file in the folder in which they run the commands of these pages.
- **Write the last day of each certificate into a calendar.** In the examples a certificate lasts 365 days. After that day, nodes cannot reach the storage, and users cannot reach the node, until there is a new one. Make it some weeks earlier, in the same way, put it in place, and [restart the node](stop-restart.md). Nothing is lost if you are late, but Sealward does not work until then.

<a id="if-it-does-not-work"></a>

## Make the certificates: If it does not work

| What you see | What to do |
| --- | --- |
| `openssl verify` says `unable to get local issuer certificate` | You used the `ca.pem` of the other authority. |
| The node says `listener 1:` and a text about a certificate | See [what a certificate for the node must be](requirements.md#certificates). |
| `curl` says that no name matches | The name that you typed is not in `server.ext`. Add it and make `server.crt` again. |

<a id="next-step"></a>

## Make the certificates: Next step

[Prepare the storage](prepare-storage.md).
