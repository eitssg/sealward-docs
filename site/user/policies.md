---
title: "Policies explained"
guide: "User guide"
page: "user/policies.html"
version: "development, not released"
status: "current"
---

<a id="policies-explained"></a>

# Policies explained

A [policy](../glossary.md#policy) is a short text that says which [paths](../glossary.md#path) may be used, and how. Each [token](tokens.md) carries the names of one or more policies. What no policy allows is refused.

> Warning: **Administration needs a [root token](../glossary.md#root-token) or an account with a [built-in role](../install/administrator-report.md#the-built-in-roles).** You cannot write a policy that passes such rights on to somebody else: see [what a policy cannot allow](#what-a-policy-cannot-allow). This page uses a root token.

Storing secrets does not work yet. The examples with `secret/` show how a policy for them is written.

<a id="what-a-policy-looks-like"></a>

## Policies explained: What a policy looks like

This policy is for a program that writes reports. The pages of this guide call it `report-reader`:

```
# Read everything below secret/report/.
path "secret/report/*" {
  capabilities = ["read"]
}

# See the names of the entries there.
path "secret/report/" {
  capabilities = ["list"]
}

# But never this one.
path "secret/report/salaries" {
  capabilities = ["deny"]
}
```

The name is not part of the text. You give it when you [write the policy](#write-a-policy).

Each part names a path and the [capabilities](../glossary.md#capability), which are the actions that are allowed on it. Everything after `#` is a note for people.

| Capability | Allows |
| --- | --- |
| `read` | Read an entry |
| `list` | See the names of the entries below a path |
| `create` | Write an entry that does not exist yet |
| `update` | Change an entry that exists, or start an action |
| `patch` | Change a part of an entry |
| `delete` | Delete an entry |
| `deny` | Nothing at all. It wins over every other capability on the same path. |
| `sudo` | Sensitive actions. You cannot give it in a policy of your own; some [roles](#roles-for-administrators) have it. |

The words `recover` and `subscribe` are also accepted, but nothing uses them yet.

<a id="how-paths-are-written"></a>

## Policies explained: How paths are written

A path has no slash at the beginning. There are three ways to write one:

| Written | Fits | Does not fit |
| --- | --- | --- |
| `secret/report/may` | only `secret/report/may` | everything else |
| `secret/report/*` | everything that begins with `secret/report/` | `secret/report` itself |
| `secret/+/config` | `secret/app1/config`, `secret/app2/config` | `secret/app1/old/config` |

- `*` may stand only at the end. It stands for any text, also over several levels.
- `+` stands for exactly one level. It must be the whole part between two slashes.
- Capital and small letters are different.

<a id="how-sealward-decides"></a>

## Policies explained: How Sealward decides

1. Sealward collects the policies of the token.
2. It looks for the path in them that fits **most exactly**. A path without `*` and `+` always wins. Otherwise the one whose first `*` or `+` comes later wins.
3. **Only this one counts.** If it stands in several policies, their capabilities are added together. If one of them says `deny`, the answer is no.
4. If the capability that is needed is there, the request goes on. If not, or if no path fits, the answer is 403 and `permission denied`.

There is one exception: people can [change their own password](sign-in.md#change-your-own-password) although no path fits. A policy with `deny` on that path switches this off. So does a `deny` on a path with a placeholder for the person (a word that begins with `identity`, in double curly brackets), in any policy of that person: Sealward cannot fill in such a path yet, so it goes the safe way.

<a id="three-things-that-surprise-people"></a>

### Policies explained: Three things that surprise people

- **A more exact path replaces a wider one, it does not add to it.** If one policy allows `read` and `update` on `secret/*`, and another allows only `read` on `secret/report/*`, then nobody with both can change anything below `secret/report/`.
- **Listing needs a slash at the end.** To see the names in `secret/report`, allow `list` on `secret/report/`, or on `secret/*`.
- **A policy that does not exist gives nothing, and there is no warning.** If you write its name wrongly when you make a token, the token works, but may do less than you expect.

<a id="which-capability-does-a-request-need"></a>

## Policies explained: Which capability does a request need?

| Request | Needs |
| --- | --- |
| GET | `read` |
| GET with `?list=true`, or the method LIST | `list` |
| POST or PUT | `update`; for a new entry in a store of secrets `create` |
| PATCH | `patch` |
| DELETE | `delete` |

Actions, such as making or ending a token, are POST requests and need `update`.

<a id="the-policies-that-are-always-there"></a>

## Policies explained: The policies that are always there

| Name | What it allows |
| --- | --- |
| `default` | A token may look at itself, renew itself, end itself, and ask what it may do. Every token gets it, unless it was made without it. You can take rights away from it, but not add any or delete it. |
| `root` | Everything. Only root tokens have it. It cannot be changed or deleted. |
| `default-ceiling` | Nothing. It is there for the use of Sealward itself. Leave it as it is: you are not stopped if you change it. |

Two more exist, but do not appear in the list of names: `response-wrapping` and `diag-metrics`. You cannot write a policy with one of these names.

<a id="roles-for-administrators"></a>

## Policies explained: Roles for administrators

A person who [signs in](sign-in.md) can have one of these fixed roles. A **security administrator** (`sealward-security-admin`) locks accounts, ends tokens and can seal the server. An **administrator** (`sealward-admin`) switches sign-in methods and places for secrets on and off. An **application owner** (`sealward-app-owner`) writes ordinary policies and makes accounts for others, but can pass on only what the owner’s own policies allow. An **auditor** (`sealward-auditor`) only reads the settings. The first two and the auditor can also read the [administrator report](../install/administrator-report.md), which shows who has a role. Only a root token can give or take a role, and nobody can change what a role allows. See the [table of the roles](../install/administrator-report.md#the-built-in-roles).

<a id="write-a-policy"></a>

## Policies explained: Write a policy

This page shows it with a root token. An application owner can do it too, with the own token.

You need a root token in the file `token-header.txt`: see [send your token safely](tokens.md#send-your-token-safely). The [audit log](../install/audit-device.md) must be on.

1. Write the policy to a file. Take the text of [the policy above](#what-a-policy-looks-like) and save it as `report-reader.txt`.

2. Put it into a JSON file, because Sealward takes JSON. The program `jq` does this for you:

   ```
   jq -Rs '{policy: .}' report-reader.txt > report-reader.json
   ```

3. Send it. The last part of the address is the name of the policy:

   ```
   curl --cacert ca.pem -i -H @token-header.txt \
     --data @report-reader.json \
     https://sealward.example.com:8200/v1/sys/policies/acl/report-reader
   ```

The code 204 means that it is stored. The code 200 means the same, but the answer has a warning that you should read.

> Warning: **A policy with this name is replaced without a question.** The new text counts at once for all tokens that carry the name, not only for new ones. Read the old text first, and keep a copy.

A policy name is always changed to small letters. It may have no slash, and no invisible or control characters.

<a id="check"></a>

### Policies explained: Check

Read it back:

```
curl --cacert ca.pem -H @token-header.txt \
  https://sealward.example.com:8200/v1/sys/policies/acl/report-reader
```

All names:

```
curl --cacert ca.pem -H @token-header.txt \
  "https://sealward.example.com:8200/v1/sys/policies/acl?list=true"
```

You can now [make a token](tokens.md#make-a-token-for-a-task) with this policy.

<a id="a-policy-for-making-tokens"></a>

### Policies explained: A policy for making tokens

This policy lets a token make further tokens. Write it in the same way, for example with the name `token-helper`:

```
path "auth/token/create" {
  capabilities = ["update"]
}
```

Such a token can pass on only the policies that it has itself, and the tokens that it makes end together with it. So give it also the policies that the new tokens need.

<a id="test-what-a-token-may-do"></a>

## Policies explained: Test what a token may do

A token can ask for itself. Write the questions to a file `paths.json`:

```
{ "paths": ["secret/report/may", "secret/report/salaries", "auth/token/create"] }
```

Then send it with the token that you want to test. Put that token into a file of its own, here `test-token-header.txt`, made in the same way as `token-header.txt`. With the root token the answer would always be `["root"]` and prove nothing.

```
curl --cacert ca.pem -H @test-token-header.txt --data @paths.json \
  https://sealward.example.com:8200/v1/sys/capabilities-self
```

The answer has a list of capabilities for each path. `["deny"]` means nothing is allowed there, and `["root"]` means that it is a root token. For the path of the own password, `auth/userpass/users/NAME/password`, the answer is `["deny"]` also when the person [can change it](sign-in.md#change-your-own-password).

<a id="delete-a-policy"></a>

## Policies explained: Delete a policy

> Warning: Tokens that carry the name lose these rights at once. Sealward does not ask, and keeps no copy.

```
curl --cacert ca.pem -i -H @token-header.txt --request DELETE \
  https://sealward.example.com:8200/v1/sys/policies/acl/report-reader
```

The code 204 means that the policy is not there any more. You get the same code if there was none.

<a id="what-a-policy-cannot-allow"></a>

## Policies explained: What a policy cannot allow

Rights that could be used to take over Sealward need the agreement of a second person. That step is not built yet, so Sealward refuses to store a policy that would give them, even if a root token asks. This concerns

- the capability `sudo`,
- every path that begins with `sys/` or `identity/`, or that could stand for one, such as `*` or `+/config`,
- paths below `auth/` that end with `*`, that have a `+` after the second part, such as `auth/ldap/login/+`, or that hold one of the parts `role`, `roles`, `users`, `groups`, `certs`, `config` or `map` there.

So `auth/token/create` is allowed, but `auth/*` and `auth/token/*` are not. Name each path. A part that only says `deny` is always allowed.

<a id="if-a-policy-is-refused"></a>

## Policies explained: If a policy is refused

The code is 400, nothing was stored, and the text says why. For a mistake in the policy itself, the text begins with `failed to parse policy:` and names the path or the line, for example:

```
failed to parse policy: path "secret/report/*": invalid capability "raed"
```

Look for these words in it:

| The text holds | What to do |
| --- | --- |
| begins with `changing an administrative policy needs an approval` | See the section above. |
| `invalid capability` | Look for a spelling mistake in the capabilities. |
| `'*' is only a wildcard at the end` | Use `+` for one level, or end the path at the `*`. |
| `'+' is only a wildcard as a whole segment` | Write `+` alone between two slashes. |
| `invalid use of wildcards ('+*' is forbidden)` | Write `+/*`. |
| `invalid key` | A name in the policy is not known. Look for a spelling mistake. |
| `'policy' parameter not supplied or empty` | The JSON has no part `policy`. |
| `cannot update "root" policy` | Choose another name. |
| `cannot delete "default" policy` | This policy stays. |

<a id="limits"></a>

## Policies explained: Limits

A policy can be up to 1 MiB large. There can be about 4000 policies.
