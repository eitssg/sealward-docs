---
title: "Unseal, seal and look at the state"
guide: "Installation guide"
page: "install/unseal-seal.html"
version: "development, not released"
status: "draft"
---

<a id="unseal-seal-and-look-at-the-state"></a>

# Unseal, seal and look at the state

> Warning: **Draft.** The commands on this page are built, but nobody has followed the page from beginning to end yet. There is no release so far, so use test data only.

A [node](../glossary.md#node) is locked after every start. To [unseal](../glossary.md#unseal) it, several [key holders](../glossary.md#key-holder) each give one [share](../glossary.md#share). To [seal](../glossary.md#seal) it means to lock it again. Each node is unsealed and sealed on its own.

Two kinds of people do this:

- **Key holders** unseal the node, normally from their own computers. Each has a login of their own on the node, best one that can only give a share, and never with `sudo` rights.
- **The administrator** seals the node, on the node itself. This one person has full `sudo` rights. The commands for it begin with `sudo -u sealward`, because they use the socket file of the `admin` listener, which answers only the [service account](requirements.md#linux-and-a-user-account). The administrator can also be one of the key holders.

> Warning: **Do not give key holders `sudo` rights.** They do not need them, and whoever may use `sudo` freely controls the whole computer.

<a id="look-at-the-state"></a>

## Unseal, seal and look at the state: Look at the state

Ask from any computer that reaches the node, at the address that applications use:

```
sealward status --address https://sealward.example.com:8200 --ca-file ca.pem
```

`ca.pem` is the certificate of the [authority for users](certificates.md#which-file-goes-where). If you have several nodes, use the name of the one that you mean, not an address that they share.

This needs no token and changes nothing. The first line says how things are:

| The tool says | Meaning | Exit code |
| --- | --- | --- |
| `The server is ready. This node is the active one.` | All is well. | 0 |
| `The server is unlocked. This node is on standby: it takes over when no node is active.` | All is well, if another node is active. Right after an unseal, wait some seconds and look again. A [new node, or one that lost its state folder](new-node.md), says this also while it still waits and serves nothing: its [health](health.md) is 429 only when it is ready. | 0 |
| `The server is locked: applications get no secrets from it.` | It must be unsealed. The next line says how many shares have been given. | 5 |
| `The server is not set up yet.` and `If it was set up before, do not set it up again: look at the log of the node.` | A new server: do the [first setup](first-setup.md). **If it was set up before, never do that.** The storage may be empty, or its address wrong: look at the [messages of the node](service.md#check). | 5 |

On the node itself you can also use `--address https://127.0.0.1:8210`.

<a id="unseal-a-node"></a>

## Unseal, seal and look at the state: Unseal a node

<a id="what-you-need"></a>

### Unseal, seal and look at the state: What you need

- As many key holders as the [threshold](../glossary.md#threshold) says, for example two of three. They must be there at the same time: **between two shares there may be at most 60 seconds.** After a longer pause Sealward forgets the shares that were given.
- For each of them, [a login on the node](#make-a-login-for-each-key-holder) that was made and tried before.
- For each of them, a computer of their own with Linux ([other systems](requirements.md#linux-and-a-user-account) are not ready yet) and the programs `sealward` and `ssh`, their private key, their file `NAME.sealward.json` from the [first setup](first-setup.md), and the [`ca.pem` for users](certificates.md#which-file-goes-where).
- On the node, a running `ssh` server that lets these logins in.
- In the configuration file, the second `api` listener on `127.0.0.1:8210` from the [small file to start from](configuration-file.md#a-small-file-to-start-from).

<a id="before-you-give-your-share"></a>

### Unseal, seal and look at the state: Before you give your share

These rules are for every key holder:

- **First call the person who asks you, at a number that you already know.** Never unseal because of a message.
- **Never hand over your private key, your share or your login,** also not to the administrator. The one exception is when you leave: then you seal your key into an envelope [for the safe](replace-key-holder.md#the-old-keys-in-the-safe) yourself, in person and in front of two people whom you know. Never do it because of a call or a message, and never send the key.
- **Do not unseal a node that you suspect.** Whoever controls the computer at that moment can take the shares that are given, and with enough of them all data. If somebody may have broken in, the computer must be set up again from nothing first.

Unseal shares cannot be replaced in this version.

<a id="make-a-login-for-each-key-holder"></a>

### Unseal, seal and look at the state: Make a login for each key holder

This login can do one thing only: give a share to this node. It has no password and gives no command line. **For a person outside your team it is a must. We recommend it for every key holder.** Make it when you set the node up and leave it there. In an emergency there is no time to make it and to check it calmly.

1. Each key holder makes a key for `ssh` on their own computer, with a passphrase. It is another key than the private key from the first setup. Here for Ben:

   ```
   ssh-keygen -t ed25519 -C ben -f ~/.ssh/sealward-node
   ```

   Ben sends only the file `sealward-node.pub` to the administrator. Both compare the fingerprint that the command showed, by telephone.

2. The administrator makes the login on the node, in the folder with `ca.pem`:

   ```
   sudo useradd --create-home ben
   sudo install -m 0644 -o ben -g ben ca.pem ~ben/ca.pem
   sudo install -d -m 0700 -o ben -g ben ~ben/.ssh
   sudo install -m 0600 -o ben -g ben /dev/null ~ben/.ssh/authorized_keys
   sudoedit ~ben/.ssh/authorized_keys
   ```

   The commands fit a Linux on which each new user gets a group with the same name. Do not give the login a password.

3. The last command opens a file. Write **one single line** into it: first the text below, then a space, then the whole content of `sealward-node.pub`, which begins with `ssh-ed25519`:

   ```
   restrict,command="/usr/local/bin/sealward unseal --share-stdin --address https://127.0.0.1:8210 --ca-file ca.pem"
   ```

   Whatever Ben asks for with this key, the node runs only this command.

<a id="try-the-connection-once"></a>

### Unseal, seal and look at the state: Try the connection once

Do this in a quiet hour, without a share. Each key holder runs this on their own computer, with their own login and the name of the node:

```
ssh -T -a -x -i ~/.ssh/sealward-node -l ben sealward.example.com < /dev/null
```

The first time, `ssh` shows the fingerprint of the computer and asks whether to go on. **Compare it by telephone with the administrator before you type `yes`.** Otherwise your share could go to a computer that only pretends to be the node. The administrator sees the fingerprint on the node, here for the usual kind of key:

```
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

One of these two answers shows that the way works. Nothing was given:

- `The server is already unlocked. No share is needed.`
- `The value is empty.`, if the node is locked.

<a id="steps"></a>

### Unseal, seal and look at the state: Steps

In this way **your private key never leaves your own computer.** You open your share there, and only the share travels through the encrypted `ssh` connection to the node.

1. All key holders call each other, so that they can give their shares shortly one after the other. Type the command, but do not start it yet.

2. The first key holder runs this on their own computer, in the folder with their two files, with their own name and the name of the node:

   ```
   sealward custodian open --item unseal-share \
     --holder-file ben.sealward.json --key-file ben-key.pem \
     --to-pipe |
   ssh -T -a -x -o StrictHostKeyChecking=yes \
     -i ~/.ssh/sealward-node -l ben sealward.example.com \
     sealward unseal --share-stdin \
     --address https://127.0.0.1:8210 --ca-file ca.pem
   ```

   Do not leave out the options of `ssh`. `-T` keeps the share off your screen, `-a` and `-x` give the node no access to your own computer, and `StrictHostKeyChecking=yes` stops at once if the node is unknown or its key has changed.

   Type `https://127.0.0.1:8210` exactly so. It means the node itself, because the last part of the command runs there. If `ssh` asks for a passphrase, it is the one of your `ssh` key.

3. The tool answers, for example:

   ```
   Share taken: 1 of the 2 needed.
   ```

4. The next key holder does the same on their own computer, within 60 seconds. When enough shares are in, the tool says:

   ```
   Success! The server is unlocked.
   ```

5. [Look at the state](#look-at-the-state) again.

**If the connection breaks before you see an answer,** your share may have been taken all the same. First [look at the state](#look-at-the-state): it shows how many shares are in. Only then decide whether to give it again. A share that is given twice is refused and does no harm.

If you have several nodes, do the same for each of them. **If all of them were stopped, begin with one that ran before,** not with a new one: a [new node](new-node.md) serves nothing until another node is active.

The share is readable for a moment in the memory of your computer and of the node. So use only a computer that you trust. Do not write the share into a file, and never send it by e-mail or in a chat.

<a id="if-you-cannot-use-your-own-computer"></a>

### Unseal, seal and look at the state: If you cannot use your own computer

This is the second choice. You bring your private key to the node and open your share there. It needs a login with a command line, here Chi’s; the login that can only give a share is not enough.

> Warning: **Your private key then passes through the memory of the node.** Whoever controls the node at that moment can take the key, and with it everything in your file, not only this one share.

1. Bring an encrypted stick of your own with your private key, your file `NAME.sealward.json` and `ca.pem`.

2. Sign in on the node with your own login, open a terminal in the folder of the stick, and run this with your own name:

   ```
   sealward unseal --address https://127.0.0.1:8210 --ca-file ca.pem \
     --holder-file chi.sealward.json --key-stdin < chi-key.pem
   ```

3. Take the stick away and sign out. No private key stays on the node.

If the node turns out to have been under foreign control, treat a private key that was used there as stolen, and read the next part.

<a id="if-a-private-key-is-lost"></a>

### Unseal, seal and look at the state: If a private key is lost

The cluster goes on running, but it bears fewer further losses. **This version cannot replace the unseal key of a person, and there is no built-in way to move the data to another cluster.** What you can do is keep the other keys safe.

| Key holders | Needed to unseal | After one lost key, the data is lost with |
| --- | --- | --- |
| 3 | 2 | 1 more |
| 4 | 3 | 1 more |
| 5 | 3 | 2 more |

1. Look for the second copy of the lost key.
2. If there is none, **every other key holder makes a second copy of their own private key today,** and keeps it in another safe place.
3. Do not put any more data into this cluster that you cannot make again. Make sure that you could replace what is already in it.

A backup of the storage does not help here. A cluster that is [restored from it](restore-storage.md) opens with the unseal shares from the time of the backup.

If you do not know where the lost key is, somebody may have it. Then the next part is for you too.

<a id="if-a-private-key-is-stolen"></a>

### Unseal, seal and look at the state: If a private key is stolen

Act in the same way if a key only *may* be stolen. A stolen private key opens everything in the file of that person, **also the unseal share. That old share stays valid for as long as the cluster exists.** It cannot be replaced or blocked in this version, and new recovery shares do not change that.

**If the person also holds a recovery share, replace the recovery shares now.** The stolen key opens that one too, and it is the one that can be replaced. The person needs a new key for it. See [replace holders of recovery shares](replace-key-holder.md#replace-holders-of-recovery-shares).

- **Fewer stolen keys than the threshold:** they do not open anything by themselves. But every further stolen key counts. Find out how the key was stolen, and protect the others better. If the person has no other copy, the key is lost for you too: do the steps [above](#if-a-private-key-is-lost).
- **As many as the threshold, or more:** treat all secrets as known to the thief. Set up a new cluster with new keys, and put **new** secrets into it. Change every old secret in the place where it is used, for example the password in the database itself. Do not take the old values with you. Restoring a backup does not help either: it opens with the stolen shares.

If you do not know how many were stolen, assume the second case.

<a id="put-a-new-person-in-the-place-of-a-lost-one"></a>

### Unseal, seal and look at the state: Put a new person in the place of a lost one

Today this works **for the recovery shares only**. The steps, and what to do when somebody leaves, are on the page [when a key holder leaves, or a key is lost](replace-key-holder.md).

|  | After the change |
| --- | --- |
| Make a new root token | The new person can help. The old recovery share no longer counts. |
| Unseal a node | The new person cannot help. |
| A lost or stolen unseal share | Nothing changes. A stolen one stays valid. |
| How many more unseal keys may be lost | As few as before the change. |

So the change does not replace the other steps: **make second copies of the remaining keys now,** and if enough keys to unseal may be stolen, [treat all secrets as known](#if-a-private-key-is-stolen).

<a id="begin-again"></a>

### Unseal, seal and look at the state: Begin again

If somebody was too late or made a mistake, wait a little more than 60 seconds. Sealward then forgets the earlier shares when the next one is given. Somebody with a command line on the node can also drop them at once. This gives no share:

```
sealward unseal --reset --address https://127.0.0.1:8210 --ca-file ca.pem
```

<a id="if-it-does-not-work"></a>

### Unseal, seal and look at the state: If it does not work

| The tool says | What to do |
| --- | --- |
| `more than 60 seconds passed since the last share` | Your share was taken and counts as the first one. The others give theirs again. |
| `This share was not accepted: it was already given, it is damaged, or it belongs to another server.` | If you gave it before, let the next person go on. If not, check that you use the file of this cluster. |
| `One of the shares was wrong, so the server dropped them all.` | Everybody begins again, one after the other. If it happens again, let each person check their file with `custodian open --check`, as in the [first setup](first-setup.md#6-everybody-checks). |
| `This share was made for a different key than the one you gave.` | The private key does not belong to this file. |
| `Your share is not the cause: the server has a problem of its own and stayed locked.` | Do not give shares again now. Let the administrator read the messages of the node. Often [a safety setting was changed](stop-restart.md#if-the-unseal-is-refused). |
| `The server takes no share from here now.` | The tool advises the socket file, but key holders cannot use it. There are three usual causes. Somebody began to give shares over the socket file: wait 60 seconds and begin again. Or your address is not in [`unseal_allowed_sources`](configuration-file.md#from-where-shares-are-accepted): use `https://127.0.0.1:8210` as shown. Or this setting is missing on the listener, and there were several wrong shares: then Sealward takes no more from the same address for up to an hour, and all key holders have the same address there. Find out which share was wrong before you go on. If nobody of you gave a wrong one, see [below](#if-the-unseal-fails-again-and-again). |
| `A share is given only on the server itself, never over the network.` | Write the address as `https://127.0.0.1:8210`, not with a name, and let `sealward unseal` run on the node, as shown. |
| `The value is empty.` | Your share was not opened. The message of the first half of the command, above this one, says why. |
| `ssh` says that the key of the computer is unknown or has changed | Stop. Nothing was given. Call the administrator and compare the fingerprint, as in [try the connection once](#try-the-connection-once). |
| `ssh` says `Permission denied` | Check the name of the login and the file after `-i`. The administrator checks the one line in `authorized_keys`. |
| `Could not connect to the server.` | Check that the node runs and that the second `api` listener is in its configuration file. |
| `The certificate of the server is not trusted.` | Check that `ca.pem` is the one for users, and that the certificate of the node holds [the address 127.0.0.1](certificates.md#6-make-the-authority-and-the-certificate-for-users). |
| `The file can be read or changed by other users.` | Close the file, for example with `chmod 600 chi-key.pem`. A shared folder and many sticks cannot store this. Then copy the file into a folder of your own on your own computer, and close the copy. For a private key on a stick you can also write `--key-stdin < chi-key.pem` in place of `--key-file chi-key.pem`. |
| `The file belongs to another user.` | Use your own login and your own files. |
| `This server unlocks with its key file, not with shares.` | Check the [key file](../glossary.md#key-file) on the node, then start the node again. |
| `The request was sent but its result is not known.` | Do not give the share again yet. First look at the state: it shows how many shares are in. |
| `Give your private key too` | `--key-file` with your private key is missing. |

If too few key holders can be found, the node stays locked. There is no way around it. Only if the cluster was just set up and nobody has used it yet, you can [take the setup back](first-setup.md#take-back-a-setup-that-nobody-has-used) and do it again.

<a id="if-the-unseal-fails-again-and-again"></a>

### Unseal, seal and look at the state: If the unseal fails again and again

Every share is right, and still the server drops them all, or it refuses requests because there are too many (code 429). Then a program or a person on the node may be sending wrong shares or very many requests. They learn no secret in this way, but they can hold up the unseal for as long as they go on.

1. **All key holders stop.** Nobody gives a share for now.

2. The administrator looks at who is signed in, and which programs talk to the port:

   ```
   who
   sudo ss -tnp 'dport = :8210'
   ps aux
   ```

   The second command shows only connections that are open at that moment, so repeat it a few times.

3. Do you know what it is and why it runs, for example a script of your own with a mistake? Stop it, wait a little more than a minute, and begin again.

4. **Do you not know it, or do you suspect that somebody has broken in? Then nobody unseals this node.** Set the computer up again from nothing first.

> Warning: **The socket file is not a good way around this.** An unseal over the socket file cannot be disturbed from the port. But then *all* shares must go that way, and only the administrator with full `sudo` rights can use it. So every share passes through the hands of this one person, who could keep them and would then have enough to open all data. Do it only if all key holders accept that, and never on a node that you suspect.

<a id="seal-a-node"></a>

## Unseal, seal and look at the state: Seal a node

Seal a node when you must shut it at once, for example because you believe that somebody has broken in.

> Warning: **Applications get no secrets from a sealed node** until enough key holders have unsealed it. Sealing locks only this one node; the others go on answering. If you must close everything, see [stop all nodes in an emergency](stop-restart.md#stop-all-nodes-in-an-emergency).

The administrator does this. It needs a token that may seal, such as a [root token](../glossary.md#root-token).

```
sudo -u sealward sealward seal --address unix:///run/sealward/admin.sock
```

The tool asks `Applications on this node stop getting secrets. Lock it? [y/N]`. After `y` it asks for the token. What you type is not shown. Never write the token into the command itself.

The answer is `Success! the server is sealed.`

**If you have no such token, stop the node instead:** `sudo systemctl stop sealward`. That locks it too, because the keys are only in its memory. This is also right if sealing fails and you are in a hurry.

| The tool says | What to do |
| --- | --- |
| `The server is already locked. Nothing was sent.` | Nothing. |
| `The token is wrong or has ended, or it may not lock the server.` | Use another token, or stop the node. A root token ends after one hour. |
| `The server did not judge the token: it is not ready, and it may be locked already.` | Look at the state. |
| `The request was sent but its result is not known.` | Look at the state before you try again. |
| `This socket answers only the user the server runs as` | Begin the command with `sudo -u sealward`. |
