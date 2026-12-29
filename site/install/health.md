---
title: "Is the server healthy?"
guide: "Installation guide"
page: "install/health.html"
version: "development, not released"
status: "current"
---

<a id="is-the-server-healthy"></a>

# Is the server healthy?

This page shows how to ask a [node](../glossary.md#node) for its state, what the answers mean, and how to connect a monitoring system or a load balancer. You need no [token](../glossary.md#token) for any of it.

The answers say whether a node works, not whether it is well protected. For that, [read the administrator report](administrator-report.md).

<a id="ask-a-node"></a>

## Is the server healthy?: Ask a node

You need the address of the `api` [listener](../glossary.md#listener) and the certificate of the authority that signed the node’s certificate.

```
curl --cacert ca.pem -i https://sealward.example.com:8200/v1/sys/health
```

The first line of the answer holds a number, the status code. It is the quickest way to know the state:

| Code | State | What to do |
| --- | --- | --- |
| 200 | The node is unsealed and [active](../glossary.md#active-node). It answers requests. | Nothing. |
| 429 | The node is unsealed and on [standby](../glossary.md#standby-node). | Nothing. Send requests to the active node. |
| 474 | The node is on standby and has no good connection to the active node. | Check the active node, the storage and the network. |
| 501 | The cluster is not set up yet. | Do the [first setup](first-setup.md). If it was set up before, do **not** do that: look at the [messages of the node](service.md#check) and check the storage. |
| 503 | The node is not ready: it is [sealed](../glossary.md#seal), or it has just started. | See [below](#when-the-answer-is-503). |

No answer at all means that the node does not run, or that the network, the address or the certificate is wrong.

<a id="what-the-answer-holds"></a>

## Is the server healthy?: What the answer holds

The rest of the answer is JSON. A healthy active node answers like this:

```
{
  "initialized": true,
  "sealed": false,
  "standby": false,
  "performance_standby": false,
  "replication_performance_mode": "disabled",
  "replication_dr_mode": "disabled",
  "server_time_utc": 1767225600,
  "version": "0.0.0",
  "enterprise": false,
  "cluster_name": "example",
  "echo_duration_ms": 0,
  "clock_skew_ms": 0,
  "removed_from_cluster": false
}
```

The useful parts:

| Name | Meaning |
| --- | --- |
| `initialized` | The first setup is done. |
| `sealed` | The node is locked. |
| `standby` | The node is on standby. |
| `server_time_utc` | The clock of the node, in seconds since 1 January 1970. |
| `version` | The version of the program. |
| `cluster_name` | The name of the cluster from the configuration file. It is left out if there is none. |
| `ha_connection_healthy` | Only on standby: whether the connection to the active node is good. |

The other parts are for programs that expect them. They always have the values shown here.

<a id="when-the-answer-is-503"></a>

## Is the server healthy?: When the answer is 503

Look at `sealed` in the answer.

- **`"sealed": true`:** the node is locked, or it is still starting. A node is locked after every start, unless it has a [key file](../glossary.md#key-file). If `initialized` is `true`, its key holders must [unseal it](unseal-seal.md#unseal-a-node).
- **`"sealed": false`:** the node is unsealed, but not ready to serve. This is normal for a short time after an unseal. If it stays so, look at the messages that the node prints, and check that it can reach the storage. A new node, or one that lost its state folder, stays so until an active node has answered it: see [when a node is new](new-node.md).

**After a [restore of the storage](restore-storage.md)** a node also answers 503 while it ends the old tokens. Its messages then say `restore clean-up running`. When this is done, the node is healthy again, although the sign-in stays closed until an administrator has [checked the accounts](restore-storage.md#7-open-the-sign-in). So a healthy answer does not mean that people can sign in.

The next question tells you more about the seal.

<a id="ask-about-the-seal"></a>

## Is the server healthy?: Ask about the seal

```
curl --cacert ca.pem https://sealward.example.com:8200/v1/sys/seal-status
```

This works in every state of the node. The useful parts of the answer:

| Name | Meaning |
| --- | --- |
| `type` | The kind of seal. |
| `initialized` | The first setup is done. |
| `sealed` | The node is locked. |
| `t` | The [threshold](../glossary.md#threshold): how many shares are needed. |
| `n` | How many shares there are. |
| `progress` | How many shares have been entered in the unseal that is going on. |
| `version`, `build_date` | The version of the program. |
| `cluster_id` | The number that Sealward gave to the cluster at the first setup. All nodes of a cluster show the same. |

<a id="which-node-is-active"></a>

## Is the server healthy?: Which node is active?

Ask each node:

```
curl --cacert ca.pem https://sealward.example.com:8200/v1/sys/leader
```

The node that answers `"is_self": true` is the active one. The part `leader_address` is always empty in this version, so a standby node cannot tell you where the active node is.

<a id="connect-a-load-balancer"></a>

## Is the server healthy?: Connect a load balancer

In this version a standby node does not pass requests on. It answers them with 503 and `request forwarding is not available`. So the load balancer must send every request to the active node:

1. Let it ask every node for `/v1/sys/health` every few seconds, over TLS.
2. Let it treat only the code 200 as good.
3. Let it take every other code, and no answer, as “send nothing here”.

Do not add `standbyok` (see below) for this purpose. Standby nodes would then get requests that they cannot answer.

<a id="connect-a-monitoring-system"></a>

## Is the server healthy?: Connect a monitoring system

Some systems take every code other than 200 for a failure. You can choose other codes in the question. This one gives 200 for the active node and for a healthy standby node:

```
https://sealward.example.com:8200/v1/sys/health?standbyok=true
```

| Add this | It sets |
| --- | --- |
| `standbyok=true` | A healthy standby node answers 200 |
| `activecode=` | The code for active |
| `standbycode=` | The code for standby |
| `haunhealthycode=` | The code for standby without a good connection |
| `sealedcode=` | The code for sealed |
| `uninitcode=` | The code for not set up |

After `=` comes a number from 200 to 599. Any other value is answered with 400.

Raise an alarm when

- a node gives no answer,
- a node answers 503 for longer than a restart and an unseal take,
- no node of the cluster answers 200.

Too many questions from one address are answered with 429, just as standby is. The answer to too many questions also has a `Retry-After` header and the text `too many requests; try again later`. The limit is 100 a second from one address, so normal monitoring does not reach it.
