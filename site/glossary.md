---
title: "Glossary"
guide: "Look up"
page: "glossary.html"
version: "development, not released"
status: "current"
---

<a id="glossary"></a>

# Glossary

These are the words you meet in Sealward and in these pages. Each word has one meaning here, and we use the same word everywhere.

Some of the parts explained below are still being built. The [start page](index.md) says what works today.

**Find a word:** [Accessor](#accessor), [Active node](#active-node), [Administrator report](#administrator-report), [AppRole](#approle), [Audit device](#audit-device), [Audit log](#audit-log), [Batch token](#batch-token), [Bootstrap secret](#bootstrap-secret), [Built-in role](#built-in-role), [Capability](#capability), [Ceremony](#ceremony), [Cluster](#cluster), [Configuration file](#configuration-file), [Cubbyhole](#cubbyhole), [Escrow package](#escrow-package), [Health check](#health-check), [Hybrid key exchange](#hybrid-key-exchange), [Initialise](#initialise), [Key file](#key-file), [Key holder](#key-holder), [KV](#kv), [Lease](#lease), [Listener](#listener), [Lockout](#lockout), [Mount](#mount), [Node](#node), [Officiant](#officiant), [Path](#path), [Policy](#policy), [Profile](#profile), [Recovery share](#recovery-share), [Renew](#renew), [Response wrapping](#response-wrapping), [Revoke](#revoke), [Role ID](#role-id), [Root token](#root-token), [Seal](#seal), [Sealed-state log](#sealed-state-log), [Secret](#secret), [Secret ID](#secret-id), [Secrets engine](#secrets-engine), [Secrets server](#secrets-server), [Security administrator](#security-administrator), [Share](#share), [Sign-in method](#sign-in-method), [Standby node](#standby-node), [Storage](#storage), [Threshold](#threshold), [Token](#token), [TTL](#ttl), [Unsafe flag](#unsafe-flag), [Unseal](#unseal), [Witness](#witness).

<a id="the-server-and-its-parts"></a>

## Glossary: The server and its parts

<a id="secrets-server"></a>

### Glossary: Secrets server

A guarded place for passwords, keys and other [secrets](#secret). It keeps them encrypted, decides who may read them, and records who did. Sealward is a secrets server. You meet the word when you ask what Sealward is: see [what Sealward is, and why it exists](about/what-and-why.md).

Related: [secret](#secret), [policy](#policy), [audit log](#audit-log).

<a id="node"></a>

### Glossary: Node

One running copy of the Sealward server. You meet it when you install Sealward: each computer or container that runs the server is a node.

Related: [cluster](#cluster), [active node](#active-node).

<a id="cluster"></a>

### Glossary: Cluster

One or more nodes that work together on the same [storage](#storage). You meet it when you want Sealward to go on working after a computer fails.

Related: [active node](#active-node), [standby node](#standby-node).

<a id="active-node"></a>

### Glossary: Active node

The one node of a cluster that makes changes. You meet it when you check a cluster: there is at most one active node at a time.

Related: [standby node](#standby-node), [health check](#health-check).

<a id="standby-node"></a>

### Glossary: Standby node

An [unsealed](#unseal) node that waits and can take over when the active node stops. You meet it in every cluster of two or more nodes. A sealed node cannot take over.

Related: [active node](#active-node).

<a id="storage"></a>

### Glossary: Storage

The place where Sealward keeps its data. It is a separate program called etcd, which you run next to Sealward. Sealward encrypts its data before it stores it. You meet it when you prepare an installation.

Related: [seal](#seal).

<a id="configuration-file"></a>

### Glossary: Configuration file

The text file that a node reads when it starts. It says where the storage is and which [listeners](#listener) to open. It never holds a password or a key, only the places of the files that do. You meet it before the first start and at every change of a setting.

Related: [profile](#profile), [unsafe flag](#unsafe-flag).

<a id="listener"></a>

### Glossary: Listener

An address at which a node accepts connections. Each listener has a purpose: `api` is for applications and users, `admin` is for the people who run Sealward. You meet it when you write the configuration file, and when a request is refused because it was sent to the wrong listener.

Related: [configuration file](#configuration-file).

<a id="hybrid-key-exchange"></a>

### Glossary: Hybrid key exchange

The way in which two computers agree on the key for an encrypted connection, done with two methods at once: a usual one, and a newer one that is made to resist future quantum computers. A stranger must break both to read the connection. You meet it when a program cannot connect to an `admin` [listener](#listener) with a network address, because the program does not know the newer method.

Related: [listener](#listener), [configuration file](#configuration-file).

<a id="health-check"></a>

### Glossary: Health check

A question that needs no sign-in: is this node ready? The answer says whether the node is active, on standby, sealed or not set up yet. You meet it when you connect a monitoring system or a load balancer.

Related: [active node](#active-node), [seal](#seal).

<a id="profile"></a>

### Glossary: Profile

The set of safety rules a node starts with. `hardened` is the normal one. `dev` is for trying things out on one computer only. You meet it in the configuration file.

Related: [unsafe flag](#unsafe-flag).

<a id="unsafe-flag"></a>

### Glossary: Unsafe flag

A setting that turns one protection off. Its name always starts with `unsafe-`, and the node writes a warning at every start while it is on. You meet it when an instruction for a test system asks for one. Do not use one on a system that holds real secrets. The one exception is `unsafe-custodian-overlap`, for [one person who runs Sealward alone](install/first-setup.md#one-or-two-people).

Related: [profile](#profile), [configuration file](#configuration-file).

<a id="locking-and-unlocking"></a>

## Glossary: Locking and unlocking

<a id="seal"></a>

### Glossary: Seal

To seal a node is to lock it: the node forgets the key that opens its data and can no longer read what it has stored. A node is *sealed* when it is locked in this way. You meet it after a restart, because a node starts sealed, and in an emergency, when you seal a node on purpose.

“The seal” is also the name of the way a cluster protects that key: with [shares](#share) or with a [key file](#key-file).

Related: [unseal](#unseal).

<a id="unseal"></a>

### Glossary: Unseal

To unlock a sealed node, so that it can read its data and answer requests. Each node is unsealed on its own. You meet it after every start of a node.

Related: [share](#share), [key holder](#key-holder), [key file](#key-file).

<a id="share"></a>

### Glossary: Share

One piece of the key that unseals a node. One share alone opens nothing: you need as many as the [threshold](#threshold) says. You meet it when Sealward is set up and at every unseal. If fewer shares are left than the threshold, nobody can unseal a node with them.

Related: [key holder](#key-holder), [recovery share](#recovery-share).

<a id="threshold"></a>

### Glossary: Threshold

How many shares are needed together. With five shares and a threshold of three, any three of the five are enough. If three of the five are lost, only two are left, and that is too few. You meet it when you set Sealward up and choose how many people hold shares.

Related: [share](#share).

<a id="key-holder"></a>

### Glossary: Key holder

A person who keeps a share, and brings it when it is needed. The `sealward` command calls this person a `custodian`. You meet it when you choose the people who can unseal Sealward, and [when one of them leaves](install/replace-key-holder.md).

Related: [share](#share), [ceremony](#ceremony).

<a id="key-file"></a>

### Glossary: Key file

A file that holds the whole key, in place of shares. A node with a key file unseals itself when it starts, so whoever can read the file can open the data. Sealward refuses it for a cluster that is set up as a production system. You meet it on test and staging systems.

Related: [share](#share), [escrow package](#escrow-package).

<a id="initialise"></a>

### Glossary: Initialise

To set up a new cluster, once. Sealward makes its keys, the shares and the first [root token](#root-token). You meet it once in the life of a cluster, right after the first start.

Related: [bootstrap secret](#bootstrap-secret), [share](#share).

<a id="bootstrap-secret"></a>

### Glossary: Bootstrap secret

A one-time code that a new node writes to a file on its own computer. It proves that the person who initialises the cluster over the network also has access to that computer. It is valid for one hour. You meet it during the first setup.

Related: [initialise](#initialise).

<a id="recovery-share"></a>

### Glossary: Recovery share

One piece of a second key, the recovery key. Recovery shares show that enough people agree to an emergency step, such as making a new root token. They cannot unseal a node or decrypt data by themselves. But on an unsealed node enough of them can make a root token, which can read everything. You meet it at the first setup and when every root token is gone.

Related: [share](#share), [root token](#root-token).

<a id="escrow-package"></a>

### Glossary: Escrow package

A sealed copy of the most important key, made at the first setup and kept outside Sealward. It opens only with enough escrow shares. You meet it at the first setup, and again if a [key file](#key-file) is lost. Keep the package; this version cannot open it for a node with key holders yet. If too many unseal keys are lost, the data is lost.

Related: [key file](#key-file), [key holder](#key-holder).

<a id="ceremony"></a>

### Glossary: Ceremony

A planned step in which several people together do something important with keys, for example make a new root token. Each ceremony has a code, called a `nonce` in the commands, so that nobody sends a share to the wrong one. You meet it as a key holder.

Related: [officiant](#officiant), [witness](#witness), [key holder](#key-holder).

<a id="officiant"></a>

### Glossary: Officiant

The person who leads a ceremony and tells the key holders its code. You meet this word in the help of the `sealward` command.

Related: [ceremony](#ceremony).

<a id="witness"></a>

### Glossary: Witness

A second person who watches a sensitive step and is named in its record. You meet it when a command on the server asks for `--witness`. In normal use it must be somebody other than the person who runs the command. A witness needs no login and no key: anybody who is there or on a video call will do. Never invent a name: the server only compares the two names, and cannot know whether the witness is really another person. When key holders are replaced, the witness also checks the list of the new holders and the code on their own.

Related: [ceremony](#ceremony), [sealed-state log](#sealed-state-log).

<a id="who-may-do-what"></a>

## Glossary: Who may do what

<a id="token"></a>

### Glossary: Token

A long random text that proves who is asking. A program or a person sends it with each request. Treat a token like a password: whoever has it can use it. You meet it after every sign-in.

Related: [policy](#policy), [TTL](#ttl), [accessor](#accessor).

<a id="root-token"></a>

### Glossary: Root token

A token that may do almost everything. The first one is made when you initialise the cluster. It ends after one hour and cannot be renewed. You meet it during the first setup; later, holders of [recovery shares](#recovery-share) can make a new one together.

Related: [token](#token), [ceremony](#ceremony).

<a id="built-in-role"></a>

### Glossary: Built-in role

A fixed set of rights for administration that comes with Sealward. Its name begins with `sealward-`. An account gets one of these roles, and only a [root token](#root-token) can give or take it. You meet it at the first setup, when you make accounts for administrators, and in the [list of roles](install/administrator-report.md#the-built-in-roles).

Related: [security administrator](#security-administrator), [policy](#policy).

<a id="security-administrator"></a>

### Glossary: Security administrator

A person whose account has the role `sealward-security-admin`. This person can lock accounts, end tokens and seal the server, but cannot read secrets or appoint others. There should always be two. You meet it when you finish the first setup.

Related: [built-in role](#built-in-role), [administrator report](#administrator-report).

<a id="batch-token"></a>

### Glossary: Batch token

A light kind of token that Sealward does not store. It cannot be renewed. You meet it when many short jobs need a token each.

Related: [token](#token), [renew](#renew).

<a id="accessor"></a>

### Glossary: Accessor

A reference to a token that is not the token itself. With it you can look at a token or end it, but not sign in with it. You meet it when you need to end a token that you do not have.

Related: [token](#token), [revoke](#revoke).

<a id="sign-in-method"></a>

### Glossary: Sign-in method

A way to prove who you are and get a token. In this version these are a user name with a password, for people, and [AppRole](#approle), for applications. You meet it when you give somebody access.

Related: [token](#token), [lockout](#lockout).

<a id="approle"></a>

### Glossary: AppRole

The sign-in method for applications. The application sends a [role ID](#role-id) and a [secret ID](#secret-id) and gets a token. You meet it when you connect an application.

Related: [sign-in method](#sign-in-method).

<a id="role-id"></a>

### Glossary: Role ID

The name part of an AppRole sign-in, like a user name. It is not secret on its own. You meet it when you configure an application.

Related: [secret ID](#secret-id).

<a id="secret-id"></a>

### Glossary: Secret ID

The secret part of an AppRole sign-in, like a password. Keep it out of files, logs and source code. You meet it when an application is started or renewed.

Related: [role ID](#role-id), [response wrapping](#response-wrapping).

<a id="lockout"></a>

### Glossary: Lockout

A pause for a user name after too many wrong passwords. While it lasts, even the right password is refused. You meet it after several failed sign-ins in a row.

Related: [sign-in method](#sign-in-method).

<a id="policy"></a>

### Glossary: Policy

A short text that says which [paths](#path) a token may use, and what it may do there. What no policy allows is refused. You meet it when you decide who may read a secret.

Related: [capability](#capability), [token](#token).

<a id="capability"></a>

### Glossary: Capability

One kind of action that a policy allows on a path, for example `read`, `create` or `list`. The capability `deny` forbids everything on the path, and `sudo` is needed for some sensitive actions. You meet it when you write a policy.

Related: [policy](#policy).

<a id="path"></a>

### Glossary: Path

The address of something inside Sealward, written like the path of a file. You meet it in every policy and in every request.

Related: [mount](#mount), [policy](#policy).

<a id="secrets"></a>

## Glossary: Secrets

<a id="secret"></a>

### Glossary: Secret

Anything that must not be seen by everybody: a password, a key, a connection text. You meet it when you store or read one.

Related: [KV](#kv), [secrets engine](#secrets-engine).

<a id="secrets-engine"></a>

### Glossary: Secrets engine

The part of Sealward that looks after one kind of secret. In this version the one you work with is [KV](#kv). You meet it when you prepare a place for secrets.

Related: [mount](#mount).

<a id="mount"></a>

### Glossary: Mount

A place in Sealward where a secrets engine or a sign-in method is switched on. Everything in it has a path that begins with the name of the mount. You meet it when you switch one on. Take care when you switch one off: the data stored in it is removed.

Related: [secrets engine](#secrets-engine), [path](#path).

<a id="kv"></a>

### Glossary: KV

The secrets engine for secrets that you write yourself; the letters stand for “key-value”. Version 1 keeps only the latest value. Version 2 can also keep earlier ones. You meet it when you store a password for an application.

Related: [secrets engine](#secrets-engine).

<a id="cubbyhole"></a>

### Glossary: Cubbyhole

A private place that belongs to one token. No other token can read it, and it ends when the token ends. You meet it as a mount that is always there, and behind [response wrapping](#response-wrapping).

Related: [token](#token).

<a id="response-wrapping"></a>

### Glossary: Response wrapping

A safe way to hand over a secret. The receiver gets a token that opens the secret only once. If somebody else has opened it first, the receiver’s own attempt fails, and so the theft is noticed. You meet it when you give an application its secret ID.

Related: [token](#token), [secret ID](#secret-id).

<a id="lease"></a>

### Glossary: Lease

The record of something that Sealward has given out for a limited time. It says when that time ends. You meet it when an answer to your request holds a `lease_id`.

Related: [TTL](#ttl), [renew](#renew), [revoke](#revoke).

<a id="ttl"></a>

### Glossary: TTL

“Time to live”: how long a token or a lease lasts before it ends by itself. You meet it when you create a token. Choose a short one: a lost token is then of little use.

Related: [renew](#renew).

<a id="renew"></a>

### Glossary: Renew

To ask for more time before a token or a lease ends. There is an upper limit, so nothing can be renewed for ever, unless it was set up for that. You meet it in applications that run for a long time.

Related: [TTL](#ttl).

<a id="revoke"></a>

### Glossary: Revoke

To end a token or a lease at once, before its time is over. This cannot be undone. When you revoke a token, the tokens made with it normally end too. You meet it when a token may have been seen by the wrong person, or is no longer needed.

Related: [lease](#lease), [accessor](#accessor).

<a id="records"></a>

## Glossary: Records

<a id="administrator-report"></a>

### Glossary: Administrator report

A list of who has power over the server and which protections are off: the accounts with a role, the root tokens that work now, and the settings that weaken Sealward. You meet it after the first setup, and then [once a month](install/administrator-report.md).

Related: [security administrator](#security-administrator), [root token](#root-token).

<a id="audit-log"></a>

### Glossary: Audit log

The record of requests to Sealward and of the answers: when, for which path, from which address, with which policies, and the name of the token. After a sign-in, this name shows the account. Secret values are not written in readable form. You meet it when you need to know how a secret was used. It is not the same as the messages that a node prints while it runs.

Related: [audit device](#audit-device).

<a id="audit-device"></a>

### Glossary: Audit device

A place to which the audit log is written: a file, a network connection or the system log. In the `hardened` profile Sealward refuses nearly all requests that carry a token until there is one. You meet it right after the first setup.

Related: [audit log](#audit-log), [profile](#profile).

<a id="sealed-state-log"></a>

### Glossary: Sealed-state log

A small protected log on each node. It records what happens while the node is sealed, such as starts and attempts to unseal, when the audit log cannot be written yet. You meet it when you find out why a node was sealed.

Related: [seal](#seal), [audit log](#audit-log).
