---
title: "After restoring the storage from a backup"
guide: "Installation guide"
page: "install/restore-storage.html"
version: "development, not released"
status: "draft"
---

<a id="after-restoring-the-storage-from-a-backup"></a>

# After restoring the storage from a backup

> Warning: **Draft, not tried.** Nobody has followed the steps on this page yet, neither the ones for etcd nor the ones for Sealward. Try them on a test system before you need them. If you need them now, read the whole page first.

All data of Sealward is in the [storage](../glossary.md#storage). If its disk fails, or if somebody deletes the data, a backup of the storage is the only way back. This page says what Sealward does after such a restore, and what you must do so that the [nodes](../glossary.md#node) accept it.

> Warning: **The backup brings back old accounts, old passwords and people whom you removed.** Sealward ends all old tokens after the restore and keeps the sign-in closed, but only if you tell the nodes about the restore, in [step 4](#4-tell-the-nodes-that-this-is-right). It cannot know which accounts are wrong. So close the port for applications **before** you begin, in [step 2](#2-close-the-port-then-stop-all-nodes), and open it again only in the [last step](#8-open-the-port-again).

> Warning: **Without enough holders of [recovery shares](../glossary.md#recovery-share), nobody can sign in after the restore,** also no administrator. Only they can make the root token that opens the sign-in again. [Check their shares](#1-be-sure-of-the-reason) **before** you restore anything.

<a id="what-sealward-does-after-a-restore"></a>

## After restoring the storage from a backup: What Sealward does after a restore

When you have told the nodes about the restore and unsealed them, the active node does a clean-up by itself:

1. **It ends every token from before the restore,** without exception.
2. **It keeps the sign-in closed for everybody,** also for administrators and with the right password. A sign-in gets the code 503 and the text `Sign-in is closed after a restore until an administrator has checked the accounts. Your password was not looked at.`
3. **It waits for you.** The sign-in opens only when somebody with a root token from the holders of the recovery shares says that the accounts are checked, in [step 7](#7-open-the-sign-in).

The reason: somebody whom you removed after the backup has an account again, and a stolen password that you changed works again.

<a id="what-works-today-and-what-is-missing"></a>

## After restoring the storage from a backup: What works today, and what is missing

|  | Today |
| --- | --- |
| Make a backup | **Not a feature of Sealward yet.** You make it with the tools of etcd, as its documentation says. |
| Put a backup back | **Not a feature of Sealward yet.** You do this with the tools of etcd too. |
| Notice that the storage is older than before | **Works** on a node that has seen newer data: it locks itself. A node that last ran before the backup was made does not notice it. |
| Keep a [new node](new-node.md) from trusting a restored storage | **Works.** It serves nothing until an active node has answered it. Tried with etcd on one computer, not yet with etcd on three. |
| Accept the restored storage on purpose | **Works,** with a command and a second person. |
| End all old tokens | **Works** by itself, after that command. |
| Keep the sign-in closed until the accounts are checked | **Works** by itself, after that command. |
| Find out which accounts, passwords and policies changed after the backup | **Missing.** You must do it by hand, see [step 6](#6-do-again-what-the-backup-does-not-know). |
| Keep the network away until that is done | **Missing.** You must do it with a firewall. |
| Tried instructions for etcd | **Missing.** This page only names what matters for Sealward. |

So do not rely on a backup that you have never put back. Try it once, on a computer that you trust as much as a node: see [check the new backup](replace-key-holder.md#check-the-new-backup).

<a id="know-this-about-a-backup"></a>

## After restoring the storage from a backup: Know this about a backup

- **To open it, you need the unseal shares from the time of the backup.** A backup does not help if too many unseal keys are lost.
- **It is as valuable as the storage itself.** Whoever has a copy and enough unseal keys can read everything in it, also many years later. This is also true for [old keys of people who left](replace-key-holder.md#old-keys-add-up).
- **Everything that was stored after the backup is lost** when you put it back.
- **Everything that was deleted or changed after the backup comes back as it was.** A removed person has an account again, a changed password is the old one, and a policy that you made stricter is as it was before. Old tokens come back too, but Sealward ends them all after [step 4](#4-tell-the-nodes-that-this-is-right).
- **The recovery shares from the time of the backup count again,** and newer ones do not. So keep the files of earlier [changes of key holders](replace-key-holder.md), and the private keys for them, for as long as you keep backups from that time.
- **A former key holder is a holder again** after you put back a backup from before the change. So replace the holders once more, right after the restore.

> Warning: **After every change of key holders, keep this order:**
>
> 1. **Make a new backup** at once, in two copies in two places.
> 2. **[Check it](replace-key-holder.md#check-the-new-backup)** by putting it back once.
> 3. **Destroy the old backups,** every copy of them, also snapshots of the disks and old storage folders.
> 4. **Only then destroy the old shares.**

Which shares you may destroy, and how to keep them until then, is on the page [when a key holder leaves](replace-key-holder.md#after-a-change-first-the-backup-then-the-old-keys).

With each backup, write down its date and the `Recovery set in use` of that day, as [shown below](#check-which-recovery-shares-count). Then you know later whose shares you need. Keep also what is not in the storage: the configuration file, the certificates and their keys, and the audit logs.

> Warning: **Never put back the state folder of a node from a backup,** and never delete or change files in it. This is `/var/lib/sealward/state`, if you did not change it. In it the node remembers what it has seen. With an older copy, the node may not notice that somebody gave it old data. Without the folder, it [serves nothing](new-node.md) until an active node has answered it.

<a id="what-you-need"></a>

## After restoring the storage from a backup: What you need

- A backup of the storage that you trust.
- Access to the storage, to the firewall and to **every** node, as their administrator.
- **A second person as [witness](../glossary.md#witness).** See the next part.
- As many [key holders](../glossary.md#key-holder) as are needed to unseal, and as many holders of recovery shares as are needed together. Both with their shares **from the time of the backup.**
- The line `enable_unauthenticated_access = ["generate-root"]` in the configuration file of every node. Step 4 checks it. After the restore no token is left, so without this line nobody can make a new root token.
- The program `curl` on the computer on which you do steps 6 and 7.
- The same version of Sealward on all nodes. Do not go back to an older version before step 7 is done.

During the whole time applications get no answer. Afterwards every application needs a new token, and every person must sign in again.

<a id="the-witness"></a>

### After restoring the storage from a backup: The witness

Two commands on this page ask for a witness. Sealward demands this also from somebody who runs it alone.

- The witness needs **no login, no key and no knowledge of Sealward.** Any adult will do who is in the room or on a video call.
- The witness sees which backup you use, and sees the command before you run it, and agrees to be named in the record.
- **Never invent a name.** Sealward cannot check it, but the record is then false, and it is what you need most if something was wrong. If you find nobody, wait. While the node is locked, the data is safe.

<a id="steps"></a>

## After restoring the storage from a backup: Steps

<a id="1-be-sure-of-the-reason"></a>

### After restoring the storage from a backup: 1. Be sure of the reason

> Warning: **A node that says that the storage went back in time is a warning.** If nobody restored the storage on purpose, somebody may have changed it. Then stop here: unseal nothing, run none of the commands below, and keep the storage, the messages of the nodes and their state folders. With these commands you would accept what a stranger has put there.

Go on only if you know what happened to the storage, and if you want the data from the backup. Write down which backup it is and from when.

**Now make sure that the shares for this backup still exist.** Each holder of an unseal share or a recovery share runs this on their own computer. It opens the shares and shows them to nobody:

```
sealward custodian open --check \
  --holder-file dana.sealward.json --key-file dana-key.pem
```

There must be a line such as `Opens with your key: unseal-share (1 of 3)`, or the same with `recovery-share`. If the recovery shares were replaced between the first setup and the backup, the ones that you need are in the file of that change:

```
sealward custodian open --check --item recovery-share \
  --answer-file recovery-shares-DATE.json --index NUMBER \
  --key-file dana-key.pem
```

For recovery shares a line begins with `Recovery set`. All holders must have the same eight digits and letters there, and they must be the ones that you wrote down with the backup. If you did not write them down, compare the date of the backup with the dates of the changes.

| What is missing | What it means |
| --- | --- |
| Enough unseal shares from that time | Nobody can open this backup. Restoring it does not help. |
| Enough recovery shares from that time | You can unseal, but nobody can make a [root token](../glossary.md#root-token). All old tokens end and the sign-in stays closed, so **nobody can use the server any more, also no administrator.** Do not restore this backup. |

<a id="2-close-the-port-then-stop-all-nodes"></a>

### After restoring the storage from a backup: 2. Close the port, then stop all nodes

1. **Close port 8200 on every node in the firewall.** Leave it open only for the nodes themselves and for the computer of the administrator. If your configuration file has more `api` listeners that others can reach, close their ports too. Leave `ssh` open: the key holders need it.

2. From a computer that is now shut out, check it:

   ```
   curl --cacert ca.pem --connect-timeout 10 \
     https://sealward.example.com:8200/v1/sys/health
   ```

   There must be **no** answer from Sealward, only an error of `curl` which says that it could not connect or that the time ran out. Any other error can mean that the port is still open. Do this for the address of each node. Do it before you stop the nodes, because afterwards this check proves nothing.

3. On every node:

   ```
   sudo systemctl stop sealward
   ```

<a id="3-put-the-backup-back"></a>

### After restoring the storage from a backup: 3. Put the backup back

Do this with the tools of etcd, as its documentation says. For Sealward these points matter:

- **Keep the present data,** even if it looks damaged. Restore into a new folder, not over the old one. The old folder holds all your secrets, so protect it like the storage itself. Remove it when everything is clear.
- **If etcd runs on several computers,** restore every one of them from the **same** backup file. The old etcd must never run beside the new one.
- **The numbers in etcd must not go back.** etcd counts every change with a number, the revision. In etcd 3.6 or later, the command `etcdutl snapshot restore` has two options for this. We have not tried them for this page:
  - `--bump-revision`, with a number that is added to the revision. It must be larger than the number of all changes since the backup. Use `1000000000`: this is enough for a backup that is up to a week old, as long as etcd got fewer than 1500 writes a second. For an older backup, use a larger number.
  - `--mark-compacted`, which belongs with it. Always use both.
- **The users and rights of etcd also come from the backup.** Users that you removed later are there again: look at the list with `etcdctl user list`, and remove them again. Then do the [check of the storage](prepare-storage.md#check). That check does not find a user too many.

<a id="4-tell-the-nodes-that-this-is-right"></a>

### After restoring the storage from a backup: 4. Tell the nodes that this is right

The command in this step is called `mark-reset`. It tells a node that you restored the storage on purpose. Only a node with this mark begins the clean-up. First see on which nodes you need it:

| Your nodes | Where to run `mark-reset` |
| --- | --- |
| All of them ran with this cluster before | On **every** node |
| Some ran before, some are new computers | On every node that ran before. Not on the new ones: do not unseal them before the clean-up is done, see step 5. |
| **All of them are new computers,** or have lost their state folder | On **one** node only. Do not unseal the others before the clean-up is done, see step 5. If this node has a [key file](../glossary.md#key-file), read [only new nodes with a key file](#only-new-nodes-with-a-key-file) first. |

> Warning: **Unseal no node without the mark before the clean-up is done.** A node that ran before could work with the old tokens and accounts from the backup. A new one serves nothing and only waits.

**While the nodes are still stopped,** look into the configuration file of every node. It must have the line `enable_unauthenticated_access = ["generate-root"]`, as in [a way back to a root token](configuration-file.md#a-way-back-to-a-root-token). Add it now if it is missing: later you would have to restart and unseal the node once more.

Then do the rest of this step on each node that the table names. Start it, but do not unseal it yet:

```
sudo systemctl start sealward
```

**Look before you go on.** Wait some seconds, so that the node can reach the storage. Then, on this node:

```
sudo journalctl -u sealward -n 100
sudo -u sealward sealward status --address unix:///run/sealward/admin.sock
```

> Warning: **Stop if one of these texts appears:** `storage holds no cluster but the local state of this node belongs to one`, `the init lock is missing`, or `The server is not set up yet.` Then the restore did not work, or the address of the storage is wrong. **Do not run the next command, and never do the first setup here.** Go back to step 3. The next command would remove the protection that still stops a new, empty cluster from taking the place of yours.

The status must say `The server is locked: applications get no secrets from it.` The messages may hold a line such as `local state shows storage rollback: node sealed`. This is right after a restore. `cluster rollback` is right only if your restore made a new etcd cluster and you are sure of the address.

A node that does not complain needs the next command too.

> Warning: **`mark-reset` cannot be undone.** The node forgets how new the data was that it has seen, and trusts what is in the storage now. After the unseal **all tokens end, and nobody can sign in** until the holders of the recovery shares have made a root token. This happens also if there was no restore.

Together with the witness, and with your own two names and your own reason:

```
sudo -u sealward vault-bin mark-reset /etc/sealward/sealward.conf \
  --mark all --operator amina --witness ben \
  --reason "storage restored from the backup of 31 January 2030"
```

The answer must be `mark-reset: applied`. If it is `mark-reset: applied, storage check pending`, the node has not reached the storage yet. It looks again by itself; check that the storage runs.

Neither a restart nor sealing and unsealing does the same as this command. A node that ran before and is left out normally stays locked.

**A new computer** that never belonged to this cluster has nothing to compare with, so it cannot notice that the storage is old. For this reason it trusts nothing: if you unseal it without `mark-reset`, it serves nothing, [asks the active node](new-node.md#what-such-a-node-does), and locks itself after 10 minutes without an answer. If there are only new computers, no node can answer, so one of them needs the command. The warning about `The server is not set up yet.` is true for a new computer too: if you see that text, stop.

<a id="only-new-nodes-with-a-key-file"></a>

#### After restoring the storage from a backup: Only new nodes with a key file

This part is for you only if **all** nodes are new computers, or have lost their state folder, and unseal themselves with a [key file](../glossary.md#key-file). If one node still has its state folder from before, use that node, as in the table above.

A new node with a key file unseals itself at the start, before you can run `mark-reset`. That is safe: it serves nothing and waits. But `mark-reset` works only on a locked node. So let it lock itself:

1. Check that port 8200 is closed. Start **one** node only.
2. Let it run, and follow its messages with `sudo journalctl -u sealward -f`. After about 10 minutes the node must say `sealward: critical: no active node answered for 10 minutes: this node seals itself.`, with more text after it. **Do not stop or restart it before that:** it would unseal itself again, and the 10 minutes would begin again. Time in which it cannot read the storage does not count.
3. Now the node is locked and stays locked, also after a restart. Run `mark-reset` on it, as [shown above](#4-tell-the-nodes-that-this-is-right), with the [witness](#the-witness). **From then on it is certain that all tokens end and the sign-in closes. Without enough holders of recovery shares nobody can sign in any more.** The answer must be `mark-reset: applied`.
4. Unseal it with `keyfile-unseal`, as in [step 5](#5-unseal-the-nodes), again with the witness, and wait there for the clean-up.
5. Start the other nodes only when the clean-up is done.

<a id="5-unseal-the-nodes"></a>

### After restoring the storage from a backup: 5. Unseal the nodes

> Warning: **Unseal only the nodes on which `mark-reset` said `applied`.** Leave any other node locked until the clean-up is done. Do not start another node with a [key file](../glossary.md#key-file) before that, because it can unseal itself. Check once more that port 8200 is closed for everybody else.

Let the key holders [unseal each of these nodes](unseal-seal.md#unseal-a-node), as after every start, with the unseal shares from the time of the backup. A node with a key file that stays locked needs [`keyfile-unseal`](#a-node-with-a-key-file) instead.

**Then wait for the clean-up.** Follow the messages on the nodes, and stop with Ctrl and C:

```
sudo journalctl -u sealward -f
```

The active node must say `sealward: restore clean-up done`. Before that you can see `sealward: critical: restore clean-up running: tokens from before the restore are ending`, and requests with a token get the code 503 and a text that begins with `Restore clean-up running.` After it the node says `sealward: critical: sign-in is closed after a restore until the accounts are checked`. This is right, and it comes again every hour until step 7. If the clean-up does not end, see [below](#if-it-does-not-work).

**Now start and unseal the nodes that had to wait,** without `mark-reset`. Leave the active node running. A new node serves nothing at first and joins when the active node has answered it, normally within some seconds.

Then ask **each** node for its [health](health.md), at its own address and not through a load balancer. One must answer 200, the others 429. A node that still answers 503 after a minute is not ready: look at its messages. If a node locks itself again, look up its line [below](#if-it-does-not-work).

<a id="a-node-with-a-key-file"></a>

#### After restoring the storage from a backup: A node with a key file

A node with a key file can stay locked, also after a restart. On a node on which you ran `mark-reset`, do this right after it. On any other node, only when the clean-up is done. It needs the witness:

```
sudo -u sealward vault-bin keyfile-unseal /etc/sealward/sealward.conf \
  --operator amina --witness ben --reason "storage restored"
```

The answer must be `keyfile-unseal: applied`.

<a id="6-do-again-what-the-backup-does-not-know"></a>

### After restoring the storage from a backup: 6. Do again what the backup does not know

The sign-in stays closed until step 7, so take the time that you need. A root token lasts one hour. If that is not enough, make another one and go on.

<a id="make-a-root-token"></a>

#### After restoring the storage from a backup: Make a root token

[Make a new root token](new-root-token.md), with the recovery shares **from the time of the backup.** Stop on that page at “Use the token”, and first [check which recovery shares count](#check-which-recovery-shares-count). Then go on there, up to the file `token-header.txt`, and do the rest here in the same terminal.

If `sealward.example.com` leads to a load balancer, write the name of the active node in its place.

<a id="look-at-the-audit-log"></a>

#### After restoring the storage from a backup: Look at the audit log

Check that the [audit log](audit-device.md) is written. If the backup is from before it was switched on, switch it on again: without it Sealward refuses nearly every request.

<a id="check-the-accounts-and-everything-else-that-was-changed"></a>

#### After restoring the storage from a backup: Check the accounts and everything else that was changed

> Warning: **Be thorough here.** When you open the sign-in in step 7, every account that is still there can sign in again, also the one of a person who left or of a thief who knows an old password.

Compare with your notes and with the audit log since the backup. Where a linked page uses the file `my-header.txt`, write `token-header.txt`: nobody can sign in with their own account yet. All of this is as it was at the time of the backup:

- **Users and passwords:** remove again the people who left, and change again every password that was changed, above all a stolen one.
- **Administrators:** read the [report](administrator-report.md#get-the-report) with `sealward admin report --token-file root-token`, the address and `--ca-file ca.pem`. It names every account with a role. Each of them must still need it.
- **[Locked accounts](administrator-report.md#see-the-locks-of-administrators):** lock again what was locked after the backup. An account that was unlocked after it is locked again.
- **[Policies](../user/policies.md):** make them again as they were last, above all those that were made stricter.
- **Key holders:** if the recovery shares were replaced after the backup, [replace them](#check-which-recovery-shares-count) once more, before step 7. That work needs a root token of its own in the folder `/run/sealward-ceremony`: make one as its page says. It ends that token at its end, and you go on here with your own.
- **Ways to sign in and connected engines:** switch off again what was switched off.
- **Stored secrets:** a changed secret has its old value again, and a deleted one is back.
- **Accounts in other systems.** If Sealward makes accounts for you, for example in a database: it does not know the ones that it made after the backup. They stay open until somebody removes them **in that other system.** Look there for them. Accounts that had already ended can be in Sealward’s list again.

<a id="7-open-the-sign-in"></a>

### After restoring the storage from a backup: 7. Open the sign-in

Do this only when **everything** in step 6 is done, and when **every** node on which you ran `mark-reset` answers 200 or 429 for its [health](health.md), as in step 5. If one of them still answers 503, it could later begin the clean-up again: all tokens would end and the sign-in would close once more.

You need:

- a root token that the holders of recovery shares made. The one from the first setup is refused.
- an [audit log](audit-device.md) that works, because this step is recorded.

> Warning: **From now on every account that you kept can sign in.** There is no command that only closes it again. If you find a problem later, [lock the account](administrator-report.md#lock-an-account-at-once).

```
curl --cacert ca.pem -i -H @token-header.txt --request POST \
  https://sealward.example.com:8200/v1/sys/sealward/restore/accounts-checked
```

The code must be 204, without a text. The active node then says `sealward: restore: accounts checked, sign-in is open`. For another code:

| Code | What to do |
| --- | --- |
| 403 | The token has ended, or it is not a root token from the holders of recovery shares. [Make a new one](new-root-token.md). |
| 503 | Nobody knows whether the sign-in is open. Look at the messages of the active node. If they do not say `sealward: restore clean-up done`, wait for it. Then send the command again: this does no harm, also if the sign-in is open already. |

<a id="hand-out-new-tokens-and-end-the-root-token"></a>

#### After restoring the storage from a backup: Hand out new tokens and end the root token

Make [new tokens](../user/tokens.md#make-a-token-for-a-task) for the applications, each with its policies and with `"no_parent": true`. Without this they end together with the root token.

Then [end the root token](new-root-token.md#when-the-task-is-done).

<a id="8-open-the-port-again"></a>

### After restoring the storage from a backup: 8. Open the port again

Do this only when steps 6 and 7 are done, and the recovery shares are in the right hands, see the next part. Open port 8200 in the firewall as it was before, and ask for the [health](health.md) from the computer of an application.

If you cannot finish step 6, leave the sign-in and the port closed.

<a id="check-which-recovery-shares-count"></a>

## After restoring the storage from a backup: Check which recovery shares count

With the root token still in the file `/run/sealward-ceremony/root.token`:

```
sudo -u sealward sealward custodian status \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock
```

The tool says, for example, `Recovery set in use: 0a1b2c3d`. It must be the same as the line `Recovery set` that the holders saw in [step 1](#1-be-sure-of-the-reason).

**If the recovery shares were replaced after the backup,** the shares of the earlier holders count again, also those of somebody who has left. So [replace them](replace-key-holder.md#replace-holders-of-recovery-shares) once more before you open the sign-in. Throw away no share, neither old nor new, until that page says so.

<a id="if-it-does-not-work"></a>

## After restoring the storage from a backup: If it does not work

These lines come from the node. Each begins with `sealward: critical:`, unless it is shown in full.

| The line says | What it means |
| --- | --- |
| `local state shows storage rollback: node sealed` | The storage holds older data than this node has seen. |
| `local state shows cluster rollback: node sealed` | It is another storage, or one that was made anew. **Go on with step 4 only if your own restore made a new etcd cluster and the address is right.** |
| `local state shows sentinel rollback: node sealed` | The marker with which Sealward notices old data is older than before, or it is missing. If **every** node says this after your restore, also a new one, the backup has [no marker](#the-backup-has-no-marker). |
| the same with `recovery`, `keyring` or `seal-config` | One of the most important records is older than before. |
| `storage holds no cluster but the local state of this node belongs to one` | **Stop.** The storage is empty, or it is the wrong one. Check its address and `product_prefix`, or restore it again. Do not use `mark-reset`, and do not do the first setup. |
| `the init lock is missing but the cluster holds data` | **Stop.** A part of the data is missing. Restore the whole backup again. |
| `no local state found: this node serves nothing until the active node has proved the storage to it` | Normal on a new computer. When the active node has answered, the node says `first use: this node took its marks over from the cluster`. **On a node that ran before, its state folder was lost or removed.** Stop it with `sudo systemctl stop sealward`, and find out why. |
| `sealward: this node has no sentinel mark of this cluster: it asks the active node and does not take the lead` (this is the full line) | A new node, or one without its state folder, waits for the active node. Normal for some seconds. |
| `no active node answers this new node:`, and what to do | Nobody has answered for a minute. If a node with `mark-reset` is still to be unsealed, do that: the waiting node then joins. If all nodes are new, see [step 4](#4-tell-the-nodes-that-this-is-right). If you restored nothing, see [if the node goes on waiting](new-node.md#if-the-node-goes-on-waiting). |
| `no active node answered for 10 minutes: this node seals itself.`, and what is needed | The new node has locked itself. When a node is active, unseal it again; with a key file, use [`keyfile-unseal`](#a-node-with-a-key-file). If all nodes are new, go on with [step 4](#4-tell-the-nodes-that-this-is-right). |
| `local state unusable cause=decode; node stays sealed`, or with `cause=read` or `cause=newer-version` | The node cannot read its own state file. See [if the state file cannot be read](new-node.md#if-the-state-file-cannot-be-read). **Do not run `mark-reset` for this while another node is active or can become active:** it ends all tokens. |
| `restore clean-up running: tokens from before the restore are ending` | Normal after step 4. Wait for `sealward: restore clean-up done`. |
| `sign-in is closed after a restore until the accounts are checked` | Normal until [step 7](#7-open-the-sign-in). The line comes at every start and once an hour. |
| `the restore clean-up stopped and is tried again:`, with a cause | The node tries again by itself. If the line `sealward: restore clean-up done` does not come, remove the cause that it names. Most often the storage does not answer. |
| `restore clean-up cannot start:`, with a cause | The same. Check the storage first, then the disk of the node. |
| `restore clean-up did not start in time: leadership given up` | The clean-up could not begin for a minute, so this node lets another one become active. It leaves a note in the storage, and the next active node then does the clean-up, also one without `mark-reset`. But the note cannot be left while the storage takes no writes. **So keep every node locked that ran before and on which you did not run `mark-reset`,** otherwise it could take over and work with the old data. Then remove the cause. |
| `this node was marked for a restore and another node is active without the clean-up: not ready` | Look at the active node. **If it has not said `sealward: restore clean-up done`,** a node without the mark was unsealed too early, and it may be working with the old data. Stop all nodes, and begin again with step 4. **If it has said so** and the line does not end within a minute, this node was marked although it was new or had lost its state folder. Then [move its state folder aside](new-node.md#move-the-state-folder-aside), and unseal it again. |
| `the rollback sentinel does not open: restore clean-up cannot start: node sealed` | The marker in the storage is damaged. Restore a good backup. |

After a restore that you made on purpose, steps 4 and 5 are the answer to the first four. If you did not restore anything, go to [step 1](#1-be-sure-of-the-reason). No command skips the clean-up.

<a id="the-backup-has-no-marker"></a>

### After restoring the storage from a backup: The backup has no marker

Sealward writes a marker into the storage at the first setup, and renews it all the time. With it, a node notices old data. If the marker is missing, for example in a backup from a build before this version, **every** node refuses the storage with `sealward: critical: local state shows sentinel rollback: node sealed`. No node makes a new marker by itself.

**The best way back is another, good backup.** If you have none, and you are sure that nobody else has changed the storage:

> Warning: **This ends all tokens and closes the sign-in,** as after every restore. You need the holders of the recovery shares, and the line `enable_unauthenticated_access = ["generate-root"]` in the configuration file. Without them nobody can sign in any more.

1. Close port 8200, as in [step 2](#2-close-the-port-then-stop-all-nodes), and leave all nodes locked. On **one** node only, together with the [witness](#the-witness):

   ```
   sudo -u sealward vault-bin mark-reset /etc/sealward/sealward.conf \
     --mark storage --operator amina --witness ben \
     --reason "the backup of 31 January 2030 has no marker"
   ```

2. Unseal this node, and wait until it says `sealward: restore clean-up done`. It has now made a new marker.

3. Only then restart the other nodes and unseal them, **without** `mark-reset`. A node with a key file needs `keyfile-unseal`, as in [step 5](#5-unseal-the-nodes).

4. Go on with [step 6](#6-do-again-what-the-backup-does-not-know).

<a id="answers-of-the-tools-and-of-the-server"></a>

### After restoring the storage from a backup: Answers of the tools and of the server

| What you see | What to do |
| --- | --- |
| `Sign-in is closed after a restore until an administrator has checked the accounts. Your password was not looked at.` from the server, or `Nobody can sign in now: the data of this server was restored from a backup, ...` from the program `sealward` | Do steps 6 and 7. The code is 503, also with a right password. |
| `Restore clean-up running. Tokens from before the restore do not work. Sign in again when the clean-up is done.` from the server, or `The data of this server was restored from a backup, and the server is still cleaning up. ...` from the program `sealward` | Wait for `sealward: restore clean-up done` in the messages of the active node. |
| `the storage holds another cluster`, and two long numbers | The address of the storage is wrong, or it is not the backup of this cluster. Nothing was changed. Check the address. |
| An unseal ends with `Your share is not the cause: the server has a problem of its own and stayed locked.` | Give no more shares. Look for one of the lines above. Step 4 is probably missing on this node. |
| `mark-reset works only while the node is sealed` | The node is unsealed. **If it ran before, it accepted the storage, and after a restore it may be working with the old data:** stop all nodes, and begin again with step 4. If it is new and waits, it serves nothing. With key holders, restart it: it is then locked, and you can run the command. With a key file, [let it lock itself](#only-new-nodes-with-a-key-file). |
| `the server does not answer on its admin unix socket, or it is not run by this user` | Check that the node runs, and begin the command with `sudo -u sealward`. |
| The witness is refused | Name a [real second person](#the-witness). The word `none` and your own name are not accepted. Write both names without accents or other special letters. |
| `the outcome of the reset is unknown` | Check the disk of the state folder. Then restart the node and run the command again. |
| `reset applied, outcome not recorded` | It was done, but the node could not write that down. Check the disk of the state folder, then restart the node. |
| `the local state blocks unseal; see "Restore the storage" (install/restore-storage)` | Step 4 is missing on this node. |
