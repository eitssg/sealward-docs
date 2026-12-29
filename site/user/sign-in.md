---
title: "Sign in with a name and a password"
guide: "User guide"
page: "user/sign-in.html"
version: "development, not released"
status: "draft"
---

<a id="sign-in-with-a-name-and-a-password"></a>

# Sign in with a name and a password

> Warning: **Draft.** Signing in is built, but nobody has followed this page from beginning to end yet.

When you sign in, Sealward gives you a [token](../glossary.md#token). You send the token with every request, and not the password. This page shows how to try your password, how to stay signed in, how long the token lasts, how to change your password, and what to do when your account is locked.

The program `sealward` asks for your password and does not show it. So the password is never in a file, in a command line or in the history of the shell.

<a id="what-you-need"></a>

## Sign in with a name and a password: What you need

- **Your name and your password.** An administrator makes your account.
- **The program `sealward`** on your computer, [for now with Linux](../install/requirements.md#linux-and-a-user-account).
- **The file `ca.pem`** from your administrator. With it the program knows that it talks to the right server.
- **The address that applications use.** The commands on this page do not work with the address of the `admin` listener or with its socket file.
- **The right computer.** Your account can be bound to certain network addresses. Then you can sign in only from there.
- **The name of the [sign-in method](../glossary.md#sign-in-method),** if it is not the usual one, `userpass`. Your administrator knows it. Then add `--sign-in-path` and this name to each command on this page that has `--name`.

> Warning: **If you paste your password, copy only the password itself,** not a second line with it. The tool throws the rest of a pasted text away, but what arrives after the tool has ended goes to the shell, which may show it or run it as a command.

<a id="only-try-your-name-and-password"></a>

## Sign in with a name and a password: Only try your name and password

Do this to see whether your password works, for example after it was changed. In the folder with `ca.pem`, with your own name in place of `alice`:

```
sealward login --name alice \
  --address https://sealward.example.com:8200 --ca-file ca.pem
```

The tool asks for your password. When all is well, it says:

```
Your name and password work. You are signed out again. To stay signed in, add --out FILE.
```

Nothing is left behind. Otherwise see [if you cannot sign in](#if-you-cannot-sign-in).

**You have a new account, and the first password does not work? Tell the administrator who made the account at once.** Somebody else may have used it before you.

<a id="sign-in"></a>

## Sign in with a name and a password: Sign in

Stay signed in only if you need a token for other commands. To change your password or to [read the administrator report](../install/administrator-report.md), you need not do this: these commands sign you in and out by themselves.

> Warning: **Whoever can read the file with the token can act as you** until its time is over. So keep it in a folder that is only in memory, as shown here, and [sign out](#sign-out) when you have finished.

1. Go to a private folder. The variable `XDG_RUNTIME_DIR` names one that is only in memory and only yours. In the folder with your `ca.pem`:

   ```
   echo "$XDG_RUNTIME_DIR"
   cp ca.pem "$XDG_RUNTIME_DIR/"
   cd "${XDG_RUNTIME_DIR:?}"
   ```

   The first command must show a folder, for example `/run/user/1000`. If it shows an empty line, stop, and sign in to the computer directly instead of with `su`.

2. Sign in, with your own name in place of `alice`. The token goes into the new file `my-token`:

   ```
   sealward login --name alice --out my-token \
     --address https://sealward.example.com:8200 --ca-file ca.pem
   ```

   The tool says as whom you are signed in and until when, and shows the command to sign out. It does not show the token.

3. Only if you use `curl`: make a second file from the token, which only you can read:

   ```
   install -m 0600 /dev/null my-header.txt
   sed 's/^/X-Vault-Token: /' my-token > my-header.txt
   ```

How to use the files:

- The program `sealward` reads the token with `--token-file my-token`.
- `curl` reads it with `-H @my-header.txt`. The examples in other pages say `token-header.txt`; write your file name there.

If the tool says `The output file already exists.`, the file `my-token` is from an earlier sign-in. [Sign out](#sign-out) with it first. If it is empty, a command that was stopped has left it, and you may delete it.

<a id="check"></a>

### Sign in with a name and a password: Check

If you use `curl`, ask for your own token:

```
curl --cacert ca.pem --silent --show-error -H @my-header.txt \
  https://sealward.example.com:8200/v1/auth/token/lookup-self |
  jq '.data.policies, .data.ttl'
```

You see the names of your [policies](policies.md), and how many seconds your token still lasts.

<a id="how-long-you-stay-signed-in"></a>

## Sign in with a name and a password: How long you stay signed in

| Your account | The token lasts | More time |
| --- | --- | --- |
| With the role security administrator or administrator | At most 1 hour | No. Sign in again. |
| With the role auditor or application owner | At most 8 hours | No. Sign in again. |
| Without a [role](policies.md#roles-for-administrators) | What your administrator chose for the account, or 32 days | [Yes](tokens.md#get-more-time), up to the limit of the account |

An administrator who makes accounts should [choose a short time](tokens.md#how-long-a-token-lasts).

<a id="sign-out"></a>

## Sign in with a name and a password: Sign out

End your token when you have finished. Do not wait until its time is over:

```
sealward logout --token-file my-token \
  --address https://sealward.example.com:8200 --ca-file ca.pem
rm -f my-header.txt
```

The tool must say `You are signed out, and 'my-token' is deleted.` The file `my-header.txt` holds the same token, so the second command deletes it too.

If the tool says anything else, your token may still work:

| The tool says | What to do |
| --- | --- |
| `This server does not know this sign-in.` | It is over already, or you asked another server. Check the address. |
| `It is not known whether you are signed out.` | Run the command again. |
| `You are not signed out: the sign-in goes on until its end.` | Check the address and that the server runs. Then run the command again. |

The tool keeps the file `my-token` then. When the time of the token is over, delete it yourself.

**If a message of `sealward login`, `logout` or `change-password` says `But the result could not be shown on standard output:`,** the command has done its work, and the sentences before these words say what was done. The tool then says `Do not run the command again only for this message.`

<a id="change-your-own-password"></a>

## Sign in with a name and a password: Change your own password

Everybody can change their own password, with or without a [role](policies.md#roles-for-administrators). You need the current password. **If you have forgotten it,** or if the change is switched off for your account, somebody else must [set a new one](stolen-password.md#3-set-a-new-password).

> Warning: **A change normally ends all sign-ins of your account at once,** on all computers and in all programs that use it. You must sign in again with the new password.

The new password has at least 15 characters. Common passwords, simple rows such as `1234...`, and a name with some digits are refused. Choose one that you use nowhere else, and save it in your password manager first.

1. In a terminal, in the folder with `ca.pem`, with your own name in place of `amina`:

   ```
   sealward change-password --name amina \
     --address https://sealward.example.com:8200 --ca-file ca.pem
   ```

2. Type the current password once, and the new one twice. The tool takes them only from you, never from a file or another program.

3. The tool must say:

   ```
   The password of amina is changed. Every sign-in of this account has ended.
   ```

   If it says instead that other sign-ins of this account go on until their end, the password is changed too. Then ask an administrator to end them.

4. [Try the new password](#only-try-your-name-and-password) **now.** The tool shows the command. If you have a role, the [administrator report](../install/administrator-report.md) says that you have not signed in yet until you do this.

5. If you have the files `my-token` and `my-header.txt` from an earlier sign-in, delete them. They no longer work.

If the tool refuses the new password, or says `The two passwords are not the same.`, it asks for the new password again, three times at most. After the third time its message ends with `The password was not changed.` For its other messages:

| The tool says | What to do |
| --- | --- |
| `The name or the password is wrong, or ... The password was not changed.` | See [if you cannot sign in](#if-you-cannot-sign-in). Every wrong try counts, and too many [pause your name](#a-paused-name). |
| `This name is paused after too many wrong tries, or there is no sign-in with a name and a password at this path. ...` | See [a paused name](#a-paused-name). If you gave `--sign-in-path`, check it. |
| `Nobody can sign in now: ...` or `The data of this server was restored from a backup, ...` | See [sign-in is closed after a restore](#sign-in-is-closed-after-a-restore). Your password is not changed. |
| `The current password is not right any more: somebody changed it a moment ago. This counts as a wrong try.` | If it was not you, tell an administrator at once. |
| `The password was changed too often in the last 24 hours.` | Wait. In 24 hours you can do it three times without a role, and ten times with one. |
| `The name was paused or locked a moment ago, or this server does not let this account change its own password.` | Ask an administrator. |
| `The account was changed by somebody else at the same time.` | Run the command again. |
| `No audit device is on, so the server changes no password.` | Tell your administrator. Without an [audit device](../install/audit-device.md) nobody can change their own password. |
| `It is not known whether the password was changed.` | Wait a minute, then [try](#only-try-your-name-and-password) the **new** password. If it is refused, try the old one, once. If the old one works, change the password again. If both are refused, stop and ask an administrator, because every wrong try counts. The message may also say `A token that nobody holds may work until` and a time: it ends by itself then. |

If somebody else may know your password, do not only change it: see [somebody knows a password](stolen-password.md).

**For administrators: a password that several people or programs share.** Any of them can change it, and then the others cannot sign in any more. Better give each one an account of their own. If that is not possible, switch the change off: give the account a [policy](policies.md#write-a-policy) with this text, and write the name of the account in place of `NAME`:

```
path "auth/userpass/users/NAME/password" {
  capabilities = ["deny"]
}
```

<a id="if-you-cannot-sign-in"></a>

## Sign in with a name and a password: If you cannot sign in

If the tool says `The name or the password is wrong, or this computer has another address than the account allows, or an administrator has locked the account.`, it can be any of these:

- The name or the password is wrong.
- **Your computer has another network address** than your account allows.
- A security administrator has locked your account.
- Your name is paused, and the server was restarted meanwhile.

**Sealward gives the same answer for all of them on purpose.** Otherwise a stranger could find out which names exist, or that a stolen password is right and only the place is wrong. In a request with `curl`, this answer is the code 400 with `invalid username or password`.

So do this:

1. Type the name and the password once more, slowly. Look at the Caps Lock key.
2. Ask yourself: am I at my usual computer, in the usual network, with the usual VPN?
3. **Do not go on trying.** After five wrong tries your name is paused.
4. Ask a security administrator. This person can [see what is wrong](#for-security-administrators-let-somebody-in-again).

Other messages:

| The tool says | What to do |
| --- | --- |
| `This name is paused after too many wrong tries, or there is no sign-in with a name and a password at this path. The server does not say which.` | If you gave `--sign-in-path`, check it. Otherwise wait 15 minutes, or longer if your server is set so, then try once more. See [a paused name](#a-paused-name). |
| `There is no sign-in with a name and a password at this path.` | Your sign-in method has another name. Ask your administrator, and give it with `--sign-in-path`. |
| `The server is busy, or there were too many tries from this address.` | Wait a minute, then try once more. |
| `This server cannot sign you in: it is not ready, or it is a standby server.` | Use the address of the [active node](../glossary.md#active-node), or wait a minute and try again. If it stays so, tell your administrator. |
| `Nobody can sign in now: ...` or `The data of this server was restored from a backup, ...` | See [sign-in is closed after a restore](#sign-in-is-closed-after-a-restore). |
| `It is not known whether the sign-in worked.` | Try once more. |
| `This address does not serve sign-ins and accounts.` | Use the address of your applications, not the one for the `admin` listener and not the socket. |

<a id="sign-in-is-closed-after-a-restore"></a>

### Sign in with a name and a password: Sign-in is closed after a restore

When the data of the server was restored from a backup, nobody can sign in for a while. The tool says one of these two things:

| The tool says | What it says to do |
| --- | --- |
| `The data of this server was restored from a backup, and the server is still cleaning up. Sign-ins and tokens from before the restore do not work any more.` | `Try again in a few minutes. Then an administrator must open the sign-in, before you can sign in again.` |
| `Nobody can sign in now: the data of this server was restored from a backup, and an administrator must check the accounts first. Your password was not looked at.` | `Trying again soon does not help. Wait until an administrator says that the sign-in is open.` |

**This says nothing about your password.** Do not change it, and do not go on trying. These tries do not count as wrong passwords. Wait until your administrator says that the sign-in is open. If your newest password is refused after that, the backup may hold an older one: ask for a new password.

For administrators: the sign-in opens in [step 7 after a restore](../install/restore-storage.md#7-open-the-sign-in).

<a id="a-locked-account"></a>

## Sign in with a name and a password: A locked account

There are two kinds of locks. They look alike, but have different reasons.

|  | A paused name | A locked account |
| --- | --- | --- |
| Who does it | Sealward itself, after 5 wrong passwords | A security administrator, for example when a password was stolen |
| The tool says | `This name is paused after too many wrong tries, or there is no sign-in with a name and a password at this path. The server does not say which.` After a restart of the server: the same as for a wrong password | The same as for a wrong password |
| Your tokens | Go on working | Have ended |
| It ends by itself | After 15 minutes | After 24 hours, or never if it was made without an end |
| Who can end it earlier | Another security administrator, or a root token | Another security administrator. Without an end: only a root token. |

The numbers 5 and 15 minutes are the normal ones. Your administrator can [choose others](../install/configuration-file.md#the-lockout).

<a id="a-paused-name"></a>

### Sign in with a name and a password: A paused name

Wait 15 minutes and sign in again, or ask a security administrator. Somebody else can also have caused the pause by trying your name. **If it was not you, tell a security administrator.**

<a id="for-security-administrators-let-somebody-in-again"></a>

### Sign in with a name and a password: For security administrators: let somebody in again

First be sure who is asking, for example by calling the person at a number that you know. A thief can ask too.

There is no command for these steps in the program `sealward` yet. You need the programs `curl` and `jq`, and your own token in the file `my-header.txt`: [sign in](#sign-in) with all three steps, and stay in the same terminal. You cannot do this for your own account: another security administrator must do it.

1. Look at the paused names:

   ```
   curl --cacert ca.pem --silent --show-error -H @my-header.txt \
     https://sealward.example.com:8200/v1/sys/locked-users |
     jq '.data // .'
   ```

2. Look at the locked accounts. Here you also see who locked them and why:

   ```
   curl --cacert ca.pem --silent --show-error -H @my-header.txt \
     https://sealward.example.com:8200/v1/sys/sealward/locks |
     jq '.data // .'
   ```

3. In both lists, `mount_accessor` names the sign-in method. Put it in place of `ACCESSOR`, and the name of the person in place of `NAME`.

   **To end a pause:**

   ```
   curl --cacert ca.pem -i -H @my-header.txt --request POST \
     https://sealward.example.com:8200/v1/sys/locked-users/ACCESSOR/unlock/NAME
   ```

   The code must be 200.

   **To end a lock of an account:**

   > Warning: **Do not do this while a thief may still know the password.** When the lock ends, the old password works again. First [set a new one](stolen-password.md#3-set-a-new-password).

   ```
   curl --cacert ca.pem -i -H @my-header.txt --request DELETE \
     https://sealward.example.com:8200/v1/sys/sealward/locks/ACCESSOR/NAME
   ```

   The code must be 204. After the third lock of the same account within 24 hours, only a root token can end the lock early.

4. **If the name is in neither list,** compare the network addresses of the account with the address of the person’s computer:

   ```
   curl --cacert ca.pem --silent --show-error -H @my-header.txt \
     https://sealward.example.com:8200/v1/auth/userpass/users/NAME |
     jq '.data.token_bound_cidrs // .errors'
   ```

   An empty list means that every address is allowed. If the address is right too, the person needs a new password.
