---
title: "Make a new root token"
guide: "Installation guide"
page: "install/new-root-token.html"
version: "development, not released"
status: "draft"
---

<a id="make-a-new-root-token"></a>

# Make a new root token

> Warning: **Draft.** The commands on this page are built, but nobody has followed the page from beginning to end yet.

A [root token](../glossary.md#root-token) ends one hour after it was made. When you need another one, the holders of [recovery shares](../glossary.md#recovery-share) make it together. This planned step is called a [ceremony](../glossary.md#ceremony).

> Warning: **A root token can do everything.** Make one only for a task that needs it, and end it when the task is done.

<a id="who-takes-part"></a>

## Make a new root token: Who takes part

- **The officiant** begins the ceremony and receives the new token. This person is the administrator of the computer on which the active node runs, with full `sudo` rights.
- **The key holders** each bring one recovery share. You need as many as the [threshold](../glossary.md#threshold) says that was chosen at the first setup. Shares that unseal a node do not work here.

The key holders need no `sudo` rights and get none. They come to the officiant’s terminal, one after the other.

> Warning: **For key holders: the administrator of this computer can see and copy what you enter there,** your share and also your private key. So take part only if you trust this person with it. Stay at the keyboard yourself, and take your stick with you. A copied share stays valid until the recovery shares are [replaced](replace-key-holder.md).

Bring everybody together before you begin. Two times are fixed:

- The whole ceremony may take **15 minutes**. After that it ends, and you begin again.
- Between two shares there may be at most **60 seconds**. After a longer pause Sealward forgets the shares that were entered, and all of them must be entered again.

<a id="choose-the-way"></a>

## Make a new root token: Choose the way

|  | In one sitting | As a team, with files |
| --- | --- | --- |
| How a holder gives the share | Types it, without seeing it on the screen | With their file `NAME.sealward.json` and their private key |
| Commands of the officiant | One | Two |
| What passes through this computer | The share | The private key of the holder, and with it everything in the file |

A share is a long row of letters and digits. If typing it within 60 seconds is too hard, use the second way.

**The second way does not divide the power.** The officiant holds both parts of the token there too.

<a id="what-you-need"></a>

## Make a new root token: What you need

- The [active node](../glossary.md#active-node), unsealed: its [health](health.md) is 200. A standby node refuses.
- In its configuration file, a `unix` listener for `admin`, and the line `enable_unauthenticated_access = ["generate-root"]`. Both are in the [small file to start from](configuration-file.md#a-small-file-to-start-from). If the line is missing, read [this warning](#if-the-line-is-missing) before you restart anything.
- The program `sealward` on the computer of that node.
- The [`ca.pem` for users](certificates.md#which-file-goes-where), in the folder in which the officiant works.

Do all steps on the computer of the active node. The commands run as the service account `sealward`, because only that account can use the socket file.

<a id="if-the-line-is-missing"></a>

### Make a new root token: If the line is missing

> Warning: **To add the line you must restart the node, and a restart locks it.** Do that only if enough holders of **unseal** shares are ready. If too few unseal keys are left, do not restart: nobody could ever open the node again.

Leave `generate-root` in this list: it works without a token only on the server’s own socket, still needs enough recovery shares, and is your way back when no root token is left; only `rekey` must be removed after use.

If you still have a valid root token, you need neither the line nor a restart. Give it with `--token-file`.

<a id="make-a-private-folder"></a>

### Make a new root token: Make a private folder

It is in memory, not on the disk, and is gone when the computer stops:

```
sudo install -d -m 0700 -o sealward -g sealward /run/sealward-ceremony
```

> Warning: **Before you delete this folder anywhere on this page, look what is in it:** `sudo ls /run/sealward-ceremony`. If it holds `new-shares.json`, it is from a change of recovery shares. Do not delete it before the [check of that change](replace-key-holder.md#8-check) is clear and every holder has a copy.

<a id="in-one-sitting"></a>

## Make a new root token: In one sitting

<a id="before-each-holder-opens-the-share"></a>

### Make a new root token: Before: each holder opens the share

Each holder does this on their own computer, where nobody else can see the screen:

```
sealward custodian open --item recovery-share \
  --holder-file dana.sealward.json --key-file dana-key.pem --show
```

The share stands on the screen once. The holder types it at the officiant’s terminal later. Do not send it to anybody, and do not write it into a file or a chat. **Close this window as soon as you have typed the share.** Otherwise it can still be read there by scrolling back.

If the recovery shares [were replaced](replace-key-holder.md) since the first setup, the share in the file `NAME.sealward.json` no longer counts. Then use the file of that change: write `--answer-file FILE --index NUMBER` in place of `--holder-file` and its path.

<a id="make-the-token"></a>

### Make a new root token: Make the token

The officiant runs this in a terminal, with all holders there:

```
sudo -u sealward sealward root-token create \
  --address unix:///run/sealward/admin.sock \
  --out /run/sealward-ceremony/root.token
```

The tool says that a ceremony has begun, how many holders are needed, both time limits, and that the administrator can see what is typed. Then it asks:

```
Share 1 of 2 (input is hidden):
```

Each holder types their own share. After each one the tool says how many the server has, for example `Accepted: 1 of 2.` If it says that all shares must be entered again, begin with the first holder.

After the last share the token is in the new file `root.token`. It is not shown. The hour begins now. Go on with [use the token](#use-the-token).

To stop at a prompt, press Ctrl and C. The tool then stops its own ceremony and says so.

<a id="as-a-team-with-files"></a>

## Make a new root token: As a team, with files

<a id="1-begin"></a>

### Make a new root token: 1. Begin

```
sudo -u sealward sealward root-token create \
  --address unix:///run/sealward/admin.sock \
  --otp-out /run/sealward-ceremony/otp.json
```

The tool shows the code of the ceremony. The file `otp.json` holds a one-time password that hides the new token until step 4.

**Do not give this file to anybody, and do not lose it.** Without it no token can come out of this ceremony.

The tool also shows commands for the next steps. Use the ones on this page, because they contain the right folder.

<a id="2-compare-the-code"></a>

### Make a new root token: 2. Compare the code

The officiant tells the code to every key holder, in the room or on the telephone. Each key holder compares it, at the officiant’s terminal, with what the server shows:

```
sudo -u sealward sealward custodian status \
  --address unix:///run/sealward/admin.sock
```

The answer names `generate-root`, the code after `nonce`, and how many shares have been received. It can also say that `rekey-recovery-key` could not be read. That is normal, because it is another ceremony.

> Warning: **If the codes differ, stop.** Do not enter a share. Somebody else may have begun a ceremony of their own, and your share would help them.

<a id="3-give-the-shares"></a>

### Make a new root token: 3. Give the shares

Each key holder runs this in the officiant’s session, in the folder of their own stick, with the code in place of `CODE` and their own name:

```
sudo -u sealward sealward custodian open --item recovery-share \
  --holder-file /var/lib/sealward/setup/dana.sealward.json \
  --key-stdin --then-submit \
  --ceremony generate-root --nonce CODE \
  --address unix:///run/sealward/admin.sock \
  --out /run/sealward-ceremony/answer.json < dana-key.pem
```

The command opens the share. Before it sends the share, it asks:

```
Send this share to the server now? Nothing can be undone. [y/N]
```

**The key holder answers, not the officiant.** Answer `y` only if

- you compared the code yourself in step 2, and it is the one in the command,
- you know the officiant and agree that a root token is made now,
- the command says `--ceremony generate-root`.

If you are not sure, press Enter. The tool then says `Cancelled: nothing was sent.`, and you can run the command again later. Do not take too long: the 60 seconds between two shares go on while the question waits.

After each share the tool says how many have been received:

```
Share accepted: 1 of 2 received.
```

All holders use the same file name after `--out`. The tool keeps the file only when the last share is in.

If the recovery shares [were replaced](replace-key-holder.md) since the first setup, the share in the file `NAME.sealward.json` no longer counts. Then use the file of that change: write `--answer-file FILE --index NUMBER` in place of `--holder-file` and its path.

<a id="4-make-the-token-from-the-two-files"></a>

### Make a new root token: 4. Make the token from the two files

```
sudo -u sealward sealward root-token open \
  --otp-file /run/sealward-ceremony/otp.json \
  --answer-file /run/sealward-ceremony/answer.json \
  --out /run/sealward-ceremony/root.token
```

This sends nothing. The token is in the new file `root.token` and is not shown. Its hour began with the last share.

**The files `otp.json` and `answer.json` together are the token.** When the tool has said that the new root token is in `root.token`, delete them:

```
sudo rm /run/sealward-ceremony/otp.json /run/sealward-ceremony/answer.json
```

<a id="use-the-token"></a>

## Make a new root token: Use the token

If you make the token to [replace holders of recovery shares](replace-key-holder.md), leave the file where it is and go on there.

Otherwise move it to a folder that is only in memory and only yours. The variable `XDG_RUNTIME_DIR` names this folder. In the folder with your `ca.pem`:

```
echo "$XDG_RUNTIME_DIR"
cp ca.pem "$XDG_RUNTIME_DIR/"
sudo install -m 0600 -o "$USER" /run/sealward-ceremony/root.token \
  "${XDG_RUNTIME_DIR:?}/root-token" &&
sudo rm -r /run/sealward-ceremony
cd "$XDG_RUNTIME_DIR"
```

The first command must show a folder, for example `/run/user/1000`. If it shows an empty line, sign in directly instead of with `su`, and do these commands again. Do the rest in the same terminal.

- The program `sealward` reads the token with `--token-file root-token`. With it you can [make an account for an administrator](first-setup.md#11-make-an-account-for-each-security-administrator) (`sealward admin create`) and [read the administrator report](administrator-report.md#get-the-report) (`sealward admin report`).

- The examples in this documentation that use `curl` read it from the file `token-header.txt`. Make that file so:

  ```
  install -m 0600 /dev/null token-header.txt
  sed 's/^/X-Vault-Token: /' root-token > token-header.txt
  ```

<a id="when-the-task-is-done"></a>

## Make a new root token: When the task is done

End the token at once. Do not wait for the hour to pass:

```
sealward root-token revoke --token-file root-token \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

Use the address that your applications use. If it cannot be reached, for example because its port is closed, end the token on the computer of the active node, over the socket file of the `admin` listener:

```
sudo -u sealward sealward root-token revoke --token-stdin \
  --address unix:///run/sealward/admin.sock < root-token
```

An `admin` listener with a network address does not end tokens.

> Warning: **This also ends every token that you made from it,** unless you made it with `no_parent`. See [make a token for a task](../user/tokens.md#make-a-token-for-a-task).

When the tool says `The token was ended: it works no more. Now delete the file.`, delete the files:

```
rm -f root-token token-header.txt
```

If it says anything else, treat the token as valid. Keep the file, correct the cause, and run the command again. One hour after it was made, the token ends by itself. Delete the files then at the latest.

<a id="if-the-answer-is-lost"></a>

## Make a new root token: If the answer is lost

The connection can break while a share is being sent. **Do not send that share again before you know what the server has.**

**In one sitting,** the tool looks by itself. If the ceremony still runs, it asks for the next share. If it is over, the tool says:

```
A root token may have been made that nobody can read. It ends by itself after one hour.
```

Nobody has this token, so there is nothing to end. Then [begin again](#begin-again).

**As a team,** the tool says that the result is not known. The officiant looks at `custodian status`, as in step 2:

- **`generate-root` still runs with your code:** go on from the number of shares that it shows. If it shows 0, all holders give theirs again.
- **It no longer runs, and there is no complete `answer.json`:** a token may have been made that nobody can read. It ends by itself after one hour. Then [begin again](#begin-again).

**The tool says that the token could not be written completely.** The file it names may hold the token, or a part of it. Move it as in [use the token](#use-the-token), try to [end the token](#when-the-task-is-done), then delete the file. After that [begin again](#begin-again).

<a id="begin-again"></a>

### Make a new root token: Begin again

The files of the earlier try are still in the folder, and the tool never writes over a file.

> Warning: **Do not delete a root token that still works.** If the folder holds `root.token`, or both `otp.json` and a complete `answer.json`, first get the token as in [step 4](#4-make-the-token-from-the-two-files) if you need to, and [end it](#when-the-task-is-done).

1. Look what is in the folder. **If it holds `new-shares.json`, do not delete the folder:** the file is from a [change of recovery shares](replace-key-holder.md#8-check). Then delete only the files of the earlier try: `root.token`, `otp.json` and `answer.json`.

   ```
   sudo ls /run/sealward-ceremony
   ```

2. Otherwise delete the folder and make it again:

   ```
   sudo rm -r /run/sealward-ceremony
   sudo install -d -m 0700 -o sealward -g sealward /run/sealward-ceremony
   ```

3. Run `sealward root-token create` again: [in one sitting](#make-the-token) or [as a team](#1-begin). All holders give their shares again. The shares stay valid.

<a id="stop-a-ceremony"></a>

## Make a new root token: Stop a ceremony

To stop a ceremony that has begun, with its code in place of `CODE`:

```
sudo -u sealward sealward root-token delete --nonce CODE \
  --address unix:///run/sealward/admin.sock
```

The tool stops only the ceremony with this code. The shares that were entered are forgotten, and they stay valid for the next time.

> Warning: **Stopping comes too late if the last share was given just before.** Then a root token was made all the same, and the tool cannot tell you. So look at `custodian status`, and ask the holders whether somebody gave the last share.

- **A token was made, or may have been made:** do not delete the folder yet. As a team, make the token from the two files, as in [step 4](#4-make-the-token-from-the-two-files). Then move it as in [use the token](#use-the-token), and [end it](#when-the-task-is-done). If the files are not complete, nobody can read the token, and it ends by itself after one hour.
- **The last share was not given:** delete the folder, and make it again before you begin again.

```
sudo rm -r /run/sealward-ceremony
```

If you did not begin the ceremony that runs, find out who did. The messages of the node hold a line for each begin and each end: `sealward: notice: generate-root attempt started`. If you do nothing, it ends by itself after 15 minutes.

<a id="if-it-does-not-work"></a>

## Make a new root token: If it does not work

| The tool says | What to do |
| --- | --- |
| `The server does not let this command begin a root-token ceremony.` | The line `enable_unauthenticated_access` is missing in the configuration file, or the node was not restarted after the change. A restart locks the node, so first read [if the line is missing](#if-the-line-is-missing). |
| `This listener does not begin a root-token ceremony.` | Use the address `unix:///run/sealward/admin.sock`. |
| `A root-token ceremony is already running.` | Look at `custodian status`, and ask who began it. If it is yours, [stop it](#stop-a-ceremony) and begin again. |
| `A renewal of the recovery shares is running, so no root-token ceremony was begun.` | The recovery shares are being replaced. Look at `custodian status`, and begin again when that change is finished or stopped. |
| `The shares are typed at a hidden prompt, and there is no terminal for one.` | Run the command directly in a terminal, or use the way with files. |
| `This needs an answer of a person, and the tool cannot ask here.` | Nothing was sent. The tool found no terminal on which it can ask its question. Sign in to the node first, and then run the command directly in that terminal, without sending its messages into a file. The tool also names an option that leaves out the question. It is meant for scripts: do not use it here, because the question is your last chance to stop. |
| `No ceremony is waiting for this share` | This share was not accepted. The 15 minutes are over, the ceremony was stopped, or its last step is running or already done. Keep every share. Look at `custodian status` first, and ask the officiant whether the ceremony was finished. Begin again only if it was not. |
| `The code you typed is not the code of the ceremony that runs now.` | Compare the codes again before anybody gives a share. |
| `The server did not take the share.` | It is not a recovery share of this server, or it was mistyped or given twice. Sealward often notices a wrong share only with the last one, and then forgets all of them. Look at how many the server has: at 0, every holder begins again. |
| `Too many requests in a short time` | The share was not taken. Wait one minute. The earlier shares may be forgotten by then. |
| `The one-time password and the hidden root token do not give a token` | The two files are not from the same ceremony. Look for the right ones. If they are gone, begin again. |
| `This file holds no hidden root token.` | It is not the file of the holder who gave the last share. |
| `The output file already exists.` | A file from an earlier ceremony is there. If you no longer need it, delete the folder and make it again. |
| `This server does not know this token.`, when you end the token | It has already ended, or this is another server. Check the address. If you are not sure, treat the token as valid until the hour is over. |
| `request forwarding is not available` | This is a standby node. Go to the active one. |
| `Vault is sealed` | The node is locked, or still starting. Its key holders must [unseal](unseal-seal.md) it first. |
| `Vault is not ready` | The node has just been unsealed. Wait some seconds, look at its [health](health.md), and try again. |
| `The node cannot answer yet: it is locked, still starting or on standby.` | The tool says this for all three. Look at the [health](health.md) of the node: you need the active one, with the code 200. |

Add `--verbose` to a command to see the text of the server after `Details:`.

If too few recovery shares can be found, no new root token can be made. Nodes go on working, and other tokens stay valid. But policies and audit devices cannot be changed any more.
