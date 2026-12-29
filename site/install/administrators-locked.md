---
title: "When no administrator can sign in"
guide: "Installation guide"
page: "install/administrators-locked.html"
version: "development, not released"
status: "draft"
---

<a id="when-no-administrator-can-sign-in"></a>

# When no administrator can sign in

> Warning: **Draft, not tried.** The commands are built, but nobody has followed these steps yet. Try them on a test system before you need them.

Use this page when no [security administrator](../glossary.md#security-administrator) can sign in any more:

- **A thief has the password of one of them and has locked the others.** Then the right password is refused with the same words as a wrong one: `The name or the password is wrong, or this computer has another address than the account allows, or an administrator has locked the account.`
- Or all of them are gone, or have forgotten their passwords. Then there is no thief, and you can leave out [step 1](#1-shut-the-thief-out).

**If one honest security administrator can still sign in, you do not need this page.** This person [locks the stolen account](../user/stolen-password.md#1-lock-the-account) at once.

A thief with such a password can lock accounts for 24 hours, end tokens and seal the server. One lock lasts 24 hours, but the thief can lock again as long as the stolen account works. The thief cannot read secrets with it, or give anybody a role.

<a id="what-you-need"></a>

## When no administrator can sign in: What you need

- The administrator of the computers, with full `sudo` rights on **every** node, and access to the firewall.
- Enough holders of [recovery shares](../glossary.md#recovery-share). They come to the computer of the active node.
- In the configuration file, the `unix` listener for `admin` and the line `enable_unauthenticated_access = ["generate-root"]`. Both are in the [small file to start from](configuration-file.md#a-small-file-to-start-from). If one is missing, see [without these two settings](#without-these-two-settings).
- The programs `sealward`, `curl` and `jq` on the nodes.

<a id="check-both-settings-now-before-you-need-them"></a>

### When no administrator can sign in: Check both settings now, before you need them

In an emergency it is too late: to change a setting you must restart the node, and a restart locks it.

1. **The socket.** On each node this must give an answer:

   ```
   sudo -u sealward sealward status --address unix:///run/sealward/admin.sock
   ```

   It shows only that the socket works. It says nothing about the second setting.

2. **The line in the file.** On each node this must show the line with `generate-root` in it, and without a `#` before it:

   ```
   sudo grep enable_unauthenticated_access /etc/sealward/sealward.conf
   ```

   The line counts only if the node was restarted after it was written.

3. **What the running server does.** On the active node, without any token:

   ```
   sudo -u sealward sealward custodian status \
     --address unix:///run/sealward/admin.sock
   ```

   This changes nothing. All is well if the answer begins with `Nothing is running` and does not say `Could not read: generate-root`. A line `Could not read: rekey-recovery-key` is normal. If the command ends with a refusal, or cannot read `generate-root`, the node does not use the setting. Read [without these two settings](#without-these-two-settings) before you restart anything.

A standby node cannot answer point 3. Do it there when the node has become the active one.

**The surest way is a drill.** With the holders of the recovery shares, begin to [make a new root token](new-root-token.md#in-one-sitting) on the active node. When the tool asks for the first share, press Ctrl and C. It must say `The ceremony this command began was cancelled.` No token is made, and nobody has typed a share.

<a id="steps"></a>

## When no administrator can sign in: Steps

<a id="1-shut-the-thief-out"></a>

### When no administrator can sign in: 1. Shut the thief out

> Warning: **Applications get no secrets while the ports are closed.** Tell the people who look after them. But do not leave this step out: a thief who still has a connection can end your new root token, or seal the server.

1. On **every** node, close the ports of Sealward in the firewall: port 8200, and the port of every other `api` or `admin` listener that other computers can reach. Leave `ssh` open. The `unix` listener needs no port and goes on working.

2. **Cut the connections that are still open.** A firewall often leaves them alive. On every node, and for each of these ports:

   ```
   sudo ss --kill state established '( sport = :8200 )'
   ```

3. Check that none is left:

   ```
   sudo ss --tcp state established '( sport = :8200 )'
   ```

   There must be no line below the heading. If there is one, do point 2 again. Do not go on before the list is empty on every node.

   Some systems cannot cut connections in this way, and `ss` does not say so. If a line stays after the second try, cut this node from the network, or [stop Sealward on it](stop-restart.md#stop-one-node).

   > Warning: **A stopped node is locked when it starts again.** Stop it only if enough holders of **unseal** shares are there, or if another unsealed node stays that you can work on.

<a id="2-make-a-root-token"></a>

### When no administrator can sign in: 2. Make a root token

1. Find the active node. Run this on each node:

   ```
   sudo -u sealward sealward status --address unix:///run/sealward/admin.sock
   ```

   The right one says `The server is ready. This node is the active one.` If all nodes are locked, let the key holders [unseal one](unseal-seal.md#unseal-a-node) first.

2. On this node, [make a new root token](new-root-token.md) with the holders of the recovery shares. **Stop on that page at “Use the token”** and leave the file `/run/sealward-ceremony/root.token` where it is. The token works for one hour. **The key holders stay until the root token has ended in [step 8](#8-end-the-root-token-and-open-the-ports).** If the hour runs out before that, you need them again.

3. Make a file from it that `curl` can read:

   ```
   sudo -u sealward install -m 0600 /dev/null \
     /run/sealward-ceremony/token-header.txt
   sudo -u sealward sed 's/^/X-Vault-Token: /' \
     /run/sealward-ceremony/root.token |
   sudo -u sealward tee /run/sealward-ceremony/token-header.txt > /dev/null
   ```

4. Make a short name for the long command that all next steps use. It counts only in this terminal, so stay in it:

   ```
   api() { sudo -u sealward curl --silent --show-error \
     --unix-socket /run/sealward/admin.sock \
     -H @/run/sealward-ceremony/token-header.txt "$@"; }
   ```

   The address `http://localhost` in the next steps is right. The request goes through the socket file and never leaves this computer.

<a id="3-find-the-stolen-account"></a>

### When no administrator can sign in: 3. Find the stolen account

Get the accessor of the [sign-in method](../glossary.md#sign-in-method). Here the method is `userpass/`:

```
api http://localhost/v1/sys/auth | jq -r '.data["userpass/"].accessor'
```

In the next commands, write this text in place of `ACCESSOR`. Then look at the locks:

```
api http://localhost/v1/sys/sealward/locks | jq '.data // .'
```

For each lock you see `locked_by`, `locked_at` and `reason`. **Whoever locked the honest administrators is probably the stolen account.** Ask that person by telephone whether they did it.

> Warning: **If you are not sure whose password was stolen, treat every account with a [role](administrator-report.md#the-built-in-roles) as stolen.** The list can be empty, `locked_by` can name nobody you know, or more than one password can be stolen. Then:
>
> 1. Find all accounts with a role: read each account as shown in step 4. It has a role if a name in `token_policies` begins with `sealward-`.
> 2. Lock every one of them for good whose owner you cannot reach, or whom nobody knows (step 4).
> 3. Give **each** of the others a new password in step 5, also the ones that are not locked. This ends all tokens of the account too.
> 4. End no lock and open no port before all of this is done.

<a id="4-lock-the-stolen-account-for-good"></a>

### When no administrator can sign in: 4. Lock the stolen account for good

> Warning: **This lock does not end by itself.** Only a root token can end it. All tokens of the account end at once. Check the name.

```
api -i --data '{"permanent": true, "reason": "password stolen"}' \
  http://localhost/v1/sys/sealward/locks/ACCESSOR/NAME
```

The code must be 200, and the answer must hold `"permanent":true`.

It also lists in `accounts_made` the accounts that this one has made. The thief may use one of them. If `complete` is `false`, the list is not complete. So look at all accounts:

```
api --request LIST http://localhost/v1/auth/userpass/users |
  jq '.data.keys // .'
```

And at a single one:

```
api http://localhost/v1/auth/userpass/users/NAME | jq '.data // .'
```

Lock every account that nobody knows in the same way.

An administrator can also switch on a new sign-in method. So look at all of them, with their types:

```
api http://localhost/v1/sys/auth | jq '.data // . | map_values(.type)'
```

`token/` is always there. If there is another one that you do not know:

- **Its type is `userpass`:** look at its accounts in the same way, with its own path in place of `userpass` and its own accessor. Lock every account that nobody knows.
- **Its type is `approle`:** leave it. Nobody can sign in with it in this version. After the emergency, ask who made it, and remove it then if nobody needs it.
- **Any other type:** this version has none. Keep the ports closed and ask for help.

<a id="5-give-the-honest-administrators-new-passwords"></a>

### When no administrator can sign in: 5. Give the honest administrators new passwords

> Warning: **Do this before step 6.** When a lock ends, the old password works again, also for a thief who knows it.

Do it for each honest administrator, and if you are not sure whose password was stolen, for every account with a role that you did not lock for good. Best is that the person comes and types the password, while nobody else looks. It has at least 15 characters. Run this line **alone,** otherwise the shell takes the next command for the password:

```
IFS= read -rsp 'New password: ' pw; echo
```

Then send it, with the name of the person in place of `NAME`:

```
printf '%s' "$pw" | jq -Rs '{password: .}' |
  api -i --data @- http://localhost/v1/auth/userpass/users/NAME/password
unset pw
```

The code must be 204. After any other code the old password still counts: do not end the lock of this person. If `sudo` asks for your password here, stop with Ctrl and C, run `sudo -v`, and begin again with the first line.

This password was typed on a computer that is not the person’s own. So it is only for the first sign-in: the person changes it at the end, as shown in [the check](#check).

<a id="6-end-the-locks-of-the-honest-administrators"></a>

### When no administrator can sign in: 6. End the locks of the honest administrators

End a lock only if step 5 has worked for this account.

```
api -i --request DELETE \
  http://localhost/v1/sys/sealward/locks/ACCESSOR/NAME
```

The code must be 204. The code 404 means that the account was not locked, or that the name is wrong.

<a id="7-make-a-new-administrator-if-you-need-one"></a>

### When no administrator can sign in: 7. Make a new administrator, if you need one

There should be two security administrators again. The command `sealward admin create` does not work here: it needs the address of your applications, whose port is closed now, and refuses the socket file. So this step uses `curl`.

> Warning: **Check first that the name is new.** This request changes an account that already exists, and gives it the new password. The list of accounts is in [step 4](#4-lock-the-stolen-account-for-good).

With `NAME` and the address of the computer from which the new person signs in, first run this line alone:

```
IFS= read -rsp 'Password: ' pw; echo
```

Then:

```
printf '%s' "$pw" |
  jq -Rs '{password: ., token_policies: "sealward-security-admin",
    token_bound_cidrs: "192.0.2.25/32"}' |
  api -i --data @- http://localhost/v1/auth/userpass/users/NAME
unset pw
```

The code must be 204. [Step 11 of the first setup](first-setup.md#11-make-an-account-for-each-security-administrator) says more about the address and the password.

<a id="8-end-the-root-token-and-open-the-ports"></a>

### When no administrator can sign in: 8. End the root token and open the ports

> Warning: **Do not open the ports before the root token has ended, or its hour is over.**

1. End the root token:

   ```
   sudo -u sealward sealward root-token revoke \
     --token-file /run/sealward-ceremony/root.token \
     --address unix:///run/sealward/admin.sock
   ```

   It must say `The token was ended: it works no more. Now delete the file.` If it says anything else, treat the token as valid, correct the cause and run the command again.

2. Look what is in the folder:

   ```
   sudo ls /run/sealward-ceremony
   ```

   If it holds `new-shares.json`, do not delete the folder: it is from a [change of recovery shares](replace-key-holder.md#8-check). Then delete only `root.token` and `token-header.txt`. Otherwise:

   ```
   sudo rm -r /run/sealward-ceremony
   ```

3. Open the ports in the firewall as they were before.

<a id="check"></a>

## When no administrator can sign in: Check

- Everybody who got a new password in step 5 or 7 **[changes it](../user/sign-in.md#change-your-own-password) now with `sealward change-password`, on their own computer.** The first one was typed on this node, and whoever controls the node could know it. Then they [sign in once](../user/sign-in.md#only-try-your-name-and-password) with the new password. If the password from step 5 or 7 does not work, the person tells you at once: somebody else may have used it.
- One of them [reads the administrator report](administrator-report.md#get-the-report) with `sealward admin report`. It must show only accounts that you know, at least two security administrators with the state `can sign in`, and no root token.
- Look into the [audit log](audit-device.md) for what the thief did since the first strange event. A record without an address came through the socket, as in these steps.
- Go through [what is left](../user/stolen-password.md#5-think-of-what-is-left) after a stolen password.

You can delete the stolen account later, or give it a new password and end its lock. Both need a new root token, and deleting works only at the address of your applications.

<a id="without-these-two-settings"></a>

## When no administrator can sign in: Without these two settings

If the `unix` listener for `admin` or the line `enable_unauthenticated_access = ["generate-root"]` is missing, nobody can make a root token now.

> Warning: **Do not restart a node at once to change that.** A restart locks the node. If too few holders of unseal shares are there, it stays locked, and applications get no secrets.

There are two ways:

**Wait for the end of a lock.** A lock that an administrator made ends after 24 hours. This works only if the thief does not know the password of the honest administrator.

1. Do [step 1](#1-shut-the-thief-out), and keep the ports closed.
2. When the lock is over, open port 8200 only for the address of the honest administrator.
3. This person signs in and [locks the stolen account](../user/stolen-password.md#1-lock-the-account) at once. This lock lasts 24 hours.
4. In this time, change the settings as below, and do steps 2 to 8.

**Or restart with the key holders there.**

1. Do [step 1](#1-shut-the-thief-out).
2. Bring enough holders of **unseal** shares together.
3. Write both settings into the configuration file, and [check the file](configuration-file.md#check-the-file).
4. [Restart one node](stop-restart.md), unseal it, and see that it works. Then do the next one.
5. Go on with [step 2](#2-make-a-root-token).

<a id="if-it-does-not-work"></a>

## When no administrator can sign in: If it does not work

| You see | What to do |
| --- | --- |
| The code 503 | This is not the active node, or it is locked. Find the active one, as in step 2. If another node has become the active one, see [below](#if-another-node-becomes-the-active-one). |
| 403 and `this route is not served on this listener` | Through the socket only the requests of this page work. Compare the command. |
| 403 and a text that names the recovery key holders and one hour | The root token is older than one hour. Make a new one. |
| 403 and `permission denied` | The token has ended, or the file with it is not right. If you did not end it yourself, somebody may still have a connection: do step 1 again, then make a new root token. |
| 403 and `turn on an audit device first` | No [audit device](audit-device.md) works. Open port 8200 only for your own address, and switch one on with the root token. |
| 404 and `there is no such account, or it is not locked` | Check the accessor and the name. |
| New sign-ins get 503, and the messages of the node say that the marks of ended accounts take too much room | The thief locked accounts again and again. Raise [`token_dead_set_max_entries`](configuration-file.md#sizes-and-memory), then restart and unseal the nodes one after the other. |

<a id="if-another-node-becomes-the-active-one"></a>

### When no administrator can sign in: If another node becomes the active one

The active node can change while you work. The file with your root token is then on the old node. Go to the new active node, make a new root token there with the key holders ([step 2](#2-make-a-root-token)), and go on where you stopped. What you have already done stays done.

> Warning: **The first root token still works, on the new node too, until its hour is over.** Keep the ports closed until then. Afterwards delete the folder `/run/sealward-ceremony` on the old node as well, as in step 8.

<a id="if-too-few-recovery-shares-can-be-found"></a>

### When no administrator can sign in: If too few recovery shares can be found

**Without enough recovery shares, nobody can make a root token.** Then only the end of a lock helps, or an administrator who remembers the password. If neither is possible, nobody can administer this server any more.
