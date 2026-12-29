---
title: "When a key holder leaves, or a key is lost"
guide: "Installation guide"
page: "install/replace-key-holder.html"
version: "development, not released"
status: "draft"
---

<a id="when-a-key-holder-leaves-or-a-key-is-lost"></a>

# When a key holder leaves, or a key is lost

> Warning: **Draft.** Nobody has followed the steps on this page from beginning to end yet. Try them with test data first.

People come and go, change their work, or lose a key. So replacing a [key holder](../glossary.md#key-holder) is a normal task, not only a repair. The new holder can be another person, or the same person with a new key.

> Warning: **Replace people before they leave.** The present holders must agree to every change, and the person who leaves is one of them. When fewer are left than are [needed together](../glossary.md#threshold), nobody can be replaced any more, and there is no way around it.

<a id="what-works-today"></a>

## When a key holder leaves, or a key is lost: What works today

| Kind of share | Replace a holder | Who must agree |
| --- | --- | --- |
| Recovery share | **Works.** See the [steps](#replace-holders-of-recovery-shares). | Enough present holders of recovery shares |
| Unseal share | **Not possible yet** |  |
| Escrow share | **Not possible yet** |  |

So today a new person can help to make a [new root token](new-root-token.md), but cannot help to unseal a node. And the unseal share and the escrow share of the person who left stay valid.

<a id="a-person-leaves"></a>

## When a key holder leaves, or a key is lost: A person leaves

1. **As long as the person is still there,** do the [steps below](#replace-holders-of-recovery-shares), so that somebody else holds the recovery share.
2. Let everybody who stays [try their own key](first-setup.md#6-everybody-checks), and make sure that each has a second copy in another safe place. If the key of the person who left is gone, the others bear fewer losses: see [if a private key is lost](unseal-seal.md#if-a-private-key-is-lost).
3. On the last day, take away everything that leads to Sealward:
   - the [login on each node](unseal-seal.md#make-a-login-for-each-key-holder) and every other login on these computers,
   - the [account with a role](administrator-report.md#when-somebody-leaves), if the person is an administrator too,
   - the [tokens](../user/tokens.md#end-a-token) that the person has or made,
   - access to the storage, to its backups and to all copies of them,
   - access to the escrow package.
4. **The person does not keep the old key.** The person seals the private key and the files into an envelope, in front of two people of your organisation, and it goes into a safe. See [the old keys in the safe](#the-old-keys-in-the-safe). If you do not trust the person, read [this part](#if-you-do-not-trust-the-person) first.
5. Write down who left, when, and whether the person may still have a copy of the private key. You need this list for the next step.
6. **Count the old keys.** See the next part.

<a id="old-keys-add-up"></a>

### When a key holder leaves, or a key is lost: Old keys add up

One old key alone opens nothing if two or three are needed. But the keys of several people who left count together. In a team of three, two old keys are enough: one from somebody who left this year, and one from somebody who leaves next year. With them and a copy of the storage, for example an old backup, somebody can read all data. This is not only the data of that day: with a newer copy of the storage as well, they can read the newer data too.

| Old unseal keys that may still be in other hands | What to do |
| --- | --- |
| Fewer than are needed together | Go on, and protect the storage and its backups well. |
| As many as are needed together, or more | Treat all secrets as known. Set up a new cluster and put **new** secrets into it. |

Count the escrow shares in the same way. Enough of them open the escrow package. In a team in which the same people hold everything, they are the same keys.

A private key counts as gone only if you know it, for example because it was destroyed in front of you, with all its copies. But an unseal key that is destroyed is also a lost key for you. So look at the [table of losses](unseal-seal.md#if-a-private-key-is-lost) before anybody destroys one.

<a id="after-a-change-first-the-backup-then-the-old-keys"></a>

### When a key holder leaves, or a key is lost: After a change: first the backup, then the old keys

A backup holds the unseal shares and the recovery shares of the day on which it was made. After a [restore](restore-storage.md), those count again, and newer ones do not. So a former holder is a holder again, and you must replace the holders once more right after such a restore. Escrow shares are different: they belong to the [escrow package](../glossary.md#escrow-package), which is a file outside the storage. A restore changes nothing about them.

> Warning: **After every change of key holders, keep this order:**
>
> 1. **Make a new backup** of the storage at once, in two copies in two places.
> 2. **[Check it](#check-the-new-backup)** by putting it back once.
> 3. **Destroy the old backups,** every copy of them, also snapshots of the disks and old storage folders.
> 4. **Only then destroy the old shares,** and a private key only if no share that still counts opens with it.

If you destroy the old shares too early, nobody can bring them back, not even the makers of Sealward:

| Destroyed too early | What it means for an old backup |
| --- | --- |
| Too many old unseal shares | You can no longer open it. It is still not harmless: protect it until it is destroyed. |
| Too many old recovery shares | It can be unsealed, but nobody can make a root token or replace a holder of a recovery share there. |

**Today only recovery shares can be replaced.** So the unseal shares and escrow shares from the first setup still count: destroy none of them, also not those of a person who left, and keep the escrow package. If the same people hold everything, one private key opens all three shares of a person. Then keep that key and the file `NAME.sealward.json`.

**Do not wait long with step 3: days, not years.** As long as an old backup and enough old unseal keys exist, they open the data together, and with a newer copy of the storage the newest data too. If somebody who left may still have a key, destroy the old backups as soon as the new one is checked.

Must you keep old backups for some years? Then keep the old shares, with their private keys, for just as long. This danger, also for your newest data, then lasts as long. Protect both well.

<a id="check-the-new-backup"></a>

### When a key holder leaves, or a key is lost: Check the new backup

Sealward cannot check a backup for you. Only a try shows that it opens. There is no tried guide for this yet; [after restoring the storage](restore-storage.md) names what matters.

> Warning: **The computer for the try then holds all your secrets.** Use only a computer that you trust as much as a node. Cut it off from the network, so that it reaches neither the real storage nor any other system. Otherwise it could end accounts in other systems that your real server still uses. And the command `mark-reset` below, run against the real storage, would end all tokens of your real server.

You need enough holders of unseal shares and of recovery shares, because no old token works on the test server.

1. Put the backup back there, into a storage of its own. The configuration file of the test server must name **this** storage, and have the line `enable_unauthenticated_access = ["generate-root"]`.
2. Start the test server, but do not unseal it yet. It is a [new node](new-node.md) and would only wait. Run `mark-reset` on it, as in [tell the nodes that this is right](restore-storage.md#4-tell-the-nodes-that-this-is-right). If it has a key file, do it as [described there](restore-storage.md#only-new-nodes-with-a-key-file).
3. Unseal it with the shares that count now, and wait until it says `sealward: restore clean-up done`.
4. [Make a root token](new-root-token.md) there, with the recovery shares that count now.
5. Look at the [`Recovery set in use`](restore-storage.md#check-which-recovery-shares-count). It must be the new set.
6. Read a secret whose value you know.
7. [Seal](unseal-seal.md#seal-a-node) the test server. Then delete everything on it, and wipe the disk.

Go on only if all of this worked. The try shows that the backup opened once, not that this copy lasts. So keep **two copies in two places** before you destroy an old backup.

<a id="the-old-keys-in-the-safe"></a>

### When a key holder leaves, or a key is lost: The old keys in the safe

- **One envelope for each person,** with the private key and the files, the name and the date. The person seals it, in front of two people. Every copy goes in, also the second copy from the other safe place.
- **Try the key before it is sealed,** as when [everybody checks](first-setup.md#6-everybody-checks). If it is on an encrypted stick, somebody must be able to open the stick later: keep its password in another place, and write on the envelope where.
- **Only two people together may open the safe,** and they write down when and why. The own key of a present holder counts too: if two keys are needed, one envelope and the own key are enough for everything.
- **Never may enough keys to open the server lie in one place.** So the envelope of the next person who leaves goes into another safe. Keep the envelopes apart from the backups and the escrow package too.
- If only one key is needed to unseal, that one envelope opens everything. Then protect it like the data itself.
- **An envelope does not prove that no copy exists.** If you are not sure, count this key as one that is still in other hands.

When no old backup needs a key any more, and no share that still counts opens with it, destroy it in front of a second person.

<a id="if-you-do-not-trust-the-person"></a>

### When a key holder leaves, or a key is lost: If you do not trust the person

This is for somebody who is dismissed, or whom you do not trust for another reason.

1. Take away everything in [the list above](#a-person-leaves) at once, best before or while the person is told. Do not wait for the last day.
2. **Do not let the person take part.** If enough other holders are there, [replace the recovery shares](#replace-holders-of-recovery-shares) without this person.
3. Ask for the key all the same, and put it into a safe. You may need it to unseal. **But count it as a key in other hands,** also when the envelope is there: the person may have a copy.
4. Look at the table in [old keys add up](#old-keys-add-up). If the number is reached, set up a new cluster with **new** secrets. If one key alone is enough to unseal, this is always so, and no envelope helps.
5. Change the secrets that the person could read, in the systems in which they are used.

<a id="if-one-person-held-everything"></a>

### When a key holder leaves, or a key is lost: If one person held everything

If only one key is needed to unseal, that one person can open every copy of the storage alone, also after leaving. In this version the key cannot be handed over to somebody else.

- **You no longer trust this person:** set up a new cluster and put new secrets into it. Nothing less helps.
- **The person is not there and nobody has the key:** nobody can unseal the node any more, and nobody can be put in this person’s place.

<a id="a-key-is-lost-or-stolen"></a>

## When a key holder leaves, or a key is lost: A key is lost or stolen

- Unseal share: do what the page about unsealing says, [if the key is lost](unseal-seal.md#if-a-private-key-is-lost) or [if it is stolen](unseal-seal.md#if-a-private-key-is-stolen).
- Recovery share: do the steps below soon, while enough holders are left. After them the old recovery share no longer counts.

If the same people hold everything, do both.

<a id="replace-holders-of-recovery-shares"></a>

## When a key holder leaves, or a key is lost: Replace holders of recovery shares

All holders of recovery shares get new shares, and the old ones end. Those who stay take part too.

<a id="who-can-be-the-new-holder"></a>

### When a key holder leaves, or a key is lost: Who can be the new holder

- **The same people hold all kinds of shares:** you can replace one person, several or all, at once or one after the other. The number of people stays the same.
- **Different people for each kind:** the new person must not hold an unseal share or an escrow share. The server refuses a key that already belongs to one of these groups.

Nobody gets two shares.

<a id="what-you-need"></a>

### When a key holder leaves, or a key is lost: What you need

- The [active node](../glossary.md#active-node), unsealed, with the [audit log switched on](audit-device.md).
- As many present holders of recovery shares as are needed together, with their files and private keys.
- **All** holders of the new group, with their private keys and with their own computers. Each of them gets a copy of the new shares and tries it before the old ones end.
- A [new root token](new-root-token.md), in the file `/run/sealward-ceremony/root.token`. Stop on that page at “Use the token”: do not move the file, and do not delete the folder. This page goes on in it.
- Paper and a pen for each present holder, to write down fingerprints.
- The programs `curl` and `jq` on the node. You need them only if the check at the end shows the old shares.
- The [`ca.pem` for users](certificates.md#which-file-goes-where), in the folder in which the officiant works.

As with the new root token, everybody comes to the officiant’s terminal, one after the other. The officiant can see and copy what is entered there, also private keys. So take part only if you trust this person with it.

Two times are fixed. The old shares must be in **15 minutes** after the beginning, and the new holders have **30 minutes** after the last old share to get their copies, try them and confirm. Between two shares there may be at most **60 seconds**.

<a id="1-the-new-holders-make-a-key"></a>

### When a key holder leaves, or a key is lost: 1. The new holders make a key

Each new holder makes a key, as in [step 1 of the first setup](first-setup.md#1-everybody-makes-a-key), in a folder of their own on a computer with an encrypted disk. The tool refuses a place where others could read the key. The example is a small team, in which [the same three people hold everything](first-setup.md#the-same-people-for-everything): Amina, Ben and Chi. Dora takes the place of Chi, and Amina and Ben stay.

> Warning: **The same person with a new key keeps the old private key too.** The old one still opens the unseal share and the escrow share of this person, and these are not replaced. Whoever destroys it loses them for good. So use a new name for the new key, for example `amina2-key.pem` and `amina2.json`, and never delete the old file.

The administrator puts the public keys of **all** holders of the new group on the node:

```
sudo install -m 0600 -o sealward -g sealward dora.json \
  /var/lib/sealward/public-keys/
```

<a id="2-the-new-holders-read-out-their-fingerprints"></a>

### When a key holder leaves, or a key is lost: 2. The new holders read out their fingerprints

Every key has a fingerprint, 96 digits and letters in blocks of four. Each new holder shows it on **their own** computer, also those who stay:

```
sealward custodian key show --key-file dora-key.pem
```

Then each new holder reads it out to the officiant **and to every present holder who will give a share.** Do this in the same room, or by telephone at a number that you already know. Everybody writes down the name and the whole fingerprint by hand.

> Warning: **Write down what you hear from the person, never what stands on the screen of the node.** Later you compare your notes with that screen. If somebody has put a wrong key on the node, only your own notes can show it. A fingerprint from an e-mail, a chat or the officiant proves nothing either.

Do it now, not later. When the change has begun, the time is short.

<a id="3-begin"></a>

### When a key holder leaves, or a key is lost: 3. Begin

First find out which recovery shares count now:

```
date -u
sudo -u sealward sealward custodian status \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock
```

Write down two things:

- **The eight digits and letters after `Recovery set in use:`,** as “the old set”. They name the recovery shares that count now. At the end you compare them again, and only they show whether the new shares count. If this line is missing, do not begin.
- **The time** from the first line. At the end you must know whether the node was restarted since then, or another node became the active one.

Then begin the change. Name **everybody** who holds a recovery share afterwards, also those who stay. **Write down the order:** the first file gets share 1, the second share 2, and so on.

```
sudo -u sealward sealward custodian renew-recovery \
  --holder /var/lib/sealward/public-keys/amina.json \
  --holder /var/lib/sealward/public-keys/ben.json \
  --holder /var/lib/sealward/public-keys/dora.json \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock
```

The tool first says that the holders of the old shares must make their notes now, before you go on. These are the notes from step 2. If a present holder does not have them yet, press Enter at the question below, and do step 2 first.

Then a line begins with `Recovery set in use now:`. It must show the old set that you have just written down. If it does not, or if the line is missing, press Enter at the question, and begin step 3 again.

After that the tool shows each name with the full fingerprint, and asks:

```
Did each person read you this fingerprint in person or by phone? [y/N]
```

The officiant compares every fingerprint with the notes from step 2, all of it. Answer `y` only if every one is right and nobody is missing or too many. If you are not sure, press Enter: the tool says `Cancelled: nothing was sent.`

After `y` the tool says `Started. Code of this ceremony:` with the code, and `Nothing has changed yet: the old recovery shares count until the last step.` Write down the code. The 15 minutes begin now.

The tool also lists the next steps in short. Use the ones on this page, because they contain the right folders. The last line there speaks of a `rekey` window. If you follow this page, you have not opened one: you use a root token.

<a id="4-look-before-anybody-gives-a-share"></a>

### When a key holder leaves, or a key is lost: 4. Look before anybody gives a share

> Warning: **Do this before anybody enters a share.** Whoever begins such a change decides who gets the new shares. If one key belongs to a stranger, your own shares would hand them over.

```
sudo -u sealward sealward custodian status \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock
```

After `Running: rekey-recovery-key` the tool shows the code of the ceremony and the fingerprint of every new key. The officiant reads out the code from step 3. Each present holder compares

- this code with the one on the screen,
- each fingerprint on the screen with their **own notes** from step 2.

If anything differs, or if there is a key that nobody knows, [stop](#stop-the-change).

<a id="5-the-present-holders-give-their-old-shares"></a>

### When a key holder leaves, or a key is lost: 5. The present holders give their old shares

Each of them runs this in the officiant’s session, in the folder of their own stick, with the code in place of `CODE`:

```
sudo -u sealward sealward custodian open --item recovery-share \
  --holder-file /var/lib/sealward/setup/amina.sealward.json \
  --key-stdin --then-submit \
  --ceremony rekey-recovery-key --nonce CODE \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock \
  --out /run/sealward-ceremony/new-shares.json < amina-key.pem
```

If the recovery shares were replaced before, the share is not in the file from the first setup, but in the file of that change. Then write `--answer-file FILE --index NUMBER` in place of `--holder-file` and its path.

**Before the tool reads your key,** it shows who gets the new shares, for example `The new recovery shares go to the holders of these 3 keys, 2 of them needed together. The server does not know their names:`, and under it every key with its number and its full fingerprint. Then it asks:

```
Compare each key with your own notes, made with the person before the start. If you are not sure, answer no. Is every key right? [y/N]
```

**The holder answers, not the officiant.** Compare the list on the screen with **your own notes from step 2,** key by key, the whole of each one. Look also at these points:

- Are there as many keys as new holders?
- Do you know whose key each one is? The server cannot tell you the names, but the list is in the order from step 3.
- Does the tool say `The new holders are not asked to prove their shares`? On this page that never happens. Then somebody else has begun this change.

Answer `y` only if everything is right. If you are not sure, the answer is no: press Enter. If one key is wrong or unknown, press Enter too, **and stop everybody:** somebody may be taking over the server. The tool then says `Cancelled: nothing was sent.`, and your key was not read. Go to [stop the change](#stop-the-change).

The 60 seconds between two shares go on while the question waits. This is why the notes are made before.

After the last share the tool says, among other things:

```
Verification code: ...
The new shares are not valid yet. Keep the old ones until the new holders have confirmed the new ones.
```

> Warning: **Until step 7 is done, only the old shares count.** Nobody deletes anything now.

In a team in which the same people hold everything, the tool also says that the unseal and escrow shares were not replaced.

<a id="6-give-everybody-their-own-copy"></a>

### When a key holder leaves, or a key is lost: 6. Give everybody their own copy

> Warning: **Do not go on to step 7 before every new holder has a copy and has tried it.** The file `new-shares.json` lies only in memory so far. If the computer stops after step 7 and nobody has a copy, the old shares have ended and the new ones are gone. Then nobody can ever make a root token or replace a holder again.

Copy the file out of the folder to the disk of the officiant. **Give it a name that no earlier change has,** with the date of today in place of `DATE`, for example `recovery-shares-2030-01-31.json`. For a second try on the same day, add `-2`. Use this name everywhere below:

```
test ! -e ~/recovery-shares-DATE.json &&
sudo install -m 0600 -o "$(id -un)" \
  /run/sealward-ceremony/new-shares.json ~/recovery-shares-DATE.json
ls -l ~/recovery-shares-DATE.json
```

The first line stops the copy if the name is already taken. Then choose another name. The last line must show the file with the time of now.

> Warning: **Never save it over the file of an earlier change; that one still counts until step 8 says otherwise.** This is for the officiant and for every holder. If the new shares are stopped or come too late, you need the earlier file again.

Now give this file to **every** new holder, under the same name, and tell each their own number from step 3. It may travel by e-mail: each share in it opens only with the private key of its holder.

**Each new holder tries their own copy, on their own computer,** here Dora with share 3:

```
sealward custodian open --check --item recovery-share \
  --answer-file recovery-shares-DATE.json --index 3 \
  --key-file dora-key.pem
```

The answer must begin with `Opens with your key: recovery-share (3 of 3)`, with their own number. A second line names the set to which the share belongs, for example:

```
Recovery set 0a1b2c3d. Not sure if a change of the recovery shares arrived? ...
```

Each new holder tells you these eight digits and letters. They must be the same for all new holders, and different from the old set in step 3. Write them down as “the new set”. If they are not so, somebody has the wrong file: [stop](#stop-the-change).

Go on only when **all** have told you that this worked. If one of them cannot open their share, or if the time is too short, [stop](#stop-the-change).

**If the 30 minutes run out before step 7 is finished, nothing is lost.** The old shares still count. Delete nothing yet. Do [step 8](#8-check), then begin again. The present holders must then give their old shares once more.

<a id="7-the-new-holders-confirm"></a>

### When a key holder leaves, or a key is lost: 7. The new holders confirm

More than half of the new holders do this in the officiant’s session, each with their own number and with the **verification code** in place of `CODE`. With the last one the old shares end:

```
sudo -u sealward sealward custodian open --item recovery-share \
  --answer-file /run/sealward-ceremony/new-shares.json --index 3 \
  --key-stdin --then-submit --verify \
  --ceremony rekey-recovery-key --nonce CODE \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock < dora-key.pem
```

Here the tool asks `Send this share to the server now? Nothing can be undone. [y/N]` This question has great weight, because the last `y` ends the old shares. Answer `y` only if

- **every** new holder has a copy and has tried it, as in step 6,
- all of them had the same set of eight digits and letters,
- the command holds the verification code, `--verify`, and your own number.

Otherwise press Enter. Nothing is sent then, and the old shares still count.

After a `y` the tool says `Share accepted. More holders must still send theirs.` After the last one it says `Done: the new shares are confirmed.` If it says anything else, or if no answer comes, delete nothing and do step 8.

<a id="8-check"></a>

### When a key holder leaves, or a key is lost: 8. Check

```
sudo -u sealward sealward custodian status \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock
```

**There must be a line that begins with `Recovery set in use:`.** If it is missing, or if a line begins with `Could not read: rekey-recovery-key`, or if you get an error, you have no answer: everybody keeps both the old and the new shares. Then compare the eight digits and letters with what you wrote down, the old set from step 3 and the new set from step 6:

| `Running: rekey-recovery-key` | `Recovery set in use:` | What it means |
| --- | --- | --- |
| is not there | the new set | The new recovery shares count, and the old ones have ended. Go on with step 9. |
| is not there | the old set | The old shares count now. **Keep the new ones too,** until you have read [the next part](#if-it-shows-the-old-set). |
| is there | the old set | The change still runs. Go on with it, or [stop it](#stop-the-change). |
| is there | the new set | The new shares count, but somebody has already begun **another** change. Delete nothing, give no share, and do not go on with step 9. Find out who began it. If nobody knows, [stop it](#stop-the-change) with the code that `custodian status` shows. |
| either | something else | See [below](#if-it-shows-another-set). Delete nothing. |

<a id="if-it-shows-the-old-set"></a>

#### When a key holder leaves, or a key is lost: If it shows the old set

The new shares never count, and may be deleted, only if **all** of these are true:

- The answer has the line `Recovery set in use:` and no line `Running: rekey-recovery-key`.
- Every command of step 7 got an answer. If one was interrupted, or the connection broke, this is not true.
- The server never said that the outcome is unknown.
- The node has not been restarted since the time from step 3, and it has been the active node without a break since then.

To check the last point, run this on the node on which you began the change:

```
date -u
date -u -d "$(systemctl show sealward --property=ActiveEnterTimestamp --value)"
sudo -u sealward curl --silent --show-error \
  --unix-socket /run/sealward/admin.sock \
  http://localhost/v1/sys/leader | jq '{is_self, active_time}'
```

- The second line shows when the service was started last. It must be earlier than the time from step 3.
- `is_self` must be `true`, and `active_time` must be earlier than the time from step 3. It shows since when this node has been the active one without a break. If another node was active in between, even for a short time, `active_time` is later.

All these times are in UTC, the time without summer time and time zones. **If the clock of this computer was changed since step 3, the comparison is worth nothing.** Then treat the last point as not true.

> Warning: **If one of these is not true, or if nobody is sure, delete nothing.** The new shares could still become the ones that count. Everybody keeps both sets, and you use the old ones for now. Do the change again, with new file names, until step 8 shows the new set of that change.

**Do not restart the node to get a clear answer.** A restart locks it, and afterwards the old set proves even less.

<a id="if-it-shows-another-set"></a>

#### When a key holder leaves, or a key is lost: If it shows another set

Then a third set of recovery shares counts, and neither yours nor the new ones. Somebody else has replaced the recovery shares in the meantime.

1. **Delete nothing,** neither the old nor the new shares, and do not begin again.
2. First make sure that you compared the right things: the right server, and digits that were written down correctly.
3. Find out who made this change and who holds the shares of that set. For each finished change, the node on which it was done prints a line that ends with `completed: recovery shares replaced`.
4. If nobody knows, treat it as a break-in. Whoever holds enough of these shares can make a root token.

> Warning: **After restoring an older backup of the storage, the recovery shares from the time of that backup count again,** and newer ones do not. So keep the files of a change, **and the private keys that open them,** for as long as you keep backups from that time. The files alone open nothing. See [after a restore](restore-storage.md#check-which-recovery-shares-count).

<a id="9-clean-up"></a>

### When a key holder leaves, or a key is lost: 9. Clean up

Do this only if step 8 has shown that the new shares count. Every new holder now makes a second copy of `recovery-shares-DATE.json`, the file of this change, in another safe place, and writes down its name and their number.

> Warning: **Everybody who stays also keeps `NAME.sealward.json` from the first setup, and its private key.** The unseal share and the escrow share in it are still valid. Only the recovery share in it has ended.

When everybody has two copies, end the root token. In the folder with `ca.pem`:

```
sudo install -m 0600 -o "$USER" /run/sealward-ceremony/root.token \
  "${XDG_RUNTIME_DIR:?}/root-token"
sealward root-token revoke --token-file "$XDG_RUNTIME_DIR/root-token" \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

If the tool does not say that the token was ended, see [when the task is done](new-root-token.md#when-the-task-is-done). Then delete the folder and the file:

```
sudo rm -r /run/sealward-ceremony
rm "$XDG_RUNTIME_DIR/root-token"
```

**Now make a new backup, and destroy no old share before the old backups are gone.** The order is in [first the backup, then the old keys](#after-a-change-first-the-backup-then-the-old-keys).

For the next [new root token](new-root-token.md), the new holders open their share with `--answer-file` and `--index`, as in step 5.

<a id="stop-the-change"></a>

### When a key holder leaves, or a key is lost: Stop the change

You can stop until the last new holder confirms in step 7. **While that last step is running, nothing stops it any more.** So keep the old **and** the new shares until the check below is clear. Put the code from step 3 in place of `CODE`:

```
sudo -u sealward sealward custodian renew-recovery \
  --cancel --nonce CODE \
  --token-file /run/sealward-ceremony/root.token \
  --address unix:///run/sealward/admin.sock
```

| The tool says | What it means |
| --- | --- |
| `Stopped. The old recovery shares count, and the new ones never will.` | The change was stopped. Do the check below before you delete anything. |
| `No renewal of the recovery shares is running. Nothing was stopped.` | It was already finished, or its time was over. The tool does not know which. Keep both sets, and do the check below. |
| `The renewal was not stopped: its last step is running now, and the new shares may count in a moment.` | **Keep the old and the new shares.** Wait a moment, and do the check below. |
| `It is not known whether the renewal was stopped or finished just before.` | **Keep the old and the new shares,** and do the check below. |
| `The ceremony that is running on the server has another code than the one you typed.` | Nothing was stopped. Look at the code with `custodian status`. If it is not your change, find out who began it. |

Now do the [check of step 8](#8-check):

- **It shows the old set, and everything in the list [if it shows the old set](#if-it-shows-the-old-set) is true:** the change was stopped, and the old shares count. In `/run/sealward-ceremony` delete `new-shares.json`, if it is there. The officiant and the new holders delete **only the file of this change,** by its full name, `recovery-shares-DATE.json`. **Keep the files of earlier changes and every `NAME.sealward.json`:** the shares that count are in them. Then you can begin again.
- **It shows the new set:** the change was finished. The new shares count. Go on with step 9.
- **Anything else, or you are not sure:** delete nothing, and keep both sets. This is also so if you did not come as far as step 6 and do not know the new set, but the set in use is not the old one.

If you must begin again without deleting, use another file name in place of `new-shares.json`.

**If you do not begin again now, end the root token.** Do not wait until its hour is over. Use the two commands for this in [step 9](#9-clean-up), and then delete only the two copies of the token:

```
sudo rm /run/sealward-ceremony/root.token
rm "$XDG_RUNTIME_DIR/root-token"
```

Do not delete the folder `/run/sealward-ceremony` as long as `new-shares.json` in it may still count. It is only in memory: if you keep both sets, first make sure that every new holder has a copy, as in [step 6](#6-give-everybody-their-own-copy).

If somebody else began the change, find out who.

<a id="if-it-does-not-work"></a>

### When a key holder leaves, or a key is lost: If it does not work

| Text | What to do |
| --- | --- |
| `permission denied`, or `not allowed with this access; a token may be needed` | The hour of the root token is probably over. Make a new root token, but do not delete the folder or any share. Remove only the ended token: `sudo rm /run/sealward-ceremony/root.token`. If you do not know whether the change was finished, one of the two sets makes the token: try the old one first. Then do [step 8](#8-check). |
| `This needs an answer of a person, and the tool cannot ask here.` | Nothing was sent. Sign in to the node first, and then run the command directly in that terminal, without sending its messages into a file. The tool also names an option that leaves out the question. It is meant for scripts: do not use it here. |
| `This access could not read who gets the new recovery shares.` | Nothing was sent, and your key was not read. No option changes this: nobody gives a share until `custodian status` shows the change and its keys. Often the hour of the root token is over: see `permission denied` above. The node may also be locked, or not the active one: look at its [health](health.md). |
| `The new shares of this ceremony will come back in clear text` | **Do not give your share.** The tool names the option `--accept-clear-shares`: never use it here. With it the new shares lie open in a file. On this page the new shares are always encrypted, so somebody else has begun this change: [stop it](#stop-the-change). |
| `one recipient key is used in more than one group` | A new holder already holds another kind of share. Or, if the same people hold everything, the number of people is not the same as before. |
| `the same recipient key is used twice for the recovery shares` | Two files hold the same key. Every person needs a key of their own. |
| `root generation already in progress` | The ceremony for the root token is not finished. Finish or [stop it](new-root-token.md#stop-a-ceremony) first. |
| `The server started a renewal, but not for the people on this list.` | **Nobody gives a share.** [Stop the change](#stop-the-change); `custodian status` shows the code. Then find out why. |
| `The server holds a new key whose fingerprint cannot be read, or its list of the new keys is not whole, so nobody can compare them.` | Do not give your share. [Stop the change](#stop-the-change). |
| `A renewal of the recovery shares is running already.` or `recovery rekey already in progress`, when you begin | A change runs already. Look at `custodian status`, and ask who began it. |
| `recovery rekey already in progress`, when you stop | The change is just being finished. Delete nothing, and do [step 8](#8-check). |
| `No ceremony is waiting for this share`, `no recovery rekey in progress` or `no recovery rekey verification in progress` | The time is over, somebody stopped the change, or its last step is running or already done. Keep the old and the new shares, ask the officiant, and do [step 8](#8-check). Begin again only if the change was not finished. |
| The tool says that `new-shares.json` exists | The file is from an earlier try. Delete it only if everything in the list [if it shows the old set](#if-it-shows-the-old-set) is true for that try. Otherwise, or if you are not sure, use another file name. |
| `a verification is pending` | The old shares are all in. Go on with step 6. |
| `invalid key` | It is not a recovery share that is valid now, or it was given twice. Look at `custodian status` for how many are in. |
| `nonce does not match` | Step 5 needs the code of the ceremony, step 7 the verification code. |
| `recovery rekey outcome unknown` | Delete nothing, and keep both sets. Do [step 8](#8-check) again a little later. If it shows the new set, the new shares count. If it shows the old set, that proves nothing now: keep both sets, use the old ones, and do the change again until it finishes. Do not restart the node for this. |

<a id="coming-replace-unseal-shares-and-escrow-shares"></a>

## When a key holder leaves, or a key is lost: Coming: replace unseal shares and escrow shares

> Warning: **Planned, not built.** Do not count on it for a decision that you must take today. Details can change.

The plan is that enough holders of **escrow** shares can together give everybody new unseal shares and new escrow shares. Then the way for a person who leaves is:

1. new unseal shares and escrow shares, then new recovery shares, all before the last day;
2. if the person may still have the old key, everybody who stays brings a **new** key;
3. take away logins, tokens, and access to the storage and the backups;
4. destroy the **old escrow package,** every copy, as soon as every new holder of an escrow share who can be reached, and at least as many as are needed together, has checked the new package and read out the same check value. Never before. Do not wait for the backups with this: no old backup needs the old package, and enough old escrow shares open it at any time, also without a restore;
5. make and check a new backup, destroy the old backups, and only then the old keys, in [this order](#after-a-change-first-the-backup-then-the-old-keys).

One person who holds everything can then hand over to somebody else in the same way.

The holders need not travel to the server for this. A draft shows how they will [hand in shares from their own computer](holder-ssh.md).

One thing stays true even then: enough old keys together can still open an **old copy** of the storage. So the part [old keys add up](#old-keys-add-up) will still matter.
