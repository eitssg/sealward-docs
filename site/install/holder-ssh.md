---
title: "Hand in shares from your own computer"
guide: "Installation guide"
page: "install/holder-ssh.html"
version: "development, not released"
status: "draft"
---

<a id="hand-in-shares-from-your-own-computer"></a>

# Hand in shares from your own computer

> Warning: **Draft, and not in any release yet.** This page belongs to the renewal of the [unseal shares](../glossary.md#share) and the [escrow shares](../glossary.md#escrow-package), which gives new shares to everybody when people or keys change. The settings for `ssh` were tried with OpenSSH 9.6p1 on Ubuntu 24.04 only. Nobody has tried yet the steps for the folder together with Sealward as a [service](service.md) of systemd. Use a test system.

When the shares are renewed, several [key holders](../glossary.md#key-holder) each hand in one share. With the steps on this page they need not travel to the server: each holder opens the share on their own computer, and only the share goes to the server, through `ssh`. **The private key never leaves the holder’s computer.**

Without these steps the renewal works too. Then everybody comes to the server.

The way described here is only for the renewal. To unseal a node from your own computer, see [unseal a node](unseal-seal.md#unseal-a-node).

<a id="who-does-what"></a>

## Hand in shares from your own computer: Who does what

- **The administrator** of the server prepares the logins and `ssh`. This is the first half of this page.
- **The [officiant](../glossary.md#officiant)** leads the renewal and tells the holders its code.
- **The [witness](../glossary.md#witness)** is really another person, not a second name of the officiant. The witness looks at the list of the new holders and at the code on their own, and does not just believe the officiant. The server cannot check this: it only compares the two names, and refuses the same one.
- **Each key holder** hands in their own share with their own login. This is the [second half](#for-key-holders-hand-in-your-share).

<a id="prepare-the-server-once"></a>

## Hand in shares from your own computer: Prepare the server once

Do this in a quiet hour, on the server on which the renewal will run. You need full `sudo` rights there.

<a id="1-make-a-login-for-each-holder"></a>

### Hand in shares from your own computer: 1. Make a login for each holder

**Each holder has a login of their own, and nobody shares one.** The server writes down which login handed in a share. It also takes only one share from each login at a time.

If the holders already have [a login for unsealing](unseal-seal.md#make-a-login-for-each-key-holder), use that one. A new holder gets one in the same way. Two things matter:

- The login needs a real shell, because `ssh` uses it to start the one allowed program. With `nologin` it does not work.
- The login must print nothing of its own when it starts, for example a greeting from a file such as `.bashrc`. The tool cannot read the answer then.

Check also that only `root` can change the program that will run:

```
ls -ld / /usr /usr/local /usr/local/bin /usr/local/bin/sealward
```

All five must belong to `root`, and nobody else may have the right to write there.

<a id="2-make-the-group"></a>

### Hand in shares from your own computer: 2. Make the group

```
sudo groupadd --system sealward-holders
```

> Warning: **Never put these logins into the group `sealward-holders`: an administrator, the officiant, the service account `sealward`, or `root`.** Whoever is in the group gets no command line over `ssh` any more, only the one program for shares. An administrator could lock themselves out of the server in this way.

**Whoever administers the server holds no share, and neither does the officiant.** Most larger organisations forbid it by policy, so that no person has both duties. If yours has such a policy, follow it.

There is one exception: a team of up to five people that chose at the first setup that [the same people hold everything](first-setup.md#the-same-people-for-everything). It is never allowed with the [profile](../glossary.md#profile) `fips`. **Sealward knows keys, not people.** So with separate groups it cannot notice that an administrator holds a share: your organisation must check this itself.

If your team needs the exception, make a second login for this person that is used only for the share, and never put their administrator login into the group. This keeps their private key off the server.

> Warning: **A second login does not separate the two roles.** Whoever controls the server can read the shares that pass through it. With a share of their own, this person needs one share less from the others. And an escrow share that somebody has caught cannot be made worthless afterwards.

<a id="3-write-the-settings-for-ssh"></a>

### Hand in shares from your own computer: 3. Write the settings for ssh

As administrator, write this to the file `/etc/ssh/sshd_config.d/sealward-holders.conf`:

```
Match Group sealward-holders
    DisableForwarding yes
    AllowTcpForwarding no
    AllowStreamLocalForwarding no
    AllowAgentForwarding no
    X11Forwarding no
    PermitTunnel no
    PermitTTY no
    PermitUserRC no
    ForceCommand /usr/local/bin/sealward escrow relay
Match all
```

The same lines are in the source of Sealward, in the file `deploy/sshd/sealward-holders.conf`.

| Line | What it does |
| --- | --- |
| `Match Group` | The lines below count only for logins in this group. |
| `DisableForwarding`, and the lines with `Forwarding` | A holder cannot reach other programs or ports through the server. |
| `PermitTunnel no` | No network tunnel through the server. |
| `PermitTTY`, `PermitUserRC` | No terminal, and no start file of the login for `ssh`. |
| `ForceCommand` | Whatever the holder asks for, the server runs only this program. It carries one share to Sealward and the answer back. |
| `Match all` | The lines after it count for everybody again. |

> Warning: **Leave out none of these lines, and do not replace them with the word `restrict`** in the file `authorized_keys` of a login. In some versions of OpenSSH, also in the one of Ubuntu 24.04, `restrict` leaves network tunnels open. And never set `AllowTcpForwarding` to `yes` or `local` for this group: every holder could then reach every port that the server reaches, also the [storage](../glossary.md#storage).

Then look at the general settings in `/etc/ssh/sshd_config` and in the other files of `/etc/ssh/sshd_config.d`:

- `/etc/ssh/sshd_config` must have a line `Include /etc/ssh/sshd_config.d/*.conf`. If it has none, write the lines above at the end of that file.

- **If there is already a line `AllowGroups`,** the logins of the holders need a group in it that they never leave. Do not add only `sealward-holders`: after the renewal the holders are taken out of this group, and then they could not sign in any more, also not to unseal a node. So make a second group, put each holder into it for good, and add both names to the end of the line:

  ```
  sudo groupadd --system sealward-logins
  sudo usermod -aG sealward-logins ben
  ```

- **If there is no line `AllowGroups`, never add one for this.** It would shut out everybody whose group is not in it, also the administrators.

- `PermitUserEnvironment` must be `no`. That is so if the line is missing.

- `AcceptEnv` must not have a wide pattern such as `*`.

<a id="4-check-the-settings-before-they-count"></a>

### Hand in shares from your own computer: 4. Check the settings before they count

> Warning: **An earlier line for the same setting wins.** So the right file does not prove that the settings count. Only the check below shows it, and only for the login that you name. Do it for **each** login of a holder.

1. Look for typing errors. This must print nothing:

   ```
   sudo sshd -t
   ```

2. Put the first holder into the group. Here it is Ben:

   ```
   sudo usermod -aG sealward-holders ben
   ```

3. Ask what will count for this login:

   ```
   sudo sshd -T -C user=ben,host=x,addr=127.0.0.1
   ```

   The list is long. All of these lines must be in it, exactly so:

   ```
   disableforwarding yes
   allowtcpforwarding no
   allowstreamlocalforwarding no
   allowagentforwarding no
   x11forwarding no
   permittunnel no
   permittty no
   permituserrc no
   forcecommand /usr/local/bin/sealward escrow relay
   ```

   If one is different, look for the same setting in an earlier file. The files are read in the order of their names. **Do not go on before all of them are right.**

4. Do points 2 and 3 for each other holder.

5. Ask the same for the login of **every** administrator, your own too, with the name in place of `ben`. The line `forcecommand /usr/local/bin/sealward escrow relay` must **not** be there. If it is, this login is in the group: take it out before you go on. If there is a line `allowgroups`, each administrator must be in one of its groups.

<a id="5-let-the-settings-count"></a>

### Hand in shares from your own computer: 5. Let the settings count

> Warning: **Keep a second session on the server open, and do not close it before you have signed in anew.** If something is wrong with the settings, you can no longer sign in, and only a session that is still open can repair it.

1. Open a second `ssh` session as administrator, and leave it alone.

2. In the first one, let `ssh` read its settings again. On Ubuntu:

   ```
   sudo systemctl reload ssh
   ```

   On some other systems the service is called `sshd`.

   Ubuntu 24.04 starts `ssh` only when somebody connects. So the command can say that the service is not active. That is no mistake: the settings then count from the next start of `ssh`, which is the next connection.

3. On your own computer, open a third session with your own login. Only when that works, close the second one.

<a id="6-each-holder-tries-the-way-once"></a>

### Hand in shares from your own computer: 6. Each holder tries the way once

Each holder does [try the connection](#try-the-connection) from their own computer.

When all have done it, take the logins out of the group again until the renewal, as in points 1, 2 and 4 of [after the renewal](#after-the-renewal). **As long as a login is in the group, it cannot unseal a node.** The settings for `ssh` can stay.

<a id="for-each-renewal"></a>

## Hand in shares from your own computer: For each renewal

<a id="1-put-the-holders-into-the-group"></a>

### Hand in shares from your own computer: 1. Put the holders into the group

This concerns everybody who hands in a share: the holders of the old escrow shares, and the new holders. With each name in place of `ben`:

```
sudo usermod -aG sealward-holders ben
getent group sealward-holders
```

The second command shows who is in the group. It must show the holders of this renewal and nobody else. Then do the check with `sshd -T -C` from [above](#4-check-the-settings-before-they-count) again for each of them: other settings of the server may have changed since.

<a id="2-make-the-folder"></a>

### Hand in shares from your own computer: 2. Make the folder

> Warning: **Not proven yet:** nobody has tried the folder together with the systemd service and its [restrictions](service.md#restrict-the-service). If it does not work, nothing is lost: the holders come to the server.

Sealward gives the holders a socket file in the folder `/run/sealward-holders`. **This folder exists only while shares are being renewed.** Make it **before** Sealward is started for the renewal:

```
sudo install -d -m 2750 -o sealward -g sealward-holders \
  /run/sealward-holders
stat -c '%a %U %G' /run/sealward-holders
```

The second command must say `2750 sealward sealward-holders`. With any other owner, group or mode Sealward does not use the folder.

- If you make the folder when Sealward already runs for the renewal, it can be too late. Then the officiant must cancel and start again.
- If the computer restarts, the folder is gone. Make it again before Sealward starts.
- If you [restricted the service](service.md#restrict-the-service), the line `ReadWritePaths` in `restrict.conf` must also hold `-/run/sealward-holders`. The `-` means that the folder may be missing.

<a id="3-see-whether-the-way-is-open"></a>

### Hand in shares from your own computer: 3. See whether the way is open

When the officiant has begun the renewal, look on the server:

```
sudo -u sealward sealward escrow status \
  --address unix:///run/sealward/admin.sock
```

| The answer holds | Meaning |
| --- | --- |
| `Holders can hand in from their own computer: sealward escrow share --ssh LOGIN@SERVER.` | The way is open. |
| `The way for the holders over ssh is being opened. Ask again in a moment.` | Wait some seconds. |
| `Holders cannot hand in over ssh:` and a reason | Something is wrong with the folder; the text says what. Let the holders come to the server. Or the officiant cancels, you repair the folder, and Sealward is started for the renewal again. |
| `The way for the holders over ssh is closed: no share is needed any more.` | All shares are in. |

<a id="after-the-renewal"></a>

### Hand in shares from your own computer: After the renewal

Do this as soon as the renewal is finished or cancelled, and **before the node is unsealed again:** the login of a holder cannot unseal while it is in the group.

1. Take each holder out of the group and end the sessions of the login:

   ```
   sudo gpasswd -d ben sealward-holders
   sudo loginctl terminate-user ben
   ```

   If the second command says that this user is not signed in, that is fine. But it ends only sessions that the system has registered. So look whether a program of this login still runs:

   ```
   pgrep -u ben
   ```

   This must show nothing. If numbers are left, end these programs, and look again:

   ```
   sudo pkill -KILL -u ben
   ```

2. Check that the group is empty. After the last `:` there must be no name:

   ```
   getent group sealward-holders
   ```

3. Remove the folder:

   ```
   sudo rm -r /run/sealward-holders
   ```

4. Let each holder [try the connection for unsealing](unseal-seal.md#try-the-connection-once) once. This shows that they can still sign in without the group, and can unseal the node.

If somebody is no longer a key holder, remove the login too: `sudo userdel --remove NAME`. This deletes the home folder of that login.

<a id="for-key-holders-hand-in-your-share"></a>

## Hand in shares from your own computer: For key holders: hand in your share

<a id="before-you-begin"></a>

### Hand in shares from your own computer: Before you begin

> Warning: **Use only a computer that you trust.** An escrow share that somebody else has caught cannot be made worthless. Enough of them, together with the escrow package, open all data, even without the server. If your computer may be under foreign control, stop, and tell the officiant: your key then counts as stolen.

- **Never act because of a message.** First speak with the officiant by telephone, at a number that you already know. The officiant confirms the renewal and reads you its code.
- **Use only your own login,** and never hand in a share for somebody else.
- **Never send a share or a private key** by e-mail or in a chat, and give your private key to nobody.

<a id="what-you-need"></a>

### Hand in shares from your own computer: What you need

- A computer of your own with **Linux**, with the programs `sealward` and `ssh`. On **Windows**, use Linux inside WSL 2, and run all commands there. Keep your files in your home folder inside that Linux and not on a Windows drive: there they cannot be closed to others, and the tool refuses them. Nobody has tried this page in WSL 2 yet.
- Your private key, for example `ben-key.pem`.
- Your file `NAME.sealward.json`. For the first step it is the **old** one, for the second step the **new** one that the officiant gives you.
- Your login on the server and the `ssh` key for it, here `~/.ssh/sealward-node`.
- The name of the server on which the renewal runs. If you have several nodes, ask for the name of exactly this one.

<a id="try-the-connection"></a>

### Hand in shares from your own computer: Try the connection

Do this some days before, when the administrator asks you to. No share is sent:

```
ssh -T -a -x -i ~/.ssh/sealward-node \
  -l ben sealward.example.com < /dev/null
```

The first time, `ssh` shows the fingerprint of the server and asks whether to go on. **Compare it by telephone with the administrator before you type `yes`.** Otherwise your share could go to a computer that only pretends to be the server. The administrator sees it on the server with `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`.

Do not leave out this step. The tool `sealward` accepts only a server that your computer already knows.

Then this answer is right, because no renewal is running yet:

```
sealward relay: no renewal of the shares is running on this server, or its holders hand in at the server
```

**If you get a command line, another text or nothing at all, tell the administrator.** The login is then probably not in the group, or an earlier setting wins. The administrator checks it with [`sshd -T -C`](#4-check-the-settings-before-they-count) for your login.

<a id="1-look-at-the-list"></a>

### Hand in shares from your own computer: 1. Look at the list

When the renewal is running and the officiant has called you, ask for the state, with your own login and the name of the server:

```
sealward escrow status --ssh ben@sealward.example.com \
  --ssh-key-file ~/.ssh/sealward-node
```

This changes nothing. If your `ssh` key has a passphrase, `ssh` asks for it.

You see the code of the list, and everybody who gets new shares, each with the full fingerprint of the key. Compare now, before you hand in anything:

- **The code** with the one that the officiant read to you.
- **Each fingerprint** with the person whose key it is, in person or by telephone at a number that you know. The server does not know any names. A stranger on this list would get a share of your server.

If you have the public key files of these people, add `--holder FILE` once for each. Then the list shows the names of your files. Compare the fingerprints all the same.

> Warning: **If the code or one fingerprint is not right, or if you do not know one of the people, stop.** Hand in nothing. Call the officiant and the [witness](../glossary.md#witness).

<a id="2-hand-in-your-old-escrow-share"></a>

### Hand in shares from your own computer: 2. Hand in your old escrow share

This is for the holders of the **old** escrow shares. All of them call each other first, because **between two shares there may be at most 60 seconds.** After a longer pause the server forgets the shares, and everybody hands in again. For this whole step there are 15 minutes.

With the code that you **heard** in place of `CODE`:

```
sealward escrow share --ssh ben@sealward.example.com \
  --ssh-key-file ~/.ssh/sealward-node --code CODE \
  --holder-file ben.sealward.json --key-file ben-key.pem
```

The tool connects twice: first it reads the list, then it sends the share. **So `ssh` can ask for your passphrase two times.** To save time, load the key into an `ssh` agent before: `ssh-add ~/.ssh/sealward-node`.

The tool makes the code itself from the list and stops if yours is another one. Then it shows the list and asks:

```
Did each person on the list read you this fingerprint, and are all right?
```

Answer `y` only if you have compared them all. Only after that the tool opens your share and sends it. It then says one of these:

- `Share accepted: 1 of 2 received.` The next holder goes on.
- `Share accepted: the new shares are made.` Tell the officiant. You have done your part.

<a id="3-show-that-your-new-share-opens"></a>

### Hand in shares from your own computer: 3. Show that your new share opens

This is for the **new** holders, also for those who stay. The officiant gives each of them a new file. There are two hours from the moment at which the new shares were made until the officiant must finish.

1. Put the new file into a folder of its own, so that it does not replace the old one. Then try it. Nothing is sent:

   ```
   sealward custodian open --check \
     --holder-file ben.sealward.json --key-file ben-key.pem
   ```

   Compare the code. Tell the witness and one holder of an escrow share that your file opens, and which check value the escrow package has.

2. **Wait until everybody on the list has done the same.** If one person cannot open the file, or did not get one, nobody goes on: the officiant cancels, and nothing has changed.

3. Then as many new holders as are needed to unseal hand in their new unseal share, again with at most 60 seconds between two. It is the same command as in step 2, but now with the **new** file. The tool asks whether everybody on the list has reported. Answer `y` only if that is so.

   The share is only tested. When enough people have done it, the tool says `Your new share works, and enough people have proven theirs.` Tell the officiant, who finishes the renewal.

4. After the officiant has finished, you get one more file, now with the escrow package. Try it in the same way. The check value must be the one from before. Tell the witness.

**Keep your old file and your old private key** until the officiant tells you that the renewal is finished and that the old backups are gone. The reason is on the page [when a key holder leaves](replace-key-holder.md#after-a-change-first-the-backup-then-the-old-keys).

<a id="what-the-answers-mean"></a>

## Hand in shares from your own computer: What the answers mean

Lines that begin with `ssh:` come from `ssh` or from the server, not from the tool on your computer.

<a id="nothing-was-sent"></a>

### Hand in shares from your own computer: Nothing was sent

After these answers you can correct the cause and run the same command again.

| You see | What to do |
| --- | --- |
| `Host key verification failed.` | Your computer does not know the server, or its key has changed. **Stop,** and compare the fingerprint with the administrator, as in [try the connection](#try-the-connection). |
| `Permission denied` | Check the name of the login and the file after `--ssh-key-file`. The administrator checks the login, and `AllowGroups`. |
| `The ssh program of this computer could not be started.` | Install the OpenSSH client. |
| `sealward relay: this login is not one of the holders of this server` | The login is not in the group `sealward-holders`. Tell the administrator. |
| `sealward relay: no renewal of the shares is running on this server, or its holders hand in at the server` | The renewal has not begun, is over, or runs on another node. Or the administrator has not made the folder. Ask the officiant. |
| `sealward relay: the folder for the holders on this server is not as it must be: tell the administrator` | **Do not try again.** The folder or the socket file in it belongs to somebody else than it should. The administrator finds out why before anybody hands in a share. |
| `The server gave no readable answer. No share was sent.` | Read the lines with `ssh:` above it. Often the login prints a greeting, or it is not in the group. |
| `No renewal is running on this server.` | Ask the officiant. |
| `The list on this server does not have the code you typed.` | Call the officiant and hear the code again. **If it stays different, stop:** somebody may have changed the list. Tell the witness. |
| `This is not a file of this renewal: it has another code, or none.` | Now your **new** file is needed. |
| `Your escrow share belongs to another escrow package than the one of this renewal.` | Your file and the package of the officiant are from different times. Tell the officiant, and look for the file of the last renewal. |
| `No share is needed any more: enough new holders have proven theirs.` | You need not do anything. |
| `The status was shown a moment ago: wait a second.` | Wait a second and run the command again. This command sent no share. A share from an **earlier** command may be in all the same. |

<a id="the-share-was-refused"></a>

### Hand in shares from your own computer: The share was refused

| You see | What to do |
| --- | --- |
| `A share of this login is held already: one login hands in one share.` | A share from your login is in. If it was you, wait. **If it was not you, call the officiant now:** somebody else uses your login. |
| `Duplicate share.` | A share with this number is in already, from another login. **If you did not hand yours in yourself, call the officiant now:** somebody else has your share or a false copy of it. If you did, somebody else must hand in the next one. |
| `No escrow load in progress.` | The renewal has ended. Ask the officiant whether it begins again. |
| `The share belongs to another escrow package.` or `This is not one of the new unseal shares of this attempt.` | You used the wrong file. Take the one that the officiant asks for. If it is the right file, call the officiant. |
| `Invalid share.` | It is not a share of this server, or not a whole one. Check that you use the right file. |
| `The escrow shares do not open the package.` or `The new unseal shares do not open the new record: hand them in again.` | One of the shares is wrong, and the server cannot tell whose. All hand in again. After five such tries the renewal ends, and nothing has changed. |
| `Two combinations with a share of this login did not fit: come to the server and hand your share in there; this does not say that your share is wrong.` | Call the officiant, and go to the server with your file and your key. |
| `Five shares of this login were refused: it is blocked until this ceremony ends.` | Call the officiant. Somebody else hands in a share, or the renewal begins again. |
| `The code does not match this attempt: stop, and call the officiant.` or `Nonce does not match.` | Another renewal runs now. Hear its code from the officiant. |
| `The escrow load has expired; start again.` | The time was over. Nothing has changed. The officiant begins again. |

<a id="it-is-not-known-whether-the-share-arrived"></a>

### Hand in shares from your own computer: It is not known whether the share arrived

| You see | What to do |
| --- | --- |
| `The share may have been taken: look at the status.` | **Do not hand in again yet.** Run `sealward escrow status` in the same way as before, and ask the officiant whether your share arrived. |
| `A share of this login is being judged: wait.` | Look at the status in a moment, before you try again. |

If nothing helps, go to the server and hand in your share there. The renewal does not depend on this way.
