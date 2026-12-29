---
title: "What Sealward is, and why it exists"
guide: "About Sealward"
page: "about/what-and-why.html"
version: "development, not released"
status: "current"
---

<a id="what-sealward-is-and-why-it-exists"></a>

# What Sealward is, and why it exists

Sealward is an open-source [secrets server](../glossary.md#secrets-server): one guarded place for the passwords, keys and certificates of a business. You run it on your own computers. This page tells what problem it is meant to solve, for whom, and what we promise about it.

> Warning: **Sealward is still being built. Do not keep real secrets in it yet.** This page describes the aim. The [start page](../index.md#what-works-today) says what works today.

<a id="the-problem"></a>

## What Sealward is, and why it exists: The problem

Somebody leaves your company on Friday. Which passwords do they still know?

Many businesses cannot answer that. Shared passwords stand in spreadsheets, chats and configuration files. Nobody knows who has a copy, and to change them all takes a weekend.

Sealward is being built so that you can answer three questions about each [secret](../glossary.md#secret):

| Question | What answers it | Today |
| --- | --- | --- |
| Who can use it? | [Policies](../user/policies.md): short texts that say who may do what. What no policy allows is refused. | Policies work. Storing secrets does not work yet. |
| Who did use it? | The [audit log](../install/audit-device.md): the record of requests and their answers | Works for all requests that Sealward can answer today |
| How do I shut it off? | [Ending a token](../user/tokens.md#end-a-token), locking an account, changing a policy | Works |

**Taking access away stops the next reading, not the memory of people.** Whoever has already seen a password still knows it. So you must also change that password in the place where it is used, for example in the database itself.

<a id="who-it-is-for"></a>

## What Sealward is, and why it exists: Who it is for

- **People who set it up and keep it running.** You know your way around a Linux server. You do not need to be a security expert.
- **People who use it every day,** to store secrets and to decide who may see them.
- **Programmers** whose applications need a password or a key while they run.
- **Owners and managers** who want to know who has access to what, and who want to keep that knowledge in their own house.

<a id="how-it-differs-from-the-password-store-of-a-browser"></a>

## What Sealward is, and why it exists: How it differs from the password store of a browser

A browser remembers the passwords of one person. That is useful, and Sealward does not replace it: it does not fill in passwords on websites.

A business also has secrets that belong to nobody in particular. Servers, applications and whole teams use them. Such secrets need rules, a record of their use, and a way to take access back. That is the task of a secrets server.

<a id="how-it-differs-from-other-secrets-servers"></a>

## What Sealward is, and why it exists: How it differs from other secrets servers

There are good ones. We build Sealward for teams that want these things together:

- **To run it themselves,** on their own computers or in their own cloud account.
- **To read the source code,** all of it.
- **Safe settings from the start.** What you do not set has a safe normal value. A setting that weakens Sealward has a name that begins with `unsafe-`, and the server warns about it at every start.
- **Plain words.** The guides and the messages are written for people who are not security experts.

<a id="what-we-promise"></a>

## What Sealward is, and why it exists: What we promise

**No feature will ever be behind a paywall.** This is a lasting promise of [EITS](https://eits.com.sg) ([Exclusive Information Technology Service](https://eits.com.sg)), the company that makes Sealward:

- There is one Sealward, with every feature in it. That includes security, and also backups and copies at a second site as soon as they are built.
- There is no paid edition, no licence key and no subscription fee.
- Security fixes will be published for everybody at the same time.

The source code has the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0), an open licence that costs nothing. The page [licences](../licences.md) lists the works of others that Sealward uses.

<a id="paid-help-if-you-want-it"></a>

## What Sealward is, and why it exists: Paid help, if you want it

[EITS](https://eits.com.sg) plans to offer help for money: to choose suitable computers, to install and set up Sealward on equipment that belongs to you, and to look after it under a maintenance contract. This service is planned; it has not begun.

You will never need it. Nothing in Sealward stops or is locked if you have no contract, or when one ends.

<a id="who-holds-the-keys-and-the-data"></a>

## What Sealward is, and why it exists: Who holds the keys and the data

**Only you.** Your data stays in the [storage](../glossary.md#storage) that you run. The keys that open it belong to the [key holders](../glossary.md#key-holder) whom you choose. Sealward does not send your data or your keys to [EITS](https://eits.com.sg) or to anybody else.

> Warning: **This also means that nobody can help you if too many keys are lost.** [EITS](https://eits.com.sg) has no copy of them. Read [choose the people](../install/first-setup.md#choose-the-people) before you set Sealward up.

<a id="read-on"></a>

## What Sealward is, and why it exists: Read on

- [How Sealward is built, and why](how-it-is-built.md): the main choices, and what each of them costs you.
- [What Sealward does not protect against](limits.md): the limits, and what is planned.
- [What you need](../install/requirements.md): the first page of the installation guide.
