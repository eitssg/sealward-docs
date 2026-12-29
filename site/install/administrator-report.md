---
title: "Read the administrator report"
guide: "Installation guide"
page: "install/administrator-report.html"
version: "development, not released"
status: "draft"
---

<a id="read-the-administrator-report"></a>

# Read the administrator report

> Warning: **Draft.** The report is built, but nobody has followed this page from beginning to end yet.

The administrator report answers three questions about your Sealward server:

- **Who has power here?** Every account with a [built-in role](#the-built-in-roles), and every [root token](../glossary.md#root-token) that works now.
- **Is somebody left who can act in an emergency?** At least two [security administrators](../glossary.md#security-administrator) should be able to sign in.
- **Is a protection switched off?** For example by an [unsafe flag](../glossary.md#unsafe-flag).

The report only shows. Reading it changes nothing.

<a id="when-to-look"></a>

## Read the administrator report: When to look

- **Right after the [first setup](first-setup.md),** so that you know how it looks when all is well.
- **When people change:** somebody joins, leaves, or gets another task.
- **After every use of a root token,** to see that none is left.
- **After you [restored the storage](restore-storage.md) from a backup.** Accounts that you had removed can be there again. Nobody can sign in at that time, so read the report with the new root token, **before** you [open the sign-in](restore-storage.md#7-open-the-sign-in).
- **Once a month,** even if nothing has happened. Put it into your calendar, or [let a job do it](#let-a-job-read-the-report).

<a id="who-may-read-it"></a>

## Read the administrator report: Who may read it

| Who | The report | The [accessors](../glossary.md#accessor) of the root tokens |
| --- | --- | --- |
| Security administrator (`sealward-security-admin`) | Yes | Yes |
| Administrator (`sealward-admin`) | Yes | No |
| Auditor (`sealward-auditor`) | Yes | No |
| Somebody with a root token | Yes | Yes |
| Everybody else | No | No |

The report holds no passwords and no tokens. But it names the administrators and shows what is weak, so **do not send it around.** Each reading is written to the [audit log](audit-device.md).

<a id="get-the-report"></a>

## Read the administrator report: Get the report

You need an account with one of the roles above, the program `sealward`, and the file [`ca.pem` for users](certificates.md#which-file-goes-where). Run this on your own computer, in the folder with `ca.pem`, and write your own name in place of `amina`:

```
sealward admin report --name amina \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

The tool asks for your password, signs you in, shows the report, and signs you out again. No token is left. If your [sign-in method](../glossary.md#sign-in-method) is not the usual one, `userpass`, add `--sign-in-path` and its name.

**With a root token,** for example after a restore, when nobody can sign in, give the file of the token in place of your name. The tool does not end this token:

```
sealward admin report --token-file root-token \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

If no report comes:

| The tool says | What to do |
| --- | --- |
| `The name or the password is wrong, or ...`, or `This name is paused after too many wrong tries, or there is no sign-in ...` | See [if you cannot sign in](../user/sign-in.md#if-you-cannot-sign-in). |
| `This server cannot sign you in: it is not ready, or it is a standby server.` | Ask the [active node](health.md#which-node-is-active). |
| `Nobody can sign in now: the data of this server was restored from a backup, ...` | The sign-in is [closed after a restore](../user/sign-in.md#sign-in-is-closed-after-a-restore). Use a root token, as above. |
| `The data of this server was restored from a backup, and the server is still cleaning up. ...` | Wait some minutes, then run the command again. |
| `The token is wrong or has ended, or it may not read this report.` | Your account may not read the report, or the token has ended. |
| `The server is making this report for somebody else just now.` | Wait some seconds and run the command again. |
| `This address does not serve the report for administrators.` or `This address does not serve sign-ins and accounts.` | Use the address of your applications, not the one for the `admin` listener and not the socket. |
| `The server did not confirm that you are signed out: ...` | The report is right. A token that nobody holds works until the time that is shown, and then ends by itself. |

<a id="how-a-good-report-looks"></a>

## Read the administrator report: How a good report looks

```
This report found nothing that needs action.

Who has power over this server:
  Name   Role                    State
  amina  security administrator  can sign in
  ben    security administrator  can sign in
Do you know all these people, and does each still need the role?

What to know:
  One administrator can act alone. Administrators sign in with a password
  only. This cannot be changed in this version.
  This report does not see the alerts and the audit devices.
  The safety rules and the switched-off protections are those of the server
  that answered, https://sealward.example.com:8200. Compare the
  configuration files of your other servers.
```

On your screen each sentence stands on one line.

**The tool cannot answer the question about the people. You must.** So read the names every time, also when nothing needs action. If you do not know a name, [lock the account](#lock-an-account-at-once). If somebody no longer needs the role, [take the account away](#when-somebody-leaves).

<a id="what-needs-action"></a>

## Read the administrator report: What needs action

If something is wrong, the report begins with it, the most urgent first. Each point has a line `What to do:`. This table leads to more help:

| The tool says | Code for scripts | More help |
| --- | --- | --- |
| `This tool is older than your server and cannot judge all of the report.` | `not_known` | Use the tool of the same version as the server. |
| `The server could not read everything about ...` | `part_incomplete` | [The report is not complete](#the-report-is-not-complete) |
| `The record of the first setup is damaged.` | `setup_damaged` | [The first setup](#the-first-setup) |
| `Somebody may have written into the storage past Sealward.` | `reserved_records` | [Records with a reserved name](#records-with-a-reserved-name) |
| `A root token works now.` | `root_token` | [A root token works now](#a-root-token-works-now) |
| `Only one security administrator can sign in.` or `No security administrator can sign in.` | `few_administrators` | [Too few security administrators](#too-few-security-administrators) |
| `The lock of ... cannot be read` | `lock_damaged` | [See the locks of administrators](#see-the-locks-of-administrators) |
| `... is locked.` | `account_locked` | [See the locks of administrators](#see-the-locks-of-administrators) |
| `The server could not read whether the first setup is finished.` | `setup_unknown` | [The first setup](#the-first-setup) |
| `The first setup is open.` | `setup_open` | [The first setup](#the-first-setup) |
| `... has not signed in yet since the account was last changed.` | `not_signed_in` | The person [tries the password once](../user/sign-in.md#only-try-your-name-and-password). |
| `A protection is switched off: ...` | `unsafe_flag` | [Switched-off protections](#switched-off-protections) |
| `Wrong passwords at ... are not stopped.` or `... stopped later than normal.` | `lockout_weak` | [Stop the guessing of passwords](#stop-the-guessing-of-passwords) |
| `This server runs with the rules for trying things out.` | `trial_rules` | [The safety rules](#the-safety-rules) |

<a id="the-report-is-not-complete"></a>

### Read the administrator report: The report is not complete

> Warning: **A part that the server could not read completely never means that all is well.** There can be more people, root tokens or records than the report shows. Do not make or delete an account because a name is missing in such a report.

Run the command again after a minute, because a node that has just been unsealed is not ready yet. If it stays so, look at the [messages of the node](service.md#check), and check that the [storage](../glossary.md#storage) answers and that the clock of the computer is right. More than 1000 accounts with a role, or more than 1000 root tokens, also have this effect.

<a id="the-people-and-their-state"></a>

### Read the administrator report: The people and their state

The table under `Who has power over this server:` has one line for each account with a [built-in role](#the-built-in-roles).

| State | Meaning |
| --- | --- |
| `can sign in` | The account is not locked, and somebody has signed in since its password, role or addresses were last set. |
| `has not signed in yet` | Nobody knows yet whether the password works. |
| `locked` | A security administrator locked the account. |
| `locked, and the lock cannot be read` | The account stays locked, to be safe. Only a [new root token](new-root-token.md) can end this. |

A [pause](../glossary.md#lockout) after too many wrong passwords is not shown here.

<a id="too-few-security-administrators"></a>

### Read the administrator report: Too few security administrators

At least two security administrators should be able to sign in. If only one is left, and this person is ill or loses the password, only the holders of the recovery shares can help.

End a [lock](#see-the-locks-of-administrators) that is no longer needed, or [add a second person](#add-an-administrator). If you chose [one administrator](first-setup.md#if-there-is-only-one-person) at the setup on purpose, and this person can sign in, the report only says under `What to know:` that you chose it.

<a id="a-root-token-works-now"></a>

### Read the administrator report: A root token works now

A [root token](../glossary.md#root-token) can do nearly everything. In normal times there is none. The report says who made it, when, and when it ends.

| Made by | What to do |
| --- | --- |
| `the first setup` | [Finish the setup](first-setup.md#finish-the-setup-within-the-hour). This ends the token. |
| `the holders of the recovery shares`, and you know the task | Whoever has the token [ends it](new-root-token.md#when-the-task-is-done) when the task is done. |
| `another root token` | Find out who made it and why. There is hardly ever a good reason. [End it](#end-a-root-token). |
| `somebody this tool cannot name` | Use the tool of the same version as the server. If you do not know the token, [end it](#end-a-root-token). |

- **A root token that nobody can explain:** act now. [End it](#end-a-root-token), and look in the [audit log](audit-device.md) for what was done.
- **`It does not end by itself.`:** [end it](#end-a-root-token). Then look whether a [protection is switched off](#switched-off-protections).

<a id="the-first-setup"></a>

### Read the administrator report: The first setup

| The tool says | What to do |
| --- | --- |
| `The first setup is open.`, with the minutes that are left | [Finish it](first-setup.md#finish-the-setup-within-the-hour). |
| `The first setup is not finished, and its hour is over.` | See [when the hour is over](first-setup.md#when-the-hour-is-over). |
| `The record of the first setup is damaged.` | The record is missing or was changed. Nothing in Sealward does this. Find out who could change the storage, and look at the messages of the node. Only a backup from before the damage brings the record back. |
| `The server could not read whether the first setup is finished.` | Run the command again after a minute. |

<a id="records-with-a-reserved-name"></a>

### Read the administrator report: Records with a reserved name

The names of the built-in roles begin with `sealward-`, and nobody can store a [policy](../glossary.md#policy) with such a name through Sealward.

**If the report finds such records, somebody may have written into the storage directly,** past Sealward. These records give nobody any rights, because Sealward ignores them. But find out who has access to the storage and its backups, and [protect it](prepare-storage.md). Keep the audit logs and the messages of the nodes. You cannot delete these records with a command.

<a id="switched-off-protections"></a>

### Read the administrator report: Switched-off protections

The report names each [unsafe flag](configuration-file.md#unsafe-flags) that is on, and that page says what you lose with it. On a system with real secrets there should be none. The one exception is `unsafe-custodian-overlap`, for [one person who runs Sealward alone](first-setup.md#one-or-two-people). The report tells it only under `What to know:`.

To remove a flag, take it out of the configuration file and restart the node.

> Warning: **First read [settings that must stay the same](configuration-file.md#settings-that-must-stay-the-same).** Some flags are recorded at the first setup. A node without them can then not be unsealed.

<a id="the-other-nodes"></a>

#### Read the administrator report: The other nodes

**The switched-off protections and the safety rules are only those of the node that answered.** They come from its own configuration file, and another node of the cluster can have other settings. The rest of the report is about the whole cluster, except that the protection against guessing passwords also depends on the settings of this node.

Only the [active node](../glossary.md#active-node) gives a report. So check the others in another way: on each of them, look at the lines that the node printed at its last start.

```
sudo journalctl -u sealward | grep "unsafe flag on:"
```

There should be no line from the last start. Compare also the setting `profile` in the [configuration file](configuration-file.md#settings-at-the-top-of-the-file) of each node. When another node has become active, ask for the report again.

<a id="stop-the-guessing-of-passwords"></a>

### Read the administrator report: Stop the guessing of passwords

After several wrong passwords Sealward pauses a name: the [lockout](../glossary.md#lockout). If the report says that wrong passwords are not stopped, or later than normal, a thief can guess passwords more easily at this [sign-in method](../glossary.md#sign-in-method).

Look at [the lockout](configuration-file.md#the-lockout) in the configuration file, and ask who changed the settings of that method.

<a id="the-safety-rules"></a>

### Read the administrator report: The safety rules

The set of safety rules is called the [profile](../glossary.md#profile). If the report says `This server runs with the rules for trying things out.`, the profile is `dev`. **Never keep real secrets there.** You cannot change the profile after the first setup, so a system for real secrets needs a new cluster.

The normal profile is `hardened`, and the report says nothing about it.

<a id="one-administrator-can-act-alone"></a>

### Read the administrator report: One administrator can act alone

Under `What to know:` the report always says that one administrator can act alone, and that administrators sign in with a password only. **You cannot change either in this version, so there is nothing to do.** It stands there so that nobody believes in more protection than there is. It makes good passwords and a small range of addresses for each account more important.

<a id="what-to-do"></a>

## Read the administrator report: What to do

The program `sealward` has no command yet to lock an account, to delete one, or to end the root token of somebody else. For these steps you need the programs `curl` and `jq`, and your token in the file `my-header.txt`: [stay signed in](../user/sign-in.md#sign-in), and do the step in the same terminal. [Sign out](../user/sign-in.md#sign-out) when you have finished.

<a id="lock-an-account-at-once"></a>

### Read the administrator report: Lock an account at once

Do this when nobody knows an account, or when its password may be stolen. A security administrator can do it alone, but not to the own account.

> Warning: **All tokens of this account end at once.** The lock ends by itself after 24 hours, and **then the old password works again, also for a thief.** So use this time for the last step below.

1. Find the accessor of the sign-in method. For `userpass/`:

   ```
   curl --cacert ca.pem --silent --show-error -H @my-header.txt \
     https://sealward.example.com:8200/v1/sys/auth |
     jq -r '.data["userpass/"].accessor'
   ```

2. Lock the account, with this text in place of `ACCESSOR` and the name from the report in place of `NAME`:

   ```
   curl --cacert ca.pem -i -H @my-header.txt \
     --data '{"reason": "nobody knows this account"}' \
     https://sealward.example.com:8200/v1/sys/sealward/locks/ACCESSOR/NAME
   ```

   The code must be 200. The answer says until when the lock holds. It also lists in `accounts_made` the accounts that this one has made. Look at each of them.

3. Within the 24 hours, let the holders of the recovery shares [make a root token](new-root-token.md). With it, either [delete the account](#when-somebody-leaves), or, if it belongs to an honest person, [set a new password](../user/stolen-password.md#3-set-a-new-password).

An account with a role can be made only with a root token. So if nobody knows this one, somebody else has had a root token. Look in the audit log for what was done with it.

**If no security administrator can sign in any more,** for example because a thief has locked them all, see [when no administrator can sign in](administrators-locked.md).

<a id="see-the-locks-of-administrators"></a>

### Read the administrator report: See the locks of administrators

A security administrator can see who locked an account, when, until when, and why. The list holds the locks of all accounts, also of those without a role:

```
curl --cacert ca.pem --silent --show-error -H @my-header.txt \
  https://sealward.example.com:8200/v1/sys/sealward/locks |
  jq '.data // .'
```

> Warning: **When a lock ends, the old password works again, also for a thief who knows it.** If the password may be stolen, first [set a new one](../user/stolen-password.md#3-set-a-new-password).

If the lock is no longer needed, any security administrator but the locked one can end it, with the `mount_accessor` and the `name` from this list:

```
curl --cacert ca.pem -i -H @my-header.txt --request DELETE \
  https://sealward.example.com:8200/v1/sys/sealward/locks/ACCESSOR/NAME
```

The code 204 means that the person can sign in again. A lock without an end, or one that cannot be read, can be ended only with a [new root token](new-root-token.md). If a lock cannot be read, also find out from the messages of the node and the storage what was damaged.

<a id="end-a-root-token"></a>

### Read the administrator report: End a root token

**If you have the token itself in a file,** end it with `sealward root-token revoke`, as in [when the task is done](new-root-token.md#when-the-task-is-done). The steps here are for a root token that somebody else has. Only a security administrator, or somebody with a root token, can do them.

> Warning: **This cannot be undone, and it also ends every token that was made from this root token.** First ask whether somebody is working with it.

1. Get the list with the accessors:

   ```
   curl --cacert ca.pem --silent --show-error -H @my-header.txt \
     https://sealward.example.com:8200/v1/sys/sealward/posture/root-tokens |
     jq '.data // .'
   ```

2. Find the token by `origin`, which says who made it, and by `made`, the time. Write its `accessor` in place of `THE-ACCESSOR`:

   ```
   curl --cacert ca.pem -i -H @my-header.txt \
     --data '{"accessor": "THE-ACCESSOR"}' \
     https://sealward.example.com:8200/v1/auth/token/revoke-accessor
   ```

   The code 204 means that it is ended.

3. [Get the report](#get-the-report) again. The token must be gone.

<a id="add-an-administrator"></a>

### Read the administrator report: Add an administrator

No administrator can appoint another one, whatever the role. This needs a [new root token](new-root-token.md) from the holders of the recovery shares, within one hour after it was made.

1. With this token, make the account with `sealward admin create`, as in [step 11 of the first setup](first-setup.md#11-make-an-account-for-each-security-administrator).
2. Let the person [change the password and sign in once](first-setup.md#12-each-of-them-changes-the-password-and-signs-in-once), on the own computer.
3. [End the root token](new-root-token.md#when-the-task-is-done).

<a id="when-somebody-leaves"></a>

### Read the administrator report: When somebody leaves

**First the new person, then the old account.** Otherwise there may be only one security administrator left, or none.

1. If you do not trust the person any more, [lock the account](#lock-an-account-at-once) now.

2. Let the holders of the recovery shares [make a root token](new-root-token.md), and put it into `token-header.txt`, as described there.

3. If the person was a security administrator, make an account for the new one with this token, and let that person sign in: steps 1 and 2 of [add an administrator](#add-an-administrator).

4. Delete the old account:

   > Warning: **This cannot be undone.** All tokens of this account end at once. Check the name.

   ```
   curl --cacert ca.pem -i -H @token-header.txt --request DELETE \
     https://sealward.example.com:8200/v1/auth/userpass/users/NAME
   ```

   The code 200 or 204 means that there is no such account any more. You get 204 also if you mistyped the name.

5. [End the root token](new-root-token.md#when-the-task-is-done), and [get the report](#get-the-report) again. The old account must be gone from the list.

If the person also held a share, read [when a key holder leaves](replace-key-holder.md) too.

<a id="let-a-job-read-the-report"></a>

## Read the administrator report: Let a job read the report

A job on a computer can read the report every month and tell you when something needs action. The question whether you know all the people stays with you.

> Warning: **Never put the password of a security administrator into a file for this.** Whoever can read the file could lock accounts and seal the server. [Make an account](first-setup.md#11-make-an-account-for-each-security-administrator) that is only for the job, with `--role auditor` and with the address of this one computer.

The job reads the password from a file that only its own user can read (`chmod 600`). Here the account is called `report-job`:

```
sealward admin report --name report-job --password-file report-job-password \
  --address https://sealward.example.com:8200 --ca-file ca.pem \
  --format json
```

| Exit code | Meaning |
| --- | --- |
| 0 | The report was read and found nothing that needs action. |
| 9 | The report was read, and something needs action or could not be read. |
| Any other | There is no report. The message says why. Treat this as a problem too. |

With `--format json` the answer holds `needs_action`, the list `findings` with the codes from [the table above](#what-needs-action), and `report`. The last one is the report as the server sent it. Its parts have other names than the sentences on the screen: `holders`, `security_administrators`, `level`, `second_factor`, `root_tokens`, `setup`, `reserved_records`, `unsafe_flags`, `lockout` and `profile`.

<a id="the-built-in-roles"></a>

## Read the administrator report: The built-in roles

An account has one of these roles. No role can read your secrets by itself, and no role can give a role to somebody else.

| Role | For | May |
| --- | --- | --- |
| `sealward-security-admin` | The people who stop misuse | Lock accounts, end sign-ins, seal the server. Read the rules ([policies](../glossary.md#policy)), the accounts, the sign-in methods, the audit devices and this report, but not change the rules, the accounts, the methods or the devices |
| `sealward-admin` | The person who runs the server from day to day | Switch secrets engines (places for secrets) and sign-in methods on and off, make a node hand over the active part, read this report. Not make accounts or write policies |
| `sealward-app-owner` | The person who looks after applications | Write ordinary policies, and make accounts without a role |
| `sealward-auditor` | A person who checks | Read the settings, the accounts and this report. Change nothing but the own password |
| `sealward-approle-issuer` | Tools that start applications | Nothing useful in this version yet |

The first three can also cause harm if their password is stolen. So give a role only to people who need it.

The command `sealward admin create` gives three of them, by a short word: `security-admin`, `admin` and `auditor`. For an application owner, see [step 13 of the first setup](first-setup.md#13-do-what-else-needs-the-root-token).

A token of a security administrator, an administrator or an issuer works for at most one hour, that of the others for at most eight. It cannot be renewed: sign in again.
