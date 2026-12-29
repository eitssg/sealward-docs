---
title: "How requests work"
guide: "Developer guide"
page: "developer/requests.html"
version: "development, not released"
status: "current"
---

<a id="how-requests-work"></a>

# How requests work

A program talks to Sealward over HTTPS. It sends a request with a [token](../glossary.md#token), and gets JSON back. This page explains the parts that all requests have in common. The page [errors and trying again](errors.md) explains what to do when something goes wrong.

Reading secrets and signing in an application do not work yet. Pages about them are coming in this guide. What is written here is true for all requests, so you can already build on it.

<a id="a-first-request"></a>

## How requests work: A first request

```
curl --cacert ca.pem -H @token-header.txt \
  https://sealward.example.com:8200/v1/auth/token/lookup-self
```

The file `token-header.txt` holds the token in one line. [Send your token safely](../user/tokens.md#send-your-token-safely) shows how to make it.

<a id="the-address"></a>

## How requests work: The address

```
https://sealward.example.com:8200/v1/auth/token/lookup-self
        host and port            |  path
```

- Every path begins with `/v1/`. Without it the answer is 404 and `unsupported path`.
- Send requests to the `api` [listener](../glossary.md#listener). A few paths, such as the one that seals a node, are only on the `admin` listener. On the wrong one you get 403 and `this route is not served on this listener`.
- Send requests to the [active node](../glossary.md#active-node). A [standby node](../glossary.md#standby-node) does not pass them on in this version. Your administrator normally gives you the address of a load balancer that knows which node is active.
- Always check the certificate of the server. Give your HTTP library the certificate of your authority. Never switch the check off: a stranger could then read your token.

Do not use `..` as a part of a path, and do not write a slash as `%2F`. Such requests are refused with 400. A double slash `//` and a part that is only `.` are removed before Sealward looks at the path. Do not rely on them.

<a id="methods"></a>

## How requests work: Methods

| Method | What it does |
| --- | --- |
| GET | Read |
| LIST, or GET with `?list=true` | List the names below a path |
| POST or PUT | Write, or start an action. Both mean the same. |
| PATCH | Change a part |
| DELETE | Delete |
| HEAD | Like GET, without a body. Use it only for the health check, `/v1/sys/health`. Other paths answer 405. |

LIST is not a method that every HTTP library knows. Use `?list=true` if yours does not.

A method that a path does not have is answered with 405 and `unsupported operation`. If the token may not use the path at all, the answer is 403 instead.

<a id="headers-to-send"></a>

## How requests work: Headers to send

| Header | When |
| --- | --- |
| `X-Vault-Token: YOUR-TOKEN` | With every request that needs a token. `Authorization: Bearer YOUR-TOKEN` works as well. Use one of the two. Two different tokens are refused with 400. |
| `Content-Type: application/json` | With a body |

Keep the token in the header. Never put it into the address: addresses end up in many logs.

Some headers of the interface belong to parts that are not built yet:

- `X-Vault-Wrap-TTL` is refused with 400.
- `X-Vault-Namespace` with a name other than `root` is refused with 403 on most paths.
- `X-Vault-Index` is refused with 412 on most paths.

Leave them out.

<a id="the-body"></a>

## How requests work: The body

The body is one JSON object:

```
{ "increment": "30m" }
```

- Lengths of time are whole seconds, `3600`, or a text such as `"30m"`, `"8h"`.
- Do not compress the body. A `Content-Encoding` is refused with 415.
- A name that stands twice in the address, `?list=true&list=true`, is refused with 400.

<a id="the-answer"></a>

## How requests work: The answer

A successful answer has one of these codes:

| Code | Meaning |
| --- | --- |
| 200 | Done. The body holds the answer. |
| 202 | Accepted. The work goes on in the background. |
| 204 | Done. There is no body. |

Do not test for 200 only. A write that has nothing to say answers with 204, and the same write answers with 200 when it has a warning.

Most answers with a body have the same form:

```
{
  "request_id": "00000000-0000-0000-0000-000000000000",
  "lease_id": "",
  "renewable": false,
  "lease_duration": 0,
  "data": { "keys": ["default", "default-ceiling", "root"] },
  "wrap_info": null,
  "warnings": null,
  "auth": null,
  "mount_type": "system"
}
```

| Name | Meaning |
| --- | --- |
| `request_id` | The number of this request. Write it into your own log: an administrator can find the request with it in the audit log. |
| `data` | What you asked for |
| `auth` | A new or renewed token, or `null` |
| `warnings` | A list of texts, or `null`. Write them to your log and read them. |
| `lease_id`, `renewable`, `lease_duration` | About a [lease](../glossary.md#lease), if the answer has one |
| `mount_type` | The kind of the part that answered |
| `wrap_info` | Always `null` in this version |

Some paths about the state of a node answer in a form of their own, without these names. [Is the server healthy?](../install/health.md) shows them.

When you get a token, it is in `auth`:

| Name | Meaning |
| --- | --- |
| `client_token` | The token |
| `accessor` | Its [accessor](../glossary.md#accessor) |
| `lease_duration` | How many seconds it lasts |
| `renewable` | Whether it can be renewed |
| `policies` | The names of its policies |
| `token_type` | `service` or `batch` |

Ignore names that you do not know. Later versions may add some.

No answer may be kept in a cache. Each one says so with `Cache-Control: no-store`.

<a id="limits"></a>

## How requests work: Limits

These are the normal values. An administrator can lower most of them.

| What | Limit | Answer if you go over it |
| --- | --- | --- |
| The address with its question part | 8192 bytes | 414 |
| The header with the token | 8192 bytes | 431 |
| All headers together | 16384 bytes, 100 headers | 431 or 400 |
| The parts after `?` | 100 | 400 |
| The body | 32 MiB | 413 |
| The body of a request that ends tokens or leases, or that seals a node or makes it hand over its active role | 1 MiB | 413 |
| Levels in the JSON | 127 | 400 |
| One text in the JSON | 1048576 bytes | 400 |
| Members of one object, or entries of one list | 10000 | 400 |
| Time to send the body | 30 seconds | 408 |
| Speed of the body | at least 1024 bytes a second, measured over 10 seconds | 408 |
| Time for a whole request | 90 seconds | 503 |
| Connections from one address | 128 on an `api` listener, 8 on `admin`, 4 on `diag` | The connection is closed |

So a body that stops on its way is refused after about 10 seconds, not only after 30. Prepare the whole body before you begin to send it.

A connection without a request is closed after 10 seconds. So your program must be ready to open a new one. Most HTTP libraries do this by themselves.

<a id="good-habits"></a>

## How requests work: Good habits

- Set a time limit for each request in your program, so that it does not wait for ever.
- Renew the token long before it ends: see [get more time](../user/tokens.md#get-more-time).
- End the token when your program stops, if it no longer needs it.
- Do not write tokens, bodies or answers into logs.
