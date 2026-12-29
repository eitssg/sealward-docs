---
title: "Switch on the audit log"
guide: "Installation guide"
page: "install/audit-device.html"
version: "development, not released"
status: "partly draft"
---

<a id="switch-on-the-audit-log"></a>

# Switch on the audit log

The [audit log](../glossary.md#audit-log) records every request and its answer: when it came, from which address, for which path, with which policies, and the [name of the token](#the-name-of-the-token). Do this right after the first setup. Until there is a place to write the log to, Sealward refuses nearly every request that carries a [token](../glossary.md#token). It answers with the code 503 and

```
{"errors":["audit system internal error"]}
```

That is on purpose: nothing is done without a record of it. The place is called an [audit device](../glossary.md#audit-device). This page switches on a file, the simplest kind.

> Warning: **Choose the name and the path with care. An audit device cannot be removed or changed later in this version.** If the path is wrong, the way out is to make that folder on every node. A device that cannot write stops the node after some time, even if you add a second one.

<a id="what-you-need"></a>

## Switch on the audit log: What you need

- An unsealed, active node.
- A [root token](../glossary.md#root-token). It ends one hour after it was made. You get the first one at the [first setup](first-setup.md). If it has ended, [make a new root token](new-root-token.md).
- Access to the computer of every node, as its administrator.
- A program that sends requests. The examples use `curl`.

<a id="steps"></a>

## Switch on the audit log: Steps

<a id="1-make-a-folder-on-every-node"></a>

### Switch on the audit log: 1. Make a folder on every node

All nodes of a [cluster](../glossary.md#cluster) use the same device, and each node writes its own file. So the folder must exist on each of them. With a service account named `sealward`:

```
sudo install -d -m 0700 -o sealward /var/log/sealward
```

The folder must be a real folder, not a link, and so must every folder above it. Choose a disk with enough room.

**Use a folder that is only for audit logs, and that does not lie below a folder with the configuration, a key or a certificate.** `/var/log/sealward` is right if you keep the other files in `/etc/sealward`, as these pages do. Wrong is, for example, a configuration file `/data/config.hcl` with a log `/data/logs/audit.log`: the log is in a folder of its own, but below `/data`.

Sealward does not write the log into these folders or anything below them:

- the state folder and the run folder,
- the folders with the certificate and key files of the listeners,
- the folder of the setting `bootstrap_log`, which is `/var/lib/sealward` if you did not change it,
- the folder with the configuration file,
- the folder with the [key file](../glossary.md#key-file) that unseals the node,
- the folders with the certificates and the key for the storage.

If one of these files is a link, the folder to which it leads is closed too.

> Warning: **If you used an earlier build, check the path of your log before you update.** The last three folders were not closed before. A device that writes into one of them, or below it, gets no more records after the update, and in time the node refuses requests. [Move the other files](#an-audit-file-is-in-a-folder-of-the-server) first.

If you [restricted the service](service.md#restrict-the-service), it can write only to the folders that are named after `ReadWritePaths`. `/var/log/sealward` is one of them. For another folder, add it there, then restart and unseal the node, before you go on.

**Do this carefully on every node.** When you switch the device on, only the active node checks its own folder. A mistake on another node shows only when that node has become active.

<a id="2-put-the-token-into-a-file"></a>

### Switch on the audit log: 2. Put the token into a file

If you come from the first setup and `token-header.txt` is already in this folder, go on with step 3. The command below would empty the file.

A token that you type into a command can be seen by others on the computer and stays in the history of the shell. So write it to a file that only you can read, in a folder that is only in memory. The variable `XDG_RUNTIME_DIR` names this folder. In the folder with your `ca.pem`:

```
echo "$XDG_RUNTIME_DIR"
cp ca.pem "$XDG_RUNTIME_DIR/"
install -m 0600 /dev/null "$XDG_RUNTIME_DIR/token-header.txt"
cd "$XDG_RUNTIME_DIR"
```

The first command must show a folder, for example `/run/user/1000`. If it shows an empty line, stop, and sign in directly instead of with `su`. Do the next steps in the same terminal.

Open `token-header.txt` with a text editor and write one line, with your token after the colon:

```
X-Vault-Token: YOUR-TOKEN
```

<a id="3-describe-the-device"></a>

### Switch on the audit log: 3. Describe the device

Write this to a file named `audit-device.json`:

```
{
  "type": "file",
  "description": "Main audit log",
  "options": {
    "file_path": "/var/log/sealward/audit.log"
  }
}
```

<a id="4-switch-it-on"></a>

### Switch on the audit log: 4. Switch it on

The last part of the address, `main`, is the name of the device. It has at most 128 characters and no slash.

```
curl --cacert ca.pem -i -H @token-header.txt \
  --data @audit-device.json \
  https://sealward.example.com:8200/v1/sys/audit/main
```

**The answer can take some seconds.** The node first opens the file once, and then waits up to 10 seconds until it uses the new device. Do not interrupt it.

The answer has the code 204 and no text. It says that the device is known and that this node could open the file. **It does not say that the records arrive there.** The next step shows that.

<a id="5-check-that-the-file-is-written"></a>

### Switch on the audit log: 5. Check that the file is written

Do not leave out this step. Send a request that must be recorded:

```
curl --cacert ca.pem -i -H @token-header.txt \
  "https://sealward.example.com:8200/v1/sys/policies/acl?list=true"
```

If the answer is 503 with `audit system internal error`, the node was not ready in time with the new device. Wait 15 seconds and send it again.

The code 200 says only that the node has the record in its own waiting line, which is kept in the state folder. The audit log works when the record is in the file. So look at the file now, on the active node:

```
sudo tail -n 2 /var/log/sealward/audit.log
```

- **You see lines of JSON** with the time of your request: the audit log works on this node.
- **The file is still missing or empty after a minute, or the request still gets 503:** see [below](#the-file-stays-empty-or-requests-get-503). Repair this before you go on.

Look at the file on the other nodes too, when one of them has become active.

<a id="6-remove-the-token-file"></a>

### Switch on the audit log: 6. Remove the token file

If you come from the first setup, you still need the file for the next steps there. Delete it when they are done. Otherwise delete it now:

```
rm token-header.txt
```

<a id="what-is-in-the-log"></a>

## Switch on the audit log: What is in the log

Each line is one record in JSON. Most requests have two: `"type":"request"` and `"type":"response"`. Both have the same `id` in their `request` part, so that you can match them. A record holds the time, the kind of request, the path, the address of the caller, the policies and the [name of the token](#the-name-of-the-token), and the error, if there was one.

Tokens, and the text values that were sent and returned, are not written in readable form. In their place stands a code that is made with a secret key. The same value always gives the same code in one device, so you can still see that two requests used the same token. This does not work between two devices, because each has a key of its own.

The path, the names of the fields and the name of the token are readable. **Never put a secret into a path or into a name.**

<a id="the-name-of-the-token"></a>

### Switch on the audit log: The name of the token

In the audit log, each request that was sent with a valid token shows the name of this token, in `auth`, `display_name`. The name depends on how the token was made:

| How the token was made | Name in the log |
| --- | --- |
| Sign-in of the account `alice` at the method `userpass/` | `userpass-alice` |
| Sign-in of the account `alice` at the method `team/people/` | `team-people-alice` |
| Made from another token, with the name `report` | `token-report` |
| Made from another token, without a name | `token` |
| Root token from the first setup or from the recovery shares | `root` |

- The account stands there in small letters, also if somebody typed it with capital letters. A very long name is cut off at the end.
- The record of the sign-in itself has the name in its answer: in `response`, `auth`, `display_name`. A sign-in that failed has no name in this field.
- **The name is a hint, not a proof.** Whoever makes a token from another one chooses its name, and the log does not show there which account made it. Two requests used the same token for certain only if the code of the [accessor](../glossary.md#accessor) is the same, in records of the same device.
- Records that an earlier build of Sealward wrote do not have the name.

The page about a stolen password shows how to find [what an account did](../user/stolen-password.md#see-what-the-account-did).

<a id="settings-of-a-file"></a>

## Switch on the audit log: Settings of a file

These go into `options`.

| Option | If you leave it out | What it does |
| --- | --- | --- |
| `file_path` | required | The full path of the file. It begins with `/` and has no `..` in it. |
| `mode` | `0600` | `0600`: only the service account can read the file. `0640`: a group can read it too. |
| `group` | the group of the service account | The group for the mode `0640`. |
| `format` | `json` | `json`, or `jsonx`, which is XML. |
| `prefix` | none | A text at the beginning of each line. |
| `hmac_accessor` | `true` | Also hide the [accessors](../glossary.md#accessor) of tokens. |
| `elide_list_responses` | `false` | In the answer to a list, write only how many entries there were. |

<a id="let-another-program-read-the-log"></a>

### Switch on the audit log: Let another program read the log

Another program may need to read the log, to send it to a central place. Prepare this before you switch the device on, because a device cannot be changed later. Do steps 1 to 5 on every node. The example uses a group with the name `sealward-audit` and the number 1500.

1. Make a group that is used only for this. Its number must be 1000 or higher and the same on every node:

   ```
   sudo groupadd --gid 1500 sealward-audit
   ```

2. Add the service account to the group. Without this, Sealward cannot give the file to the group, and the file is not written:

   ```
   sudo usermod -aG sealward-audit sealward
   ```

3. Let the group into the folder:

   ```
   sudo chgrp sealward-audit /var/log/sealward
   sudo chmod 0750 /var/log/sealward
   ```

4. Write the number into the [configuration file](configuration-file.md#audit-settings):

   ```
   audit_collector_gids = [1500]
   ```

5. [Restart the node](stop-restart.md). It learns of the new group only when it starts. It must then be unsealed again.

6. Switch the device on as in [step 3](#3-describe-the-device), with two more options: `"mode": "0640"` and `"group": "1500"`.

Then add the account of the other program to the same group.

<a id="when-the-file-grows"></a>

## Switch on the audit log: When the file grows

The file grows with every request, and Sealward does not shorten it. Rename it from time to time with a tool of your own, such as `logrotate`. Sealward sees that the file is gone and begins a new one with the same name. It needs no signal and no restart. Do not let the tool copy and then empty the file, because records can be lost in between.

<a id="other-kinds-of-devices"></a>

## Switch on the audit log: Other kinds of devices

| Type | Where the records go | Important options |
| --- | --- | --- |
| `file` | A file | See above |
| `socket` | A program on the same computer that collects records | `address`; `socket_type`, which is `tcp` or `unix`; for `unix` also `peer_uid`, the user number of that program |
| `syslog` | The system log of the computer | `facility`, `tag` (normally `sealward`) |

A `socket` device must have an address on the same computer, because the records are not encrypted on their way.

You can have more than one device. Two devices on different disks are a good idea: if one fails, the other still has the records. Repair the failed one soon. Its records wait in the state folder, and when the room for them is used up, the node refuses requests, even if the other device works.

<a id="if-it-does-not-work"></a>

## Switch on the audit log: If it does not work

**Step 4 gives an error.** Nothing was changed. The text says why:

| Code and text | What to do |
| --- | --- |
| 403 `permission denied` | The token has ended or is not a root token. |
| 400 `file path is required` | Add `file_path` to `options`. |
| 400 `audit file path must be absolute` | Begin the path with `/`. |
| 400 `the mode of an audit file is 0600 or 0640` | Use one of these two. |
| 400 `the audit file group is neither the service group nor a configured collector group` | Add the group number to `audit_collector_gids` and restart the node. |
| 400 and a longer sentence about the folder or the file, for example `the folder of the audit file does not exist` | The node could not use the file. The sentence says what to do. Correct it and do step 4 again. |
| 400 `unknown backend type` | Use `file`, `socket` or `syslog`. |
| 400 `backend already registered` | A device with this name exists. Choose another name. |
| 500 `another audit device writes to the same destination` | Choose another path. The code 500 often means that something may have been done. Here nothing was. |

<a id="the-file-stays-empty-or-requests-get-503"></a>

### Switch on the audit log: The file stays empty, or requests get 503

Look at the messages that the node prints. These lines are about the audit log:

| The line holds | What it means |
| --- | --- |
| `an audit sink failed to deliver: its records wait in the queue` | The device is known, but the node cannot write to it. |
| `an audit sink is more than 60 seconds behind` | The same, for longer than a minute. |
| `the sink of an audit device could not be built from its stored settings and delivers nothing` | A setting of the device does not fit this node. Most often its group is missing in `audit_collector_gids` on this node. The node refuses requests with 503 until this is repaired. |
| `an audit sink delivers again` | The device works again. |

What to do:

1. Check the folder on that node. Does it exist? Does it belong to the service account? Is any part of the path a link? Is it one of the folders that [step 1](#1-make-a-folder-on-every-node) excludes?
2. Check that the disk is not full.
3. Correct the cause. The node tries again by itself, at the latest after about half a minute, and writes the records that were waiting. After a change of the configuration file you must [restart the node](stop-restart.md).
4. Do step 5 again.

**If the path itself was wrong,** make that folder on every node, so that the device can write. A second device does not repair the first one. This does not help if the path lies in one of the folders that step 1 excludes: such a device can never write there while that folder is in use for the other purpose. So check the path twice before step 4.

**Do not wait with the repair.** The records wait in the state folder, and there is room for about 1 GiB. When it is nearly used up, the node refuses requests with 503, and you cannot take the device away.

<a id="an-audit-file-is-in-a-folder-of-the-server"></a>

### Switch on the audit log: An audit file is in a folder of the server

> Warning: **Draft.** Nobody has followed this part from beginning to end yet.

At the start the node can print a line with this text:

```
an audit file is in a folder that the server uses for its own files
(state, run time, key, certificate or configuration files) and receives nothing
```

You cannot move the audit file, because a device cannot be changed. So move the other files:

1. Find the files that are in the way: the configuration file, key files and certificates that lie in the folder of the audit log **or in any folder above it**. For the log `/data/logs/audit.log`, look in `/data/logs` and in `/data`.

2. Move them to a folder that has no audit log in it or below it, for example `/etc/sealward`. `sudo mv` keeps the owner and the mode, and `-n` never replaces a file that is already there. If the old file is still in its place afterwards, the name was taken: choose another one.

   ```
   sudo mv -n /data/config.hcl /etc/sealward/sealward.conf
   sudo ls -l /etc/sealward
   ```

   Each file must still belong to the service account and be closed to everybody else. **Move a [key file](../glossary.md#key-file) with special care, and have a safe copy first: without it the node cannot unseal itself.**

3. Write the new places into the configuration file. If you moved the configuration file itself, change its path in the [service](service.md) too.

4. [Check the configuration file](configuration-file.md#check-the-file), then [restart the node](stop-restart.md). The records that were waiting are then written.

**If you cannot move the files at once,** the command in the [next part](#if-you-need-more-time) lets the node go on for at most 24 hours. The records wait during this time. It only delays the problem, so move the files within that time.

<a id="if-you-need-more-time"></a>

### Switch on the audit log: If you need more time

Two people can together tell one node to go on without a device for at most 24 hours. This works only for a device that is failing. Run the command on that node, as the service account, with the name of the device and two different names:

```
sudo -u sealward vault-bin audit-sink suspend \
  /etc/sealward/sealward.conf main \
  --operator "NAME-1" --witness "NAME-2" \
  --reason "disk is being replaced"
```

If it worked, the answer begins with `audit-sink suspend: suspended for 24 hours`. It needs the `unix` listener for `admin` from the [configuration file](configuration-file.md#a-small-file-to-start-from).

- The device stays switched on, and its records go on waiting in the state folder. They are written when the device works again. So keep an eye on the free room of that disk.
- If 24 hours are not enough, two people can run the same command again before they are over.
- The time ends early when the device works again, and also when the node restarts. After a restart, run the command again if the device still fails.
- The command itself is recorded, with both names and the reason.

<a id="see-the-devices"></a>

### Switch on the audit log: See the devices

```
curl --cacert ca.pem -H @token-header.txt \
  https://sealward.example.com:8200/v1/sys/audit
```

<a id="if-the-disk-fails-later"></a>

## Switch on the audit log: If the disk fails later

Records are first written to the state folder and then sent to the devices. The node refuses requests with 503

- if the disk of the state folder does not take a record within five seconds,
- if that disk is nearly full,
- if so many records wait for a device that the room for them is used up (about 1 GiB).

When the cause is gone, the node goes on by itself.

You can still [seal](../glossary.md#seal) a node in this state. Never delete files in the state folder to make room: records that were not delivered yet would be lost for good.
