---
title: "Set Sealward up for the first time"
guide: "Installation guide"
page: "install/first-setup.html"
version: "development, not released"
status: "draft"
---

<a id="set-sealward-up-for-the-first-time"></a>

# Set Sealward up for the first time

> Warning: **Draft.** The commands on this page are built, but nobody has followed the page from beginning to end yet. There is no release so far, so use test data only.

The first setup makes the keys of a new [cluster](../glossary.md#cluster) and hands them to people. It is done once, on one [node](../glossary.md#node). Afterwards that node is unlocked and ready.

No single person gets the whole key. Several people each get one piece, called a [share](../glossary.md#share), and Sealward locks each piece so that only that person’s own private key can open it.

> Warning: **The answer of the first setup comes only once.** If the people lose too many of their files or private keys, nobody can open the data again: not you, and not the makers of Sealward. So take the time for every check on this page.

<a id="choose-the-people"></a>

## Set Sealward up for the first time: Choose the people

There are three kinds of shares and one token to hand out:

| Name in the tool | What it is for | Who gets it |
| --- | --- | --- |
| `unseal-share` | [Unseal](../glossary.md#unseal) a node after each start | 1 to 5 people |
| `recovery-share` | Agree to an emergency step, such as [a new root token](new-root-token.md). See [recovery share](../glossary.md#recovery-share). | 1 to 5 people |
| `escrow-share` | Open the [escrow package](../glossary.md#escrow-package) | 1 to 5 people |
| `root-token` | The first [root token](../glossary.md#root-token) | 1 person, who may also be one of the others |

In each group, more than half of the people are needed together. The number of people in the group also says how many lost keys are too many:

| People in the group | Needed together | Too many keys lost |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 2 | 1 |
| 3 | 2 | 2 |
| 4 | 3 | 2 |
| 5 | 3 | 3 |

**In the unseal group, “too many keys lost” means that all data is lost.** Look at the row with four people: it bears no more losses than three.

> Warning: **Choose at least three people for the unseal shares.** With one or two people, one lost private key is enough to lose all data, because with two people both are needed every time.

> Warning: **Know this before you choose.** This version cannot replace the unseal key of a person, and there is no built-in way to move the data to another cluster. So:
>
> - Everybody makes a second copy of their private key at the beginning, and keeps it in another safe place.
> - Do not put data into Sealward that you cannot make again.
> - Fewer lost or stolen keys than are needed together do not open anything by themselves.
> - If enough keys to unseal may be stolen, treat all secrets as known. Then you need a new cluster with **new** secrets, not the old ones.
>
> Only recovery shares can go to somebody else today. See [when a key holder leaves, or a key is lost](replace-key-holder.md).

<a id="how-many-people-do-you-have"></a>

### Set Sealward up for the first time: How many people do you have?

| Your team | What we recommend | What you must accept |
| --- | --- | --- |
| 1 person | Ask two people outside whom you trust, and share the keys 2 of 3. | You need one of them after every start of a node. The two of them together can do everything without you. If two keys are lost, the data is lost. |
| 2 people | Share the keys 2 of 3. The third key goes to somebody outside whom you trust, for example your lawyer or accountant. | This person and one of you together can do everything. If two keys are lost, the data is lost. |
| 3 people | The same three people hold all keys, 2 of 3. | Any two can do everything. If two keys are lost, the data is lost. |
| 4 people | The same four people hold all keys, 3 of 4. | Any three can do everything. If two keys are lost, the data is lost. |
| 5 people | The same five people hold all keys, 3 of 5. Do not split them into small groups. | Any three can do everything. If three keys are lost, the data is lost. |
| 10 people or more | Different people for each group, for example 2 of 3 in each, and an administrator who holds no share. | If two of three unseal keys are lost, the data is lost, as in a team of three. There are more people to find and to keep up to date. |

For all rows but the last, read [the same people for everything](#the-same-people-for-everything) before you begin. The steps on this page show the last row.

<a id="what-enough-people-of-one-group-can-do"></a>

### Set Sealward up for the first time: What enough people of one group can do

Enough people of any one group can reach all data, if they also have what stands in the second column. So choose people whom you trust with everything, in every group.

| Enough people of this group | And also | Can |
| --- | --- | --- |
| Unseal | The node, or a copy of the storage | Read all data |
| Recovery | An unsealed active node, and its administrator | Make a root token, and with it read all data. The audit log shows it. |
| Escrow | The escrow package and a copy of the storage | Read all data, with a tool of their own |

<a id="do-not-depend-on-one-person-alone"></a>

### Set Sealward up for the first time: Do not depend on one person alone

Nobody can know beforehand what a person will do. People make mistakes, come under pressure, or change their minds. So arrange the tasks in such a way that one person’s mistake or bad intent is not enough to do great harm. Where your team is too small for that, know the risk.

Also with a good arrangement, two things still rest on one person in this version:

- **Whoever controls the server computer** can read the shares that pass through it. With enough of them, this person can read all data.
- **One security administrator alone** can lock accounts or seal the server, and so stop the work of others. This person cannot read secrets that way, and cannot give anybody a role.

This helps:

- Give few people `sudo` rights on the server computer, and none of them a share.
- Key holders open their share on their own computer, and never unseal a node that they suspect: see [before you give your share](unseal-seal.md#before-you-give-your-share).
- Let somebody other than the administrator of the server look at the [administrator report](administrator-report.md) too, every month.

<a id="if-keys-are-lost"></a>

### Set Sealward up for the first time: If keys are lost

**If too many unseal keys are lost, the data is lost:** 2 of 3, 2 of 4, or 3 of 5. Unseal shares cannot be replaced in this version, and nothing else opens the data:

- Recovery shares cannot unseal a node.
- Keep the escrow package; this version cannot open it for a node with key holders yet.

Already the first lost key needs an answer: see [if a private key is lost](unseal-seal.md#if-a-private-key-is-lost). A stolen key is another danger: see [if a private key is stolen](unseal-seal.md#if-a-private-key-is-stolen).

<a id="the-names-on-this-page"></a>

### Set Sealward up for the first time: The names on this page

The steps use three groups of three, and an administrator who holds no share, so ten people:

- unseal: Ben, Chi and Jana
- recovery: Dana, Eli and Fay
- escrow: Gus, Hana and Ivo
- root token: Amina. She is also the administrator of the node, with full `sudo` rights, and does the setup.

**Whoever administers the server holds no share.** So Amina is in none of the three groups. She has the root token, and during its hour she can do everything alone. If you have enough people, give the root token to somebody else.

Amina and Ben also become the two [security administrators](../glossary.md#security-administrator). Ben holds an unseal share, and neither of them holds a recovery share.

Most larger organisations forbid by policy that an administrator holds a share. If yours does, follow the policy. Sealward knows keys, not people, so with separate groups it cannot notice this: your organisation must check it itself.

There is one exception: a team of up to five people that chooses [the same people for everything](#the-same-people-for-everything). It is never allowed with the [profile](../glossary.md#profile) `fips`. Know what you accept: whoever controls the server can read the shares that are entered there, and with a share of their own needs one less from the others.

The other people need no `sudo` rights on the node. Do not give them any.

<a id="what-you-need"></a>

## Set Sealward up for the first time: What you need

- A node that [runs](service.md) and is not set up yet: its [health](health.md) is 501.
- The `unix` listener for `admin` and the second `api` listener on `127.0.0.1:8210`, both from the [small file to start from](configuration-file.md#a-small-file-to-start-from).
- For every unseal person: a login on the node that can only give a share. See [make a login for each key holder](unseal-seal.md#make-a-login-for-each-key-holder). Make and try it before you begin; until the setup is done, the try answers `This server is not set up yet, so there is nothing to unlock.`
- For every person: the program `sealward` on a computer of their own, [for now with Linux](requirements.md#linux-and-a-user-account), and a safe place for one private key, with a second copy somewhere else.
- A way to talk to each person that is not e-mail: the same room, or a telephone call to a number that you know.
- **Two people who will be [security administrators](../glossary.md#security-administrator),** here Amina and Ben. Each chooses a password of at least 15 characters beforehand and keeps it in a password manager. Whoever does not sit at their own computer in step 11, here Ben, needs two: the first one is only for the start.
  - They may hold unseal or escrow shares too. Recovery shares are better with other people, because enough of those can make a root token and appoint administrators.
  - If your team is too small for that, choose the people so that the security administrators alone are not enough to make a root token. If even that is not possible, know that these people together can do everything.
  - This is about the role in Sealward. **Whoever administers the server computer itself should hold no share at all.**
- The network address of the computer from which each of them will sign in, for example `192.0.2.25`.
- The [`ca.pem` for users](certificates.md#which-file-goes-where) on the computers of these two people. Amina also needs the programs `curl` and `jq`, for steps 10 and 13.
- **One hour in which the unseal people, Amina and Ben all have time.** The first root token ends one hour after step 4, and steps 5 to 15 need this hour. Read them all before you begin. If the hour is not enough, see [when the hour is over](#when-the-hour-is-over).

<a id="steps"></a>

## Set Sealward up for the first time: Steps

<a id="1-everybody-makes-a-key"></a>

### Set Sealward up for the first time: 1. Everybody makes a key

Each person does this on their own computer, in a new folder in their own home folder. **The disk of this computer should be encrypted.** If you do not know whether it is, ask the person who looks after it. Write your own name in place of `amina`:

```
mkdir -m 0700 ~/sealward-keys
cd ~/sealward-keys
sealward custodian key generate --out amina-key.pem --public-out amina.json
```

This makes two files:

- **`amina-key.pem` is the private key.** Only this person may ever have it. **The file is not encrypted: whoever copies it has the key.** So keep it only in this folder on an encrypted disk, or in a password manager. It cannot be made again, so keep a second copy in another safe place, for example in a password manager. Never send it to anybody.
- **`amina.json` is the public key.** It is not secret. Its name, without the ending, becomes the name of the person in the setup. Use letters, digits, `-` and `_` only.

**The tool refuses to write the key where others could read it.** This can happen in a shared folder, or on a stick that cannot store who may read a file. It then says `The place of this file does not keep it private`, and leaves no key there. Make the key in your home folder, as shown.

If you want to keep the second copy on a stick, encrypt the stick, and make sure that the copy is good: copy it back into your home folder under another name, close it with `chmod 600`, and compare its fingerprint as shown below. The tool may refuse to read a key directly from a stick.

The tool also shows a fingerprint: 96 digits and letters in blocks of four. Each person keeps it at hand for step 4. To see it again:

```
sealward custodian key show --key-file amina-key.pem
```

Each person sends their public key file to the administrator, who does the setup.

<a id="2-put-the-public-keys-on-the-node"></a>

### Set Sealward up for the first time: 2. Put the public keys on the node

On the node, as its administrator, in the folder with the ten files:

```
sudo install -d -m 0700 -o sealward -g sealward /var/lib/sealward/public-keys
sudo install -m 0600 -o sealward -g sealward \
  amina.json ben.json chi.json dana.json eli.json fay.json \
  gus.json hana.json ivo.json jana.json /var/lib/sealward/public-keys/
```

The setup runs as the [service account](requirements.md#linux-and-a-user-account), so that account must be able to read the files.

<a id="3-try-it-without-doing-it"></a>

### Set Sealward up for the first time: 3. Try it without doing it

This command only shows who would get what. It sends nothing. Do not leave out `--dry-run` yet.

```
sudo -u sealward sealward init --dry-run \
  --address unix:///run/sealward/admin.sock \
  --out-dir /var/lib/sealward/setup \
  --holder /var/lib/sealward/public-keys/ben.json \
  --holder /var/lib/sealward/public-keys/chi.json \
  --holder /var/lib/sealward/public-keys/jana.json \
  --recovery-holder /var/lib/sealward/public-keys/dana.json \
  --recovery-holder /var/lib/sealward/public-keys/eli.json \
  --recovery-holder /var/lib/sealward/public-keys/fay.json \
  --escrow-holder /var/lib/sealward/public-keys/gus.json \
  --escrow-holder /var/lib/sealward/public-keys/hana.json \
  --escrow-holder /var/lib/sealward/public-keys/ivo.json \
  --root-token-holder /var/lib/sealward/public-keys/amina.json
```

The answer begins with `Dry run: would set up the server` and has one line for each person, for example `ben: unseal-share`. For Amina, only `root-token` may stand there. It ends with `Nothing was sent and no folder was made.`

If something is missing or does not fit, the tool says what. Correct it and try again.

<a id="4-do-the-setup"></a>

### Set Sealward up for the first time: 4. Do the setup

Run the same command again **without `--dry-run`**. The tool shows each person with what they get and with their fingerprint. Then it asks:

```
Did each holder read you this fingerprint in person or by phone? [y/N]
```

Now let every person read their fingerprint to you, and compare all of it.

> Warning: **Answer `y` only when every fingerprint is right.** If somebody exchanged a file on its way to you, that person would get a share or the root token, and only this comparison shows it.

After `y` the setup begins. **Do not close the window, and do not switch the computer off, until the tool has finished.** The program holds the only copy of the answer until it is written to the disk.

When it worked, the tool says `Success! the server is set up.`, how many people are needed, and which files it made in the new folder `/var/lib/sealward/setup`:

| File | What it is |
| --- | --- |
| `amina.sealward.json` and one more for each person | What this person got. It opens only with the private key of this person. |
| `escrow-package.b64` | The [escrow package](../glossary.md#escrow-package). |
| `answer.json` | The whole answer as it came. You delete it in step 7. |

The tool also prints a list of what to do next. The steps below follow that list.

<a id="5-give-everybody-their-file"></a>

### Set Sealward up for the first time: 5. Give everybody their file

Make copies that belong to you, so that you can send them:

```
mkdir -m 0700 ~/setup-copies
sudo install -m 0600 -o "$(id -un)" \
  /var/lib/sealward/setup/amina.sealward.json ~/setup-copies/
```

Do the second command for each person, and once for `escrow-package.b64`. Then send each person their own file. Others cannot read what is in it, but a person who loses it cannot take part any more. So everybody keeps two copies, not both in the same place as the private key.

> Warning: **Never save these files over files of the same name from another cluster,** for example a test system. The names are the same in every setup: `amina.sealward.json`, `escrow-package.b64`. Keep the files of each cluster in a folder of its own.

If `mkdir` says that the folder exists, copies of an earlier setup may be in it. Then use another folder name in all commands.

Keep the escrow package in at least two safe places that are not on this node. This version cannot open it for a node with key holders yet, so do not count on it. But it is made only now, and a later version may need it.

<a id="6-everybody-checks"></a>

### Set Sealward up for the first time: 6. Everybody checks

**Do this before anybody uses Sealward, so before step 8.** Now a mistake costs only a new beginning, because an unused setup can be [taken back](#take-back-a-setup-that-nobody-has-used). Later it can cost all data.

Each person runs this on their own computer, here Ben:

```
sealward custodian open --check \
  --holder-file ben.sealward.json --key-file ben-key.pem
```

The tool tries to open everything in the file and shows none of it. For each thing there must be a line like this:

```
Opens with your key: unseal-share (1 of 3)
```

Go on only when **all** people have told you that this worked. If it does not work for one of them, look for the right private key first; see [below](#if-it-does-not-work).

<a id="7-delete-what-is-no-longer-needed"></a>

### Set Sealward up for the first time: 7. Delete what is no longer needed

When everybody has their file, the escrow package is in its safe places, and every check went well, delete the whole answer and your copies:

```
sudo rm /var/lib/sealward/setup/answer.json
rm -r ~/setup-copies
```

The other files in the folder `setup` can stay as a reserve. They open only with the private keys, which must never stay on the node. But they show who holds what, so leave the folder closed.

<a id="8-try-to-lock-and-unlock"></a>

### Set Sealward up for the first time: 8. Try to lock and unlock

Find out now, and not in an emergency, whether your people can unlock the node. Amina signs in to the node with her own login, and brings her private key and her file on an encrypted stick. In the folder with both files:

```
sudo -v
sealward custodian open --item root-token \
  --holder-file amina.sealward.json --key-stdin \
  --to-pipe < amina-key.pem |
sudo -u sealward sealward seal --token-stdin \
  --address unix:///run/sealward/admin.sock
```

`sudo -v` asks for her password first, so that this does not happen in the middle. Then the tool asks `Applications on this node stop getting secrets. Lock it? [y/N]`. Answer `y` if this is the node that you have just set up, and if the unseal people are ready to unlock it. The token goes straight from one command into the other and is never seen.

The answer must be `Success! the server is sealed.` Amina takes her stick away again. Her private key passed through the memory of the node, so do this only on a node that you have just set up yourself.

Then two of the three unseal people unlock the node, each from their own computer, as described on the page [unseal, seal and look at the state](unseal-seal.md#unseal-a-node). In the end the tool must say `Success! The server is unlocked.`

If you have more nodes, start and unseal them now as well. **Do not run `sealward init` on them.** They belong to the same cluster and use the same shares.

> Warning: **Keep the first node running and unsealed until every new node answers 429 for its [health](health.md).** A new node does not trust the storage by itself: it serves nothing until the active node has answered it. This normally takes some seconds. If you stop the first node earlier, the new nodes only wait, and lock themselves after 10 minutes. See [when a node is new](new-node.md).

<a id="check"></a>

## Set Sealward up for the first time: Check

```
sudo -u sealward sealward status --address unix:///run/sealward/admin.sock
```

The first line must be `The server is ready. This node is the active one.`

<a id="finish-the-setup-within-the-hour"></a>

## Set Sealward up for the first time: Finish the setup within the hour

The root token of the first setup can do nearly everything, and nobody should keep it. So before it ends, give two people an account of their own, and then finish the setup. Finishing ends the root token.

> Warning: **Without a security administrator and without enough recovery shares there is no way back.** Then nobody can ever make an administrator or a root token again. So do not stop before step 15, and keep the recovery shares safe also afterwards.

<a id="9-put-the-root-token-into-a-file"></a>

### Set Sealward up for the first time: 9. Put the root token into a file

Amina does this on the Linux computer on which she works. The variable `XDG_RUNTIME_DIR` names a folder that is only in memory and only hers. In the folder with her two files and `ca.pem`:

```
echo "$XDG_RUNTIME_DIR"
cp ca.pem "$XDG_RUNTIME_DIR/"
sealward custodian open --item root-token \
  --holder-file amina.sealward.json --key-file amina-key.pem \
  --out "${XDG_RUNTIME_DIR:?}/root-token"
cd "$XDG_RUNTIME_DIR"
install -m 0600 /dev/null token-header.txt
sed 's/^/X-Vault-Token: /' root-token > token-header.txt
```

The first command must show a folder, for example `/run/user/1000`. If it shows an empty line, stop, and sign in directly instead of with `su`. The token does not appear on the screen. The program `sealward` reads it from `root-token`, and `curl` reads it from `token-header.txt`.

Amina does all further steps with the root token in this terminal.

<a id="10-switch-on-the-audit-log"></a>

### Set Sealward up for the first time: 10. Switch on the audit log

[Switch on the audit log](audit-device.md), in the same terminal. Leave out its steps 2 and 6: the token file is already there, and you still need it. Until the audit log is on, Sealward refuses nearly every request with a token, and it makes no administrator.

<a id="11-make-an-account-for-each-security-administrator"></a>

### Set Sealward up for the first time: 11. Make an account for each security administrator

A [security administrator](../glossary.md#security-administrator) can lock accounts, end tokens, seal the server and read the [administrator report](administrator-report.md), but cannot read secrets. **Make two, for two different people.** If one of them is ill, leaves, or loses the password, the other one can still act.

First the account for Amina, with the address of her computer in place of `192.0.2.25`:

```
sealward admin create --role security-admin --name amina \
  --allowed-address 192.0.2.25 --token-file root-token \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

- **`--name`** is the name with which this person signs in.
- **`--allowed-address`** says from which computers this person can sign in. It is one address, or a range: `192.0.2.0/24` is every address that begins with `192.0.2.`. Take the smallest range that fits. For more than one address, write the option again. If this person comes through a proxy or a load balancer, the node may see its address instead.

The tool shows the new account, with the first and the last address from which it can sign in. If signing in with a name and a password is not switched on yet, it says that it switches it on. Then it asks:

```
Make this account? [y/N]
```

> Warning: **Check the address before you answer `y`.** With a wrong one the person cannot sign in, and after the hour only a [new root token](new-root-token.md) can correct it.

**The first time, the tool now waits some seconds.** The server needs this time after signing in was switched on. The tool says so, and it tries by itself. After you have typed the password, it may try again to store the account, for up to 20 seconds. Do not stop the tool.

Then the new person types the password twice, while nobody else looks. It is not shown. It has at least 15 characters. Common passwords, simple rows such as `1234...`, and a name with some digits are refused. The tool then asks for another one, three times at most, also when it says `The two passwords are not the same.`

> Warning: **If you paste the password, copy only the password itself,** not a second line with it. The tool throws the rest of a pasted text away, but what arrives after the tool has ended goes to the shell, which may show it or run it as a command.

At the end the tool says `The account amina is made:` with the role and the addresses, and shows the commands for step 12. They hold the right name, your `--address`, and `--sign-in-path` if you gave one. The place of `ca.pem` in them is the place on **this** computer, so on another computer use the commands of step 12 on this page. If it says anything else, see [if an account is refused](#if-an-account-is-refused).

Now do the same for the second person, with `--name ben` and the address of **Ben’s** computer. Ben comes to Amina’s computer and types his first password himself.

**Did you make a mistake?** The command never changes an account that exists. As long as nobody uses the account, delete it with the root token, and make it again. Here for the name `ben`:

```
curl --cacert ca.pem -i -H @token-header.txt --request DELETE \
  https://sealward.example.com:8200/v1/auth/userpass/users/ben
```

The code must be 200 or 204.

<a id="12-each-of-them-changes-the-password-and-signs-in-once"></a>

### Set Sealward up for the first time: 12. Each of them changes the password and signs in once

> Warning: **Keep this order: change the password, sign in, and only then finish the setup.** A new password counts as not tried, and the setup needs one that was tried.

Each person does this **on their own computer,** in the folder with `ca.pem`. If you gave `--sign-in-path` in step 11, add it with the same name to both commands below.

1. **Change the password.** Ben typed his first one on Amina’s computer, and whoever controls that computer could know it, and could then act as two people. Here for Ben:

   ```
   sealward change-password --name ben \
     --address https://sealward.example.com:8200 --ca-file ca.pem
   ```

   Type the first password once, and the new one twice. The tool must say `The password of ben is changed.`

   Whoever typed the password on their own computer in step 11, as Amina did, may leave this out.

2. **Sign in once with the new password.** This proves that the password and the address are right. The command signs you out again by itself:

   ```
   sealward login --name ben \
     --address https://sealward.example.com:8200 --ca-file ca.pem
   ```

   The tool must say `Your name and password work. You are signed out again. To stay signed in, add --out FILE.` You do not need to stay signed in now.

> Warning: **If the first password does not work, tell Amina at once.** Somebody else may have used it. If it was only a typing error or a wrong address, Amina deletes the account and makes it again, as in step 11.

After five wrong tries a name is paused for 15 minutes, so do not go on trying. See [if you cannot sign in](../user/sign-in.md#if-you-cannot-sign-in).

<a id="13-do-what-else-needs-the-root-token"></a>

### Set Sealward up for the first time: 13. Do what else needs the root token

Do now what only a root token can do. Later, the holders of recovery shares must come together for it:

- Make other accounts with a [built-in role](administrator-report.md#the-built-in-roles). For an administrator (`--role admin`) and an auditor (`--role auditor`), do steps 11 and 12. For an application owner, see [below](#an-account-for-an-application-owner).
- Make the [policies](../user/policies.md) and [tokens](../user/tokens.md) that you need.

> Warning: **With the root token, every token ends that you made from it.** If a token must go on, make it with `"no_parent": true`: see [make a token for a task](../user/tokens.md#make-a-token-for-a-task). **Such a token lives on after the setup.** Nothing ends it before its time but you. So give it a short life, and write down its accessor and what it is for.

<a id="an-account-for-an-application-owner"></a>

#### Set Sealward up for the first time: An account for an application owner

The program `sealward` has no command for this role yet. An application owner can pass on only what the own policies allow. So first [write the policies](../user/policies.md#write-a-policy) that this person needs, and name them beside the role.

> Warning: **Check first that the name is new.** This request changes an account that already exists, and gives it the new password.

The person types the password, while nobody else looks. Run this line **alone;** together with the next command, the shell would take that command for the password. It needs the shell `bash`:

```
IFS= read -rsp 'Password: ' pw; echo
```

Then send it, with the name of the person in place of `NAME`, the policy in place of `report-reader`, and the right address:

```
printf '%s' "$pw" |
  jq -Rs '{password: .,
    token_policies: ["sealward-app-owner", "report-reader"],
    token_bound_cidrs: ["192.0.2.25/32"]}' |
  curl --cacert ca.pem -i -H @token-header.txt --data @- \
  https://sealward.example.com:8200/v1/auth/userpass/users/NAME
unset pw
```

The code must be 204. After it, the person does step 12.

<a id="14-see-what-is-missing"></a>

### Set Sealward up for the first time: 14. See what is missing

```
sealward setup status --token-file root-token \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

This changes nothing. Use the address of your applications, not the one for the `admin` listener. If all is ready, the answer looks like this:

```
The first setup is open. Minutes left: 21.
Security administrators: 2.
Of these not locked: 2. Not locked and signed in once: 2.
Root tokens that work now: 1.
Next: finish the setup with sealward setup finish. This ends the root token.
```

If something is missing, the line that begins with `Next:` says what to do. If one of the two people has not signed in yet, it names this person and shows the commands of step 12. **Wait for this person before you finish.** Otherwise you learn too late that a password or an address is wrong.

<a id="15-finish-the-setup"></a>

### Set Sealward up for the first time: 15. Finish the setup

> Warning: **This ends the root token at once and cannot be undone.** Make sure that both people have signed in, and that step 13 is done.

```
sealward setup finish --token-file root-token \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

The tool first shows who has signed in, and then asks:

```
Security administrators: 2. Not locked: 2. Of these signed in once: 2.
This ends the root token of the first setup at once and cannot be undone. Finish the setup? [y/N]
```

If a line says that somebody has not signed in yet, press Enter. The tool then says `Cancelled: nothing was sent.` Let this person do step 12 first.

After `y` the tool must say:

```
The first setup is finished. The first root token has ended.
```

If something is missing, nothing is changed, and the tool says what. See [if the setup cannot be finished](#if-the-setup-cannot-be-finished).

Now delete the files with the root token:

```
rm root-token token-header.txt
```

Then read the [administrator report](administrator-report.md) with your own account, here Amina:

```
sealward admin report --name amina \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

It must begin with `This report found nothing that needs action.` If it names something, it also says what to do. Everybody whose first password was typed on another person’s computer must have changed it by now, as in step 12. This holds for the accounts from step 13 too.

<a id="if-there-is-only-one-person"></a>

### Set Sealward up for the first time: If there is only one person

If you are really alone, make one account in step 11 and add `--one-administrator` in step 15:

```
sealward setup finish --one-administrator --token-file root-token \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

> Warning: **Know what you accept.** Only one person can then lock an account or end a stolen token.
>
> - If you lose the password, or if a thief uses your account, only the holders of the recovery shares can help. They must [make a root token](new-root-token.md).
> - **If you hold these shares yourself and lose them too, nobody can help you.**
>
> Sealward records that you chose this. Never use the option only to be done sooner, when the second person is not there.

You can still [add a second person](administrator-report.md#add-an-administrator) later, with a new root token.

<a id="when-the-hour-is-over"></a>

### Set Sealward up for the first time: When the hour is over

The root token of the first setup stops working after one hour, whatever you have done. What happens then depends on what was ready:

| At the end of the hour | What Sealward does | What you do |
| --- | --- | --- |
| The audit log was on, and at least one security administrator had signed in | It finishes the setup by itself soon afterwards. | Look at the [administrator report](administrator-report.md). If there is only one security administrator, make a second account, with a new root token. |
| One of the two was missing | The setup stays open. This gives nobody any rights. The node prints a line with `ALERT` at once and then every day. | Do the steps below. |

To go on when the setup stayed open:

1. The holders of recovery shares [make a new root token](new-root-token.md). It works for one hour too.
2. With this token, do what is missing of steps 10 to 14, and then step 15.
3. **End this token yourself.** Finishing the setup does not end a root token that the holders of recovery shares made. See [when the task is done](new-root-token.md#when-the-task-is-done).

<a id="if-the-setup-cannot-be-finished"></a>

### Set Sealward up for the first time: If the setup cannot be finished

| The tool says | What to do |
| --- | --- |
| `The setup is not complete: no audit device is on.` | Do [step 10](#10-switch-on-the-audit-log). |
| `The setup is not complete: there is no security administrator who can sign in.` | Do [step 11](#11-make-an-account-for-each-security-administrator). |
| `The setup is not complete: no security administrator has signed in yet.` | Do [step 12](#12-each-of-them-changes-the-password-and-signs-in-once). |
| `There is only one security administrator.` | Make the second account. Only if there is really nobody else, see [if there is only one person](#if-there-is-only-one-person). |
| `This token may not finish the setup.` | You used another token than the root token, or its hour is over. See [when the hour is over](#when-the-hour-is-over). |
| `The token is wrong or has ended, or it may not finish the setup.` | The setup may be finished already. Look with `sealward admin report --name` and your own name: if it names the first setup, it is not finished. |
| `An account or the setup changed meanwhile. The setup was not finished by this request.` | Run the command again. |
| `It is not known whether the setup was finished.` | **Do not simply try again.** First look with `sealward admin report --name` and your own name: if it names the first setup, it is not finished. |
| `The setup was not finished: the report of the server could not be read.` | Nothing was changed. The rest of the message says why. Correct it and run the command again. |
| `This listener does not serve the setup.` | Use the `https` address of your applications. |
| `... But the result could not be shown on standard output: ...` | The sentences before these words say what was done. Do not run the command again only for this message. Look at the [administrator report](administrator-report.md). |

<a id="if-an-account-is-refused"></a>

### Set Sealward up for the first time: If an account is refused

This is about `sealward admin create` in step 11:

| The tool says | What to do |
| --- | --- |
| `No audit device is on, so no account with a built-in role can be made.` | Do [step 10](#10-switch-on-the-audit-log). |
| `The range of addresses is too wide.` | Name a smaller one: `/8` or smaller, or `/32` or smaller for IPv6. Best is the one address of the computer. |
| `The first address of a range of this size is ..., not ...` | The tool shows how to write the whole range, and how to write one computer. |
| `There is an account with the name ... already. Nothing was changed.` | If it is yours and wrong, delete it and make it again, as in step 11. If you do not know it, [find out who made it](administrator-report.md#lock-an-account-at-once). |
| `The password is too short: it needs at least 15 characters.`, or another text about the password | Nothing was stored. Choose a better one. |
| `The sign-in with a name and a password does not answer yet. No account was made.` | Run the command again in a minute. |
| `This token may not make an account with a built-in role: its hour is over, or it is not a root token.` | See [when the hour is over](#when-the-hour-is-over). |
| `No account was made: the server cannot store accounts at this path yet.` | Run the command again in a minute. |
| `The server gave no clear answer. The account ... is not there yet.` | Run the command again in a minute. It changes no account that exists. |
| `The server gave no clear answer. An account with the name ... is there now` | Do step 12. If that does not work, delete the account and make it again, as in step 11. |
| `It is not known whether the account ... was made` | Run the command again in a minute. It changes no account that exists. |
| `No account was made: the server did not say clearly that the name is free.` | Run the command again in a minute. |
| `The token is wrong or has ended, or it may not make accounts.` | Use the root token of the first setup within its hour. Otherwise see [when the hour is over](#when-the-hour-is-over). |
| `At ... is a sign-in method of another type` | Name another path with `--sign-in-path`, and use it in step 12 too. |
| A message that also says `The sign-in with a name and a password was switched on, at ...` | Signing in is on now. Correct what the rest of the message names, and run the command again. |
| `... But the result could not be shown on standard output: ...` | The account is made. Do not run the command again only for this message. Go on with step 12. |
| `This address does not serve sign-ins and accounts.` | Use the `https` address of your applications, not the socket. |

<a id="next-steps"></a>

## Set Sealward up for the first time: Next steps

- Read the [administrator report](administrator-report.md) once now, so that you know how it looks when all is well. Then look at it every month.
- [End the tokens](../user/tokens.md#end-a-token) without a parent that nobody needs. They still work after the setup.
- Connect a [monitoring system](health.md#connect-a-monitoring-system).

<a id="the-same-people-for-everything"></a>

## Set Sealward up for the first time: The same people for everything

In a team of three to five, the same people hold all three kinds of shares. For such a team this is better than three groups of one person each: there, one lost unseal key is enough to lose all data. It needs no unsafe flag and no line in the configuration file.

Know what you accept. No second group watches over the first:

| Team | So many together can do everything | If so many keys are lost, the data is lost |
| --- | --- | --- |
| 3 people | 2 | 2 |
| 4 people | 3 | 2 |
| 5 people | 3 | 3 |

**This version cannot replace the unseal key of a person, and there is no built-in way to move the data. Make second copies of the keys now.** If one key is lost or may be stolen, or if somebody leaves the team, that person’s old unseal share stays valid, and nobody gets a new one.

Only the recovery shares can go to other people later. A new person can then help to make a new root token, but not to unseal a node. See [when a key holder leaves, or a key is lost](replace-key-holder.md).

**You choose this once.** It is recorded at the first setup. Separate groups cannot become one team later, and the number of people who hold unseal shares stays the same.

**Backups that Sealward makes itself are not built yet.** They will need key holders too. How that will work for a team that holds all keys together is still open.

<a id="three-to-five-people"></a>

### Set Sealward up for the first time: Three to five people

Sealward accepts this when all of these are true:

- The same three, four or five people hold all three kinds of shares, each with one key.
- As many are needed together as in the table above. The tool chooses this number by itself.
- The nodes are unsealed with shares, not with a [key file](../glossary.md#key-file).
- The setting `profile` is not `fips`. That profile needs different people for each group.

Use `--same-holders` in place of all `--recovery-holder` and `--escrow-holder` options, and name each person once:

```
sudo -u sealward sealward init --dry-run \
  --address unix:///run/sealward/admin.sock \
  --out-dir /var/lib/sealward/setup \
  --same-holders \
  --holder /var/lib/sealward/public-keys/amina.json \
  --holder /var/lib/sealward/public-keys/ben.json \
  --holder /var/lib/sealward/public-keys/chi.json \
  --root-token-holder /var/lib/sealward/public-keys/amina.json
```

Here Amina is the administrator and a key holder too. That is the [exception](#the-names-on-this-page) for a team of up to five people. If your team can avoid it, let somebody who holds no share administer the server.

In a team of three, two security administrators from the team are enough to make a root token, so these two together can do everything. In a team of four or five, three people are needed for it.

Everything else stays as described above. In step 2 you copy only the files of these people. A second copy of each private key in another safe place is even more important here.

At the setup the node prints this line once. It is no mistake; it says what you have chosen:

```
sealward: notice: the same people hold the unseal, recovery and escrow groups:
a majority of them can do everything
```

<a id="one-or-two-people"></a>

### Set Sealward up for the first time: One or two people

Find people outside whom you trust, so that there are three, and do as above.

A person outside must have [a login that can only give a share](unseal-seal.md#make-a-login-for-each-key-holder), and no other. Make it at the setup, let the person try it once without a share, and leave it there. **Do not make three keys for one person.** It would look like three people, but one stolen computer could open everything.

If you find nobody, there is no other choice: one person holds everything. That is accepted. Sealward still calls it unsafe, so know what it gives you:

- **It protects against** outsiders, stolen disks of the server, and copied backups of the storage, as long as your private key is not with them.
- **It does not protect against the person who holds everything.** Nobody has to agree to anything that this person does, and whoever gets the private key can do the same.

> Warning: **The greater danger is loss.** If this person is gone, or loses the keys, nobody can open the data any more: not you, and not the makers of Sealward. So prepare the sealed copy described below before you store any real data.

<a id="keep-a-sealed-copy-for-an-emergency"></a>

#### Set Sealward up for the first time: Keep a sealed copy for an emergency

1. Put your private key and your file `NAME.sealward.json` on an encrypted stick. Then [check](#6-everybody-checks) once that the copy opens: copy both files from the stick into your home folder under other names, close them with `chmod 600`, run the check with them, and delete them again.
2. Put the stick into one sealed envelope, and its password into another one. If you can, keep the two in different places. Add the password of every other thing that is needed to get at the key.
3. Keep them in a safe place, for example a bank safe or with a notary, **apart from the server and from its backups.** Whoever has both envelopes and a copy of the storage can read all data.
4. Tell somebody you trust that the envelopes exist, where they are, and whom to ask for help with the server. This person need not know what is in them.
5. After every change of your keys, make a new copy, and check it in the same way. Keep the old one as long as a share or a backup still needs it: see [first the backup, then the old keys](replace-key-holder.md#after-a-change-first-the-backup-then-the-old-keys).

<a id="set-it-up"></a>

#### Set Sealward up for the first time: Set it up

One person alone needs the [unsafe flag](configuration-file.md#unsafe-flags) `unsafe-custodian-overlap`. It is the only case in which we accept such a flag on a system with real secrets. **It is never possible with the [profile](../glossary.md#profile) `fips`:** Sealward refuses the setup then. Write the flag into the configuration file **before** the setup, and restart the node:

```
flags = ["unsafe-custodian-overlap"]
```

> Warning: **You cannot change this later.** The flag is recorded at the first setup. If you take it out of the file afterwards, or if another node of the cluster does not have it, that node cannot be unsealed.

Then use the command above with one `--holder`. Do not do this with two people: both would be needed every time, and one lost key would be enough to lose all data.

<a id="if-it-does-not-work"></a>

## Set Sealward up for the first time: If it does not work

As long as the tool says that nothing was sent, nothing has happened. Correct the cause and run the command again.

| The tool says | What to do |
| --- | --- |
| `This socket answers only the user the server runs as` | Begin the command with `sudo -u sealward`. |
| `Could not connect to the server.` | Check that the node runs, and the path after `unix://`. |
| `The folder already exists.` | Name another new folder after `--out-dir`. If the folder is from a setup that worked, do not do another one. |
| `This is not a public key file.` | You need the file that the person made with `--public-out`, not the private key. |
| `Two files hold the same key.` | Two people sent the same file, or one person is there under two names. Every person needs a key of their own. |
| `The server does not allow that one person holds more than one kind of share.` | Name different people for each group. If the same three to five people are to hold everything, use [`--same-holders`](#three-to-five-people). With two people, [find a third](#one-or-two-people). If you named only one person, the tool also names an unsafe flag. It is only for a person who is really alone, and it cannot be taken out later. |
| `This server is already set up, so nothing was changed.` | If you did it, look at `sealward status`. If its answer was lost, see [below](#take-back-a-setup-that-nobody-has-used). **If you did not do it, stop.** Somebody else may hold the keys of this server. Do not store anything in it, and ask everyone who can set it up. |
| `The answer could not be saved.` and a question for another folder | Do not close the window. Type the path of a new folder on a disk with free room, in a place where the service account may write. |

At steps 1 and 6:

| The tool says | What to do |
| --- | --- |
| `The place of this file does not keep it private` | Others could read a file in this folder. Make the key in your own home folder, as in [step 1](#1-everybody-makes-a-key). |
| `This share was made for a different key than the one you gave.` | It is not the right private key. Look for the other file `...-key.pem`, or compare the fingerprint with the one from step 1. |
| `The file can be read or changed by other users.` | Close both files: `chmod 600 amina.sealward.json amina-key.pem` |
| `The share could not be opened` | The file may have been damaged on its way. Get a new copy from the node. |

If a person really cannot open their file, do not go on to step 8, and do not store any data in this cluster. Delete nothing yet. [Take the setup back](#take-back-a-setup-that-nobody-has-used), as described there, and do it again.

<a id="if-it-is-not-known-whether-the-setup-worked"></a>

### Set Sealward up for the first time: If it is not known whether the setup worked

If the connection breaks or the node reports a failure at the wrong moment, the tool ends with the exit code 8. It names the files that may hold the answer. Then:

1. **Do not run `sealward init` again, and delete nothing.**
2. Do what the tool says after `What to do:`. It fits what has happened.
3. Look at the state with `sealward status`, as in the [check](#check) above. If it says `The server is not set up yet.`, a second line follows: `If it was set up before, do not set it up again: look at the log of the node.` So look at the [messages of the node](service.md#check) first. If a line there says `storage holds no cluster` or `the init lock is missing`, stop: do not set it up again, and check the storage. If there is no such line, and nobody has ever set this cluster up, you can begin again at step 3 with a new folder.
4. If the node is set up, but the answer is lost or too few people can open their part, nobody can use this cluster. Then take the setup back, as described in the next part.

If the tool says that the answer is not encrypted, or is not what was asked for, do not use this cluster. Keep the file private: it may hold open secrets.

<a id="take-back-a-setup-that-nobody-has-used"></a>

### Set Sealward up for the first time: Take back a setup that nobody has used

If the answer of the first setup is lost, nobody can ever open this cluster. As long as nobody has used it, you can take the setup back and do it again. The server checks this itself. **Once somebody has unsealed a node of the cluster, or has used the root token or any other token, it refuses for good.** That is so from step 8 on.

> Warning: **Never empty the storage by hand for this.** If it is the wrong storage, all secrets in it are gone. The command below removes only what the setup wrote, and only if nobody has used it.

**First ask everyone who can set up this server, and everyone who was to get a share or the root token: do you have a file from this setup?** The server cannot see such files.

- **If somebody has one, stop.** Do not take the setup back yet. Let each person [check their file](#6-everybody-checks), which does not count as use. If all files open, go on with this setup.
- **Go on here only if every person who was to get something has told you themselves:** “I have no file”, or “my file does not open”. One exception: if files open, but one person cannot open theirs, everybody must know this and have told you themselves that they do not use this setup.
- If you cannot reach one of them, wait. That the others agree is not enough.

You need a second person as [witness](../glossary.md#witness), who watches and is named in the record. Work on the node that did the setup, while Sealward runs there. The commands run as the service account.

1. Look at the facts. This changes nothing:

   ```
   sudo -u sealward vault-bin init-reset /etc/sealward/sealward.conf
   ```

   The answer must begin with `This server was set up` and say `Nobody has unsealed or used it since.` It also shows the id of the cluster, 32 digits and letters. If it says that shares have been entered or that a ceremony was started, somebody may hold files: ask again first.

2. Read the answer together with the witness. Is it the server that you mean?

   > Warning: **The next command cannot be undone.** Afterwards all files from this setup are worthless, also one that somebody finds later.

3. Take the setup back. Type the id from step 1 by hand in place of `ID-FROM-ABOVE`, and use your own two names:

   ```
   sudo -u sealward vault-bin init-reset /etc/sealward/sealward.conf \
     --cluster ID-FROM-ABOVE --operator amina --witness ben \
     --reason "answer of the first setup lost"
   ```

   The answer must begin with `The setup was taken back.` If it also says that the server could not write down everything, look at the messages of the node and check its disk before you go on.

4. Restart the node. If the cluster has more nodes, restart each of them too:

   ```
   sudo systemctl restart sealward
   ```

5. Look at the state, as in the [check](#check) above. It must say `The server is not set up yet.` **If it says anything else, stop and delete nothing.** The second line, `If it was set up before, do not set it up again: look at the log of the node.`, always comes with it. Here you have taken the setup back on purpose, so you may go on, but only if the command in point 3 said that it was taken back.

6. Delete the files of the old setup everywhere: the folder on the node (`sudo rm -r /var/lib/sealward/setup`, or the folder that you named), your copies, the escrow package, and each person’s `NAME.sealward.json`. **Do not delete the private keys `...-key.pem`.** They are not from the setup, and everybody can use theirs again.

7. Do the setup again from [step 3](#3-try-it-without-doing-it).

If the command refuses, it says why and what to do next. These are the most important answers:

| The tool says | What to do |
| --- | --- |
| `This cluster was used. It cannot be reset.` | Somebody has unsealed it or used a token, so somebody has or had keys. Find out who. No option gets around this. |
| `Somebody may use this cluster. It cannot be reset.` | The storage holds more than the setup wrote. Find out who uses it. |
| `This is not the cluster id of this server.` | Compare the id with step 1. If step 1 shows another id than you expect, stop: it is not the setup that you mean. |
| `Another server leads this cluster.` | Run the command on the node that did the setup, or stop the other node. |
| `nobody can say yet whether the setup was taken back` | The storage did not answer in time. Run the same command again. |
| `There is no setup in the storage` | It was taken back already, or never made, or this is the wrong storage. Check first that the configuration names the right storage: address, name and `product_prefix`. If it does, go on with step 4. If not, delete nothing. |
| `the server does not answer on its admin unix socket, or it is not run by this user` | Check that the node runs, and begin the command with `sudo -u sealward`. |

**On a test system with a [key file](../glossary.md#key-file)** the lost answer also held the key for that file. After a restart the node then stays locked, and its messages say `the seal key file is not there and nobody has used this cluster yet`. If you find the key file, put it back and restart. If not, use the steps above.
