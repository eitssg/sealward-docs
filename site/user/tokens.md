---
title: "Tokens explained"
guide: "User guide"
page: "user/tokens.html"
version: "development, not released"
status: "current"
---

<a id="tokens-explained"></a>

# Tokens explained

A [token](../glossary.md#token) is a long random text that shows Sealward who is asking. A person or a program sends it with each request. The [policies](policies.md) of the token say what it may do.

> Warning: **Treat a token like a password.** Whoever has it can use it. Do not write it into e-mails, chats, source code or a command line.

There are three ways to get a token:

- **You [sign in with a name and a password](sign-in.md).** This is the normal way for a person.
- **Somebody who has a token [makes one for you](#make-a-token-for-a-task),** for example for a program.
- **A [root token](../glossary.md#root-token)** is made at the [first setup](../install/first-setup.md). When it has ended, the holders of recovery shares can [make a new one](../install/new-root-token.md).

<a id="send-your-token-safely"></a>

## Tokens explained: Send your token safely

The examples on this page use the program `curl`. A token that you type into a command can be seen by others on the same computer, and it stays in the history of the shell. So put it into a file that only you can read, in a folder that is only in memory. On Linux the variable `XDG_RUNTIME_DIR` names this folder.

1. In the folder with your `ca.pem`, make the file and go to the new place:

   ```
   echo "$XDG_RUNTIME_DIR"
   cp ca.pem "$XDG_RUNTIME_DIR/"
   install -m 0600 /dev/null "$XDG_RUNTIME_DIR/token-header.txt"
   cd "$XDG_RUNTIME_DIR"
   ```

   The first command must show a folder, for example `/run/user/1000`. If it shows an empty line, stop, and sign in directly instead of with `su`. If you already have a `token-header.txt` there, these commands empty it.

2. Open `token-header.txt` with a text editor and write one line, with your token after the colon:

   ```
   X-Vault-Token: YOUR-TOKEN
   ```

3. Tell `curl` to read it with `-H @token-header.txt`, as shown below. Do this in the same terminal, so that you stay in this folder.

Delete the file when you no longer need it: `rm "$XDG_RUNTIME_DIR/token-header.txt"`. The folder is normally emptied when you sign out everywhere.

<a id="look-at-your-token"></a>

## Tokens explained: Look at your token

```
curl --cacert ca.pem -H @token-header.txt \
  https://sealward.example.com:8200/v1/auth/token/lookup-self
```

The interesting parts stand under `data`:

| Name | Meaning |
| --- | --- |
| `policies` | What the token may do, as a list of policy names |
| `ttl` | How many seconds are left |
| `expire_time` | When it ends |
| `renewable` | Whether you can ask for more time |
| `explicit_max_ttl` | The longest life in seconds that was set for it; 0 means none was set |
| `num_uses` | How many requests are left; 0 means no limit |
| `accessor` | A reference to the token that is not secret in the same way: see [below](#the-accessor) |
| `type` | `service` or `batch`: see [below](#two-kinds-of-tokens) |
| `id` | The token itself. So keep this answer to yourself. |

If you get the code 403 and `permission denied`, the token has ended, was mistyped, or has no policy that allows this. Sealward does not say which, so that a stranger learns nothing.

<a id="how-long-a-token-lasts"></a>

## Tokens explained: How long a token lasts

Every token has an end. How long it lasts is called its [TTL](../glossary.md#ttl).

- If nobody chooses a TTL, a token lasts **32 days**. That is also the longest possible time. A longer wish is cut to 32 days, and the answer holds a warning about it.
- A root token ends **after one hour** and cannot be renewed.

> Warning: **Always choose a short time.** A lost token is then of little use to a thief. For a task of an hour, `1h` is enough.

<a id="get-more-time"></a>

## Tokens explained: Get more time

```
curl --cacert ca.pem -H @token-header.txt --data '{}' \
  https://sealward.example.com:8200/v1/auth/token/renew-self
```

The answer has the new time in seconds in `auth`, `lease_duration`. You can ask for a certain time with `{"increment": "30m"}`.

- [Renewing](../glossary.md#renew) never goes beyond 32 days from the day the token was made, nor beyond its `explicit_max_ttl`.
- A token that was made with a `period` is different: each renewal gives it that period again. It can live on as long as somebody renews it in time.
- A token that has ended cannot be renewed. Ask for more time early, for example when two thirds of the time is over.

If the answer is 400 and `lease is not renewable`, the token was made without this possibility. For a root token the text is `invalid lease ID`.

<a id="make-a-token-for-a-task"></a>

## Tokens explained: Make a token for a task

You can make a new token from your own, if a policy allows you to use the path `auth/token/create`. The new one is called the *child*, and yours the *parent*. A child can have the same policies as its parent or fewer. Only a root token can give policies that it does not have itself.

> Warning: **With a root token, always name the policies.** Without them the new token is a root token too, and can do everything.

The example gives the token the policy `report-reader`. [Policies explained](policies.md#write-a-policy) shows how to write that policy. Do this first: a policy that does not exist gives no rights, and nothing warns you.

Write to a file `new-token.json` what the token should be, for example:

```
{
  "display_name": "report",
  "policies": ["report-reader"],
  "ttl": "1h",
  "renewable": false
}
```

The answer holds the new token. So do not let it appear on the screen: send it straight into a file that only you can read.

```
install -m 0600 /dev/null new-token-answer.json
curl --cacert ca.pem -H @token-header.txt --data @new-token.json \
  --output new-token-answer.json \
  https://sealward.example.com:8200/v1/auth/token/create
```

Open the file with a text editor. The new token stands in `auth`, `client_token`. If the file holds `errors` instead, see the table below. Give the token to the program that needs it, note its [accessor](#the-accessor), and then delete the file.

**You get the token only this once.** Sealward keeps no copy that could be read, so a lost token cannot be looked up. Make a new one instead.

> Warning: **A child ends together with its parent,** no matter how much time it seems to have left. A child of a root token therefore ends within the hour. If the new token must live longer than yours, add `"no_parent": true`. Only a root token may do this.

What you can choose:

| Name | If you leave it out | Meaning |
| --- | --- | --- |
| `policies` | those of the parent; for a root token that means a new root token | A list of policy names. The policy `default` is added. |
| `no_default_policy` | `false` | Do not add `default`. The token then cannot look at itself, renew itself or end itself. |
| `ttl` | 32 days | How long it lasts, for example `"30m"`, `"8h"`. |
| `explicit_max_ttl` | none | The longest life, also with renewals. |
| `period` | none | The token lasts this long, and each renewal gives this time again. |
| `renewable` | `true` | Whether it can be renewed. |
| `num_uses` | no limit | After so many requests it ends. |
| `no_parent` | `false` | Make a token that does not end with yours. |
| `display_name` | `token` | A name for people. You see it when you look at the token, with `token-` before it. Each character that is not a plain letter or digit becomes `-`. Do not write secrets here: the name is readable in the [audit log](../install/audit-device.md#what-is-in-the-log), at each request with this token. |
| `meta` | none | Notes about the token, as names and texts. Do not write secrets here: they are readable in the audit log. |
| `type` | `service` | `service` or `batch`. |

If a wish is refused, the code is 400 and the text says why:

| Text | Meaning |
| --- | --- |
| `child policies must be subset of parent` | You asked for a policy that your own token does not have. |
| `root or sudo privileges required to create orphan token` | Only a root token can make a token without a parent. |
| `the parent token has too many children` | One token can have at most 10000 living children. |
| `batch tokens cannot create child tokens` | Use a `service` token for this. |

<a id="end-a-token"></a>

## Tokens explained: End a token

End a token as soon as it is no longer needed, and at once if somebody else may have seen it. This is called [revoking](../glossary.md#revoke).

> Warning: **This cannot be undone, and it also ends every token that was made from it,** and those made from these. Programs that use one of them stop working.

If you signed in with a name and a password, [sign out](sign-in.md#sign-out) with `sealward logout`. A root token is ended with [`sealward root-token revoke`](../install/new-root-token.md#when-the-task-is-done). For every other token of your own:

```
curl --cacert ca.pem -i -H @token-header.txt --request POST \
  https://sealward.example.com:8200/v1/auth/token/revoke-self
```

The code 204 means that it is done. To check, ask for `lookup-self` again: you get 403.

Another token, by its [accessor](../glossary.md#accessor), if a policy allows you to use `auth/token/revoke-accessor`:

```
curl --cacert ca.pem -i -H @token-header.txt \
  --data '{"accessor": "THE-ACCESSOR"}' \
  https://sealward.example.com:8200/v1/auth/token/revoke-accessor
```

> Warning: **This path ends any token whose accessor you know,** not only tokens that you made. Allow it only to people who should have that power.

The code 204 means that it is done. The code 200 with the warning `the token was already revoked, or no token has this accessor` means that there was nothing to end. Check that you wrote the accessor correctly.

<a id="the-accessor"></a>

## Tokens explained: The accessor

Each `service` token has an accessor. With it, somebody who is allowed to can look at the token, renew it or end it, but cannot use it in place of the token, or find out the token. When you make a token for a program, write down the accessor. You can then end the token later, even if you no longer have it.

<a id="two-kinds-of-tokens"></a>

## Tokens explained: Two kinds of tokens

|  | `service` | `batch` |
| --- | --- | --- |
| Kept by Sealward | Yes | No, everything is in the token itself |
| Longest life | 32 days, or longer with a `period` | 24 hours |
| Can be renewed | Yes | No |
| Can be ended early | Yes | No, only by ending its parent. Without a parent, not at all. |
| Has an accessor | Yes | No |
| Can make other tokens | Yes | No |
| Good for | Nearly everything | Very many short tasks |

If you are not sure, use `service`, the normal kind. You can end it at any time.

<a id="limits"></a>

## Tokens explained: Limits

- A cluster holds up to 100000 `service` tokens in the normal settings. New ones are refused when 90% is reached. Many forgotten tokens with a long life fill this up, which is one more reason for short times.
- A token has at most 64 policies and 64 notes.
- A program that sends a token that is not good, again and again, is slowed down with the code 429.
