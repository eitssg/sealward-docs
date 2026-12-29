---
title: "Somebody knows a password"
guide: "User guide"
page: "user/stolen-password.html"
version: "development, not released"
status: "draft"
---

<a id="somebody-knows-a-password"></a>

# Somebody knows a password

> Warning: **Draft, not tried.** The commands are built, but nobody has followed these steps yet.

Do this when somebody else knows the password of a user or an administrator, or may know it.

**A new password alone is not enough.** Every sign-in gives a [token](../glossary.md#token), and a token does not need the password any more. A thief who has signed in can go on working with it. So the order is:

1. **Lock the account.** The thief can no longer sign in, and all tokens of the account end at once.
2. **Set a new password** while the account is locked.
3. **End the lock,** so that the right person can sign in again.

<a id="who-can-do-it"></a>

## Somebody knows a password: Who can do it

| Step | Who |
| --- | --- |
| Lock the account, and end the lock | Any [security administrator](../glossary.md#security-administrator), alone and at once. No root token is needed. But nobody can do it for their own account. |
| Set a new password for a user without a role | An application owner (`sealward-app-owner`) who holds all policies of this user, or somebody with a [root token](../install/new-root-token.md) |
| Set a new password for an account with a [role](policies.md#roles-for-administrators) | Only somebody with a new root token from the holders of the recovery shares |

**If it is your own password:** call a security administrator at once, by telephone. If you can still sign in, you can also [change the password yourself](sign-in.md#change-your-own-password). When the tool says `Every sign-in of this account has ended.`, all tokens of your account have ended too. Tell a security administrator all the same.

**A thief who knows the password can change it too,** and then you cannot sign in any more. The way back is this page: a security administrator locks the account, and somebody from the table above sets a new password.

<a id="steps"></a>

## Somebody knows a password: Steps

<a id="1-lock-the-account"></a>

### Somebody knows a password: 1. Lock the account

The program `sealward` has no command yet to lock an account or to set the password of somebody else. So these steps use `curl` and `jq`. The security administrator [signs in](sign-in.md#sign-in), makes the file `my-header.txt` as shown there, and works in the same folder.

> Warning: **All tokens of this account end at once,** also those that programs use. These programs stop working. This cannot be undone: they need a new token afterwards. Do not wait because of this.

Find the accessor of the [sign-in method](../glossary.md#sign-in-method). Here the method is `userpass/`:

```
curl --cacert ca.pem --silent --show-error -H @my-header.txt \
  https://sealward.example.com:8200/v1/sys/auth |
  jq -r '.data["userpass/"].accessor'
```

Lock the account, with this text in place of `ACCESSOR` and the name of the user in place of `alice`:

```
curl --cacert ca.pem -i -H @my-header.txt \
  --data '{"reason": "password stolen"}' \
  https://sealward.example.com:8200/v1/sys/sealward/locks/ACCESSOR/alice
```

| Code | Meaning |
| --- | --- |
| 200 | The account is locked, and its tokens are ended. `locked_until` says until when. |
| 404 | There is no such account. Check the name and the accessor. **Nothing is locked yet.** |
| 503, or no answer | It is not known. Send the same again. |
| 500 and `the record of this account is damaged` | The account cannot be locked. Nobody can sign in with it, but **its tokens still work.** End them as shown in [if only a token was stolen](#if-only-a-token-was-stolen), and call the administrator of the server. |
| Any other | The account is not locked. The text in the answer says why. |

The answer also lists in `accounts_made` the accounts that this one has made. **They are not locked.** Look at each of them, because the thief may have made one. If `complete` is `false`, the list is not complete.

**The list does not name accounts that existed before.** If it was the account of an application owner, the thief can have set new passwords for them: see [step 5](#if-it-was-an-application-owner).

<a id="2-know-how-much-time-you-have"></a>

### Somebody knows a password: 2. Know how much time you have

> Warning: **The lock ends by itself after 24 hours, and then the old password works again, also for the thief.** Do step 3 before that.

Locking it again in the meantime does not give you more time. If you cannot do step 3 within 24 hours, somebody with a new root token can make the lock permanent. It is the command of step 1 with `-H @token-header.txt`, the file of the root token, and with this text:

```
{"permanent": true, "reason": "password stolen"}
```

<a id="3-set-a-new-password"></a>

### Somebody knows a password: 3. Set a new password

The person from the [table above](#who-can-do-it) does this. The example uses the root token in the file `token-header.txt`. An application owner writes `my-header.txt` in its place.

Best is that the user comes and types the new password, while nobody else looks. Run this line alone:

```
IFS= read -rsp 'New password: ' pw; echo
```

Then send it, with the name of the user in place of `alice`:

```
printf '%s' "$pw" | jq -Rs '{password: .}' |
  curl --cacert ca.pem -i -H @token-header.txt --data @- \
  https://sealward.example.com:8200/v1/auth/userpass/users/alice/password
unset pw
```

The password must have at least 15 characters, and must not be one that the user has used before, here or anywhere else. If the user cannot come, choose a long random one, and tell it by telephone. Do not send it by e-mail: the thief may read that too.

The code 200 or 204 means that the password is changed. With 200 the answer has a warning that begins with `existing tokens stay valid`. It is about users in general. The tokens of this account from before the lock have ended in step 1.

After any other code the old password still counts. **Then do not go on with step 4.**

If you used a root token, [end it](../install/new-root-token.md#when-the-task-is-done).

<a id="4-end-the-lock"></a>

### Somebody knows a password: 4. End the lock

A security administrator does this, only after step 3 has worked:

```
curl --cacert ca.pem -i -H @my-header.txt --request DELETE \
  https://sealward.example.com:8200/v1/sys/sealward/locks/ACCESSOR/alice
```

The code must be 204. The old tokens stay ended. With 403, the lock is permanent, and only a root token can end it. With 429, the account was locked too often in 24 hours: a root token can end the lock, or it ends by itself.

<a id="5-think-of-what-is-left"></a>

### Somebody knows a password: 5. Think of what is left

- **Tokens without a parent live on.** If this user could make such tokens, for example with a token role that has the setting `orphan`, [look for them in the audit log](#follow-the-tokens-that-the-account-made), and [end each of them](tokens.md#end-a-token).
- **What the thief has read, the thief still knows.** Look into the audit log, and change every secret that this user could read, in the place where it is used.
- **What the thief has changed stays changed.** Look for everything that would let the thief come back: new users, new tokens, changed [policies](policies.md), new ways to sign in. If it was the account of an administrator, also read the [administrator report](../install/administrator-report.md).
- If the user has the same password anywhere else, change it there too.
- **If the new password was typed on another person’s computer,** or was told by telephone, the user now [changes it](sign-in.md#change-your-own-password) with `sealward change-password` on their own computer, and then signs in once more. If the password that you set does not work, the user tells you at once: somebody else may have used it.

<a id="see-what-the-account-did"></a>

#### Somebody knows a password: See what the account did

In the [audit log](../install/audit-device.md), each request that was sent with a valid token shows the name of this token. A token from a sign-in is named after the sign-in method and the account: for the account `alice` at the method `userpass/`, the name is `userpass-alice`. The administrator of the computers looks for this name.

Use the files of **all** nodes, also the older ones that were renamed. The example has one file. If you have more, copy them to one computer into a folder that only you can read, and name all of them after `sudo cat`, in each command.

In place of `userpass-alice`, write the name for your account:

- Write the account in small letters, also if somebody typed it with capital letters.
- If the path of the sign-in method has a slash inside, write `-` for it. For the method `team/people/`, the name is `team-people-alice`.

Then do these steps:

1. Show when and from which address somebody signed in with this account:

   ```
   sudo cat /var/log/sealward/audit.log |
     jq -r 'select(.type == "response"
         and .response.auth.display_name == "userpass-alice")
       | [.time, .request.path, .request.remote_address]
       | @tsv'
   ```

   The list shows only sign-ins that worked. If a token was renewed, there is a line for that too.

2. Show the requests:

   ```
   sudo cat /var/log/sealward/audit.log |
     jq -r 'select(.type == "request"
         and .auth.display_name == "userpass-alice")
       | [.time, .request.operation, .request.path, .request.remote_address]
       | @tsv'
   ```

   Both lists hold what the thief did and what the honest owner of the account did. The log cannot tell them apart. Compare address and time, and ask the owner.

3. If a path in the second list begins with `auth/token/create`, the account made other tokens, or tried to. Then also [follow these tokens](#follow-the-tokens-that-the-account-made).

> Warning: **These lists can miss something.** An empty list never proves that nothing was done.
>
> - **Tokens that this account made are not in the lists.** They have a name of their own, which begins with `token`.
> - Records that an earlier build of Sealward wrote have no name. For these, use the [codes of the tokens](#follow-the-tokens-that-the-account-made).
> - The name is a hint, not a proof. If you have several sign-in methods, two accounts can have the same name: `c` at the method `a-b/`, and `b-c` at the method `a/`. The path in the first list shows which one it was. A very long name is cut off at the end.
> - The commands work only if the audit device has the format `json`, which is the normal one, and no `prefix`. If `jq` reports an error, the list is not complete.

<a id="follow-the-tokens-that-the-account-made"></a>

#### Somebody knows a password: Follow the tokens that the account made

A token that somebody makes with `auth/token/create` does not have the name of the account that made it. But the [audit log](../install/audit-device.md) shows a code for the [accessor](../glossary.md#accessor) of each `service` token, and within one audit device the same token always has the same code. So the administrator of the computers first collects the codes, and then shows all requests with these codes. This way also finds requests in records that an earlier build wrote without a name.

Use the files of all nodes, as in [see what the account did](#see-what-the-account-did). Here all of them must be from the **same audit device.**

1. Collect the codes of the tokens that the account got or made. In place of `userpass-alice`, write the name of its tokens in the log. In place of `auth/userpass/login/alice`, write the path of the sign-in, with the name **as it was typed,** also with capital letters. The path is needed only for records without a name:

   ```
   sudo cat /var/log/sealward/audit.log |
     jq -r 'select(.type == "response")
       | select(.auth.display_name == "userpass-alice"
           or .response.auth.display_name == "userpass-alice"
           or .request.path == "auth/userpass/login/alice")
       | .response.auth.accessor // empty' |
     sort -u > codes.txt
   ```

2. Show the requests:

   ```
   sudo cat /var/log/sealward/audit.log |
     jq -r --rawfile c codes.txt '
       ($c | split("\n") | map(select(. != ""))) as $ids
       | select(.type == "request")
       | select(.auth.accessor as $x | any($ids[]; . == $x))
       | [.time, .auth.display_name // "-", .request.operation,
          .request.path, .request.remote_address]
       | @tsv'
   ```

   The second column is the name of the token. Lines with `userpass-alice` are from the account itself, and those whose name begins with `token` are from tokens that it made or renewed. A `-` means that the record has no name.

3. Delete the file with the codes:

   ```
   rm codes.txt
   ```

> Warning: **This list can miss something too.**
>
> - An empty `codes.txt` means only: no code was found in these files. It never means that nothing was done.
> - [`batch` tokens](tokens.md#two-kinds-of-tokens) have no accessor, so they are not in this list. Those from a sign-in of the account are found by name. **Those that the account made for others are not found in either way.**
> - A token that was made can make further ones. If the name in a line begins with `token` and its path with `auth/token/create`, there may be more tokens, which this list does not show.
> - Tokens that the account made are also missing if an earlier build wrote the record of their making.
> - The commands work only if the audit device has the format `json`, which is the normal one, and no `prefix`. If `jq` reports an error, the list is not complete.

<a id="if-it-was-an-application-owner"></a>

#### Somebody knows a password: If it was an application owner

An application owner (`sealward-app-owner`) can set passwords for other users and write policies. **So the thief can have set a password that they know for a user who existed before.** This user is not in `accounts_made`, is not locked, and the thief can still sign in with this name.

1. Look in the [audit log](../install/audit-device.md) for everything that application owners did. The administrator of the computers does this on every node, because each node writes its own file. If older files were renamed, look at them too:

   ```
   sudo cat /var/log/sealward/audit.log |
     jq -r 'select(.type == "request")
       | select(.auth.policies // [] | index("sealward-app-owner"))
       | select(.request.operation != "read" and .request.operation != "list")
       | [.time, .auth.display_name // "-", .request.operation,
          .request.path, .request.remote_address]
       | @tsv'
   ```

   Each line shows when, which account, what, on which path, and from which address. The account stands there with its sign-in method before it: `userpass-alice` is the account `alice` at the method `userpass/`. A `-` means that an earlier build wrote the record, without a name.

   The command shows all application owners. Look first at the lines of the stolen account. **The log shows the account, not the person:** the thief and the honest owner have the same name there. So ask the honest owner which lines are theirs. If you are not sure about a line, treat it as the thief’s. Look at everything since the first day on which the password may have been stolen.

   > Warning: **An empty list does not prove that nothing happened.**
   >
   > - The command does not find what was done with tokens that the account made. For that, [follow these tokens](#follow-the-tokens-that-the-account-made).
   > - The command works only if the audit device has the format `json`, which is the normal one, and no `prefix`: see [settings of a file](../install/audit-device.md#settings-of-a-file).
   > - If `jq` reports an error, the list is not complete.
   > - The command does not find what the thief did later with the name of another user whose password they had set. For that, do point 2 for each of these users.

2. **For each name after `auth/userpass/users/`, do steps 1 to 5 of this page too:** lock the account, set a new password, end the lock, and think of what is left. The thief may have read the secrets of this user. If you have more sign-in methods, look also for the path of each other one in place of `userpass`, and use its accessor. A new password that somebody else sets does not end the tokens of a user without a role. If the thief made the account, leave it locked and [delete it](#if-you-want-to-delete-the-user).

3. **For each name after `sys/policies/acl/`, put the old text back.** A change of a [policy](policies.md#write-a-policy) counts at once for everybody who has it. If you have no copy of the old text, compare the policy with what its users really need. The audit log does not show the text.

<a id="check"></a>

## Somebody knows a password: Check

- The user [tries the new password](sign-in.md#only-try-your-name-and-password) with `sealward login`, and it works.
- If the user still has an old token, it gives the code 403.
- The account is no longer in the [list of locks](../install/administrator-report.md#see-the-locks-of-administrators).

<a id="if-the-thief-has-locked-the-administrators"></a>

## Somebody knows a password: If the thief has locked the administrators

A thief with the password of a security administrator can lock all the others, end tokens and seal the server. One lock lasts 24 hours, but the thief can lock again as long as the stolen account works. The thief cannot read secrets with it, and cannot give anybody a role.

**If one honest security administrator can still sign in,** this person does step 1 for the stolen account at once. After that the thief can do nothing more with this account. But what the thief did stays: [end the locks](sign-in.md#for-security-administrators-let-somebody-in-again) of the honest people, and [unseal](../install/unseal-seal.md#unseal-a-node) the nodes that were sealed. If the thief may know the password of one of these people too, set a new one before you end the lock.

**If nobody can,** the holders of the recovery shares must help. Follow the page [when no administrator can sign in](../install/administrators-locked.md) from its first step. Do not begin with a new root token: the thief could end it before you have used it.

<a id="if-only-a-token-was-stolen"></a>

## Somebody knows a password: If only a token was stolen

If somebody has a token, but not the password, for example because a file was lost, you need not lock the account. If you know the [accessor](../glossary.md#accessor), a security administrator can [end this one token](tokens.md#end-a-token).

A thief can have changed things with a token as well. So then go through [step 5](#5-think-of-what-is-left) too.

A security administrator can also end all tokens of a user without locking the account. Write the name in small letters:

> Warning: **This also ends the tokens of every user whose name begins in the same way.** With `alice`, that is also `alice2` and `alice.smith`. It does not end [`batch` tokens](tokens.md#two-kinds-of-tokens). And the code 204 comes also when nothing fitted the name, so it proves nothing. If you are not sure, lock the account: this ends exactly the right tokens.

```
curl --cacert ca.pem -i -H @my-header.txt --request POST \
  https://sealward.example.com:8200/v1/sys/leases/revoke-prefix/auth/userpass/login/alice
```

<a id="if-you-want-to-delete-the-user"></a>

## Somebody knows a password: If you want to delete the user

Lock the account first, as in step 1. **For a user without a role, deleting alone does not end the tokens:** they work until their time is over.
