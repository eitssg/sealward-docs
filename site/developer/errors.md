---
title: "Errors and trying again"
guide: "Developer guide"
page: "developer/errors.html"
version: "development, not released"
status: "current"
---

<a id="errors-and-trying-again"></a>

# Errors and trying again

This page tells your program what an error means, when it may send a request again, and when it must not.

<a id="what-an-error-looks-like"></a>

## Errors and trying again: What an error looks like

An error has a code from 400 to 599 and a body with one or more texts:

```
{"errors":["permission denied"]}
```

Decide by the **code** first. Use the text for people and logs, and only where this page says so to tell two cases apart.

<a id="the-short-version"></a>

## Errors and trying again: The short version

| Code | Meaning | Send it again? |
| --- | --- | --- |
| 400 | The request is wrong. | No. Correct it. |
| 403 | Not allowed, or the token is not good. | No. Get a new token or ask your administrator. |
| 404 | There is nothing at this path. | No |
| 405 | The path does not have this method, or no path has it. | No |
| 408 | The body came too slowly. | Yes |
| 412 | A header asks for something that is not built yet. | No. Leave out `X-Vault-Index`. |
| 413, 414, 431 | The body, the address or a header is too large. | No. Make it smaller. |
| 415 | The body is compressed. | No. Send it as it is. |
| 429 | Too many requests. | Yes, after the time in `Retry-After` |
| 500 | An error in the server, or an answer that could not be recorded. | Careful: see [below](#code-500) |
| 501 | The function is not built yet. | No |
| 503 | The server cannot do it now. | Yes, after a pause. For a write, see [below](#writes-with-an-unknown-result). |
| No answer | The connection was closed or the time was over. | Reads: yes. Writes: see [below](#writes-with-an-unknown-result). |

<a id="how-to-try-again"></a>

## Errors and trying again: How to try again

1. If the answer has the header `Retry-After`, wait at least that many seconds.
2. If not, a good start is half a second. Double the time after each failure, up to about 30 seconds.
3. Add a random part to each pause. If many programs wait for exactly the same time, they all come back at once.
4. Give up after a limit that suits your program, and tell a person.

Never try again in a loop without a pause.

<a id="code-403"></a>

## Errors and trying again: Code 403

The text is nearly always `permission denied`. It does not say which of these is true:

- there was no token in the request,
- the token is unknown, was mistyped, has ended or was revoked,
- no policy of the token allows this path with this method,
- there is nothing at this path, and the token may not know that.

To find the cause, ask for `/v1/auth/token/lookup-self` with the same token. If the answer is 200, the token is good and a [policy](../user/policies.md) is missing. If it is 403 too, the token has most likely ended.

> Warning: **Do not repeat a request that got 403.** Requests with a token that is not good are counted. After about 50 at once from one address, or more than 10 a second for a longer time, that address gets 429 for a while. Other programs behind the same address are then slowed down as well when their tokens are not good.

One other text can come with 403: `this route is not served on this listener`. The request went to the wrong [listener](../glossary.md#listener).

<a id="code-429"></a>

## Errors and trying again: Code 429

| Text | Meaning |
| --- | --- |
| `too many requests; try again later` | Too many requests without a good token from your address, or too many at the same time |
| `rate limit quota exceeded` | Too many changes in a short time |

There is a `Retry-After` header. Wait that long.

The health check uses 429 with a different meaning: the node is on standby. See [Is the server healthy?](../install/health.md)

<a id="code-503"></a>

## Errors and trying again: Code 503

In most cases nothing was done. Where that is not certain, the table says so.

| Text | Meaning | What helps |
| --- | --- | --- |
| `Vault is sealed` | The node is locked, or it is still starting. | Wait a few seconds. If it stays so, key holders must unseal it. |
| `Vault is not initialized` | The cluster is not set up. | The first setup |
| `Vault is not ready`, `not ready, retry` | The node has just started or is catching up. | Wait a few seconds |
| `Restore clean-up running. Tokens from before the restore do not work. Sign in again when the clean-up is done.` | The storage was [restored from a backup](../install/restore-storage.md). Your old token has ended or is ending. | Wait. Then you need a new token. |
| `Sign-in is closed after a restore until an administrator has checked the accounts. Your password was not looked at.` | The clean-up after a restore is done, but nobody can sign in yet. | Trying again soon does not help. Wait until the administrator has [opened the sign-in](../install/restore-storage.md#7-open-the-sign-in). |
| `request forwarding is not available` | This is a [standby node](../glossary.md#standby-node). | Send the request to the active node |
| `server is busy` | Too much work at the moment | Wait for the time in `Retry-After` |
| `request took too long` | The time for the request was over. | For a write, treat the result as [unknown](#writes-with-an-unknown-result) |
| `storage unavailable` | The storage does not answer. | Wait. For a write, read first to be sure. Tell the administrator if it lasts. |
| `audit system internal error` | The request could not be recorded, so it was not done. | Wait for the time in `Retry-After`. If it lasts, the administrator must look at the [audit log](../install/audit-device.md). |
| `mount changed, retry` | This part of the server was being changed. | Try again |
| `mount unavailable` | This part of the server has failed. | Tell the administrator |
| **`outcome unknown: the write may have been stored; read before you retry`** | **The write may have been done.** | See [below](#writes-with-an-unknown-result) |

The word “Vault” in some texts is a fixed part of the interface. It means Sealward.

<a id="code-500"></a>

## Errors and trying again: Code 500

| Text | Meaning | What to do |
| --- | --- | --- |
| `audit system internal error` | **The request was done,** but the answer could not be recorded, so Sealward does not show it. | Do not simply send a write again. Read first what the state is. |
| `internal error` | An error in the server | For a write, read first. Tell the administrator if it happens again. |

The same text `audit system internal error` comes with 503 and with 500. Only the code tells you whether the request was done:

- **503:** it was not done. You may send it again.
- **500:** it was done.

If you made a token and got 500, the token exists, but you cannot see it. Make another one. The first ends by itself when its time is over, which is one more reason to choose short times.

<a id="writes-with-an-unknown-result"></a>

## Errors and trying again: Writes with an unknown result

After some errors nobody can say whether a write was done:

- your program got no answer,
- code 503 with the text `outcome unknown: the write may have been stored; read before you retry`,
- code 503 with the text `request took too long`,
- code 500.

Do this:

1. Read the thing that you wanted to change.
2. If it is as you want it, you are done.
3. If not, write again.

Some requests can be sent again without reading first, because doing them twice has the same result as doing them once: reading, writing a policy with the same text, deleting a policy, and ending a token. If you end a token twice, the second answer is an error or a warning, but the token is ended.

Making a token is different. Each request makes a new one.

<a id="code-400"></a>

## Errors and trying again: Code 400

The text says what is wrong with the request. Common ones:

| Text | Meaning |
| --- | --- |
| `bad request` | The address, a header or the form of the request is not allowed. Look for `..` or `%2F` in the path, or two different tokens in the headers. |
| `duplicate parameter in query string` | A name stands twice after `?` in the address. |
| `error parsing JSON` | The body is not good JSON. |
| `response wrapping is not available yet; the request was not served` | Leave out the header `X-Vault-Wrap-TTL`. |
| `the namespace header is repeated` | Leave out the header `X-Vault-Namespace`. |

Texts about tokens are on the page [tokens explained](../user/tokens.md#make-a-token-for-a-task), those about policies on the page [policies explained](../user/policies.md#if-a-policy-is-refused).

<a id="tell-the-administrator"></a>

## Errors and trying again: Tell the administrator

When you report an error, give the time, the path, the code, the text, and the `request_id` if there was one. Never send your token.
