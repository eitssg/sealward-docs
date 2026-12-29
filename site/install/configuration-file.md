---
title: "The configuration file"
guide: "Installation guide"
page: "install/configuration-file.html"
version: "development, not released"
status: "current"
---

<a id="the-configuration-file"></a>

# The configuration file

A [node](../glossary.md#node) reads one text file when it starts. The file says where the storage is, at which addresses the node answers, and how it is unsealed. This page shows a small file that you can start from, how to check it, and then every setting.

Before you begin, [prepare the computer](prepare-computer.md), [make the certificates](certificates.md) and [prepare the storage](prepare-storage.md).

<a id="a-small-file-to-start-from"></a>

## The configuration file: A small file to start from

First make an empty file that already belongs to the service account and is closed to everybody else. Then open it with `sudoedit`, which keeps the owner:

```
sudo test ! -e /etc/sealward/sealward.conf &&
sudo install -m 0600 -o sealward -g sealward /dev/null \
  /etc/sealward/sealward.conf
sudoedit /etc/sealward/sealward.conf
```

The first line makes sure that a file that is already there is not emptied. Write this into the file, with your own names, addresses and paths:

```
cluster_name = "example"

# Lets the holders of recovery shares make a new root token.
enable_unauthenticated_access = ["generate-root"]

# For applications and users.
listener "tcp" {
  purpose       = "api"
  address       = "192.0.2.10:8200"
  tls_cert_file = "/etc/sealward/server.crt"
  tls_key_file  = "/etc/sealward/server.key"

  # Shares for an unseal are accepted only from this computer itself.
  unseal_allowed_sources = ["127.0.0.1/32", "::1/128"]
}

# For the administrator. Only the service account on this computer reaches it.
listener "unix" {
  purpose = "admin"
  address = "/run/sealward/admin.sock"
}

# For the key holders, who unseal the node on this computer.
listener "tcp" {
  purpose       = "api"
  address       = "127.0.0.1:8210"
  tls_cert_file = "/etc/sealward/server.crt"
  tls_key_file  = "/etc/sealward/server.key"

  unseal_allowed_sources = ["127.0.0.1/32", "::1/128"]
}

storage "etcd" {
  endpoints   = ["https://storage.example.com:2379"]
  server_name = "storage.example.com"
  ca_file     = "/etc/sealward/storage-ca.pem"
  cert_file   = "/etc/sealward/storage.crt"
  key_file    = "/etc/sealward/storage.key"
}

seal "shamir" {}
```

What the parts mean:

- **listener** is an address at which the node answers. You need one for `api` and one for `admin`. The second `api` listener, on `127.0.0.1`, can be reached only from this computer. With it, [key holders can unseal the node](unseal-seal.md#unseal-a-node) with a normal login. Its certificate must also hold the address `127.0.0.1`, as in [make the certificates](certificates.md#6-make-the-authority-and-the-certificate-for-users).
- **unseal_allowed_sources** says from where shares are accepted. Keep it in both `api` listeners; see [from where shares are accepted](#from-where-shares-are-accepted).
- **storage** is the etcd database that keeps the encrypted data.
- **seal** says how the node is unlocked after a start. `shamir` is the normal way: several [key holders](../glossary.md#key-holder) each bring a [share](../glossary.md#share).

Keep this file, the keys and the certificates in `/etc/sealward`, and nothing else there. The [audit log](audit-device.md#1-make-a-folder-on-every-node) must not lie in the same folder or in a folder below it.

What you do not write has a safe normal value. Change a setting only when you have a reason.

<a id="protect-the-file"></a>

## The configuration file: Protect the file

The node refuses a configuration file that others could read or change. The file must

- belong to the [service account](requirements.md#linux-and-a-user-account),
- have the mode `0600` or `0400`,
- be a real file, not a link,
- be at most 1 MiB large.

If you made the file as shown above, this is already so. If you saved it in another way, it probably belongs to `root`, and the node says `the configuration file is not owned by the service account`. Then do this, for a service account with the name `sealward`:

```
sudo chown sealward /etc/sealward/sealward.conf
sudo chmod 0600 /etc/sealward/sealward.conf
```

Do the same for the certificate and key files. The file holds no password and no key, only the places of the files that do.

<a id="check-the-file"></a>

## The configuration file: Check the file

The server program is called `vault-bin`. It can check the file without starting a node. Run it as the service account:

```
sudo -u sealward vault-bin check-config /etc/sealward/sealward.conf
```

If the file is good, it prints:

```
configuration ok
```

If not, it prints one line that begins with `sealward:` and says what is wrong, and for a mistake in the text also where:

```
sealward: unknown or unsupported setting (line 3, column 1)
```

> Warning: **`configuration ok` is about the file only.** The check does not open the certificates, the storage or the state folder, and it does not look at the memory of the computer. The node checks these when it starts. The check also does not see that a [safety setting has changed](#settings-that-must-stay-the-same) since the first setup.

When the file is good, go on with [run Sealward as a service](service.md).

<a id="change-a-setting-later"></a>

## The configuration file: Change a setting later

A node reads the file only when it starts. To change a setting, or to use a new certificate, edit the file, check it, and [restart the node](stop-restart.md). A restarted node is sealed until it is unsealed again.

<a id="how-the-file-is-written"></a>

## The configuration file: How the file is written

- One setting on a line: `name = value`.
- A group of settings stands between `{` and `}`, with its kind and type before it: `listener "tcp" { ... }`.
- Text stands between double quotes. Numbers, `true` and `false` do not. A list stands between `[` and `]`.
- Everything after `#` or `//` on a line is a comment, and so is everything between `/*` and `*/`.
- Each name may appear once in its group.
- Variables and calculations are not possible.

A name that the node does not know is an error, not a warning. So a spelling mistake can never switch a protection off without your noticing.

<a id="settings-at-the-top-of-the-file"></a>

## The configuration file: Settings at the top of the file

| Setting | If you leave it out | What it does |
| --- | --- | --- |
| `cluster_name` | empty | A name for people. It is shown in the health answer. |
| `environment` | `production` | `test`, `staging` or `production`. It is recorded at the first setup and must stay the same. |
| `profile` | `hardened` | The set of safety rules. `dev` is for trying things out on one computer; see [below](#the-dev-profile). |
| `flags` | none | A list of [unsafe flags](#unsafe-flags). |
| `high_availability` | `true` | Keeps the port after each `api` port free for later use. |
| `state_dir` | `/var/lib/sealward/state` | The [state folder](requirements.md#two-folders). The path begins with `/`. It must be on a disk or volume that lasts. Do not change it later without need: with an empty folder the node [waits like a new one](new-node.md). |
| `runtime_dir` | `/run/sealward` | The run folder. |
| `product_prefix` | `rv/` | How the names of all data in the storage begin. It ends with `/`. Do not change it after the first setup: the node would not find its data. |
| `log_level` | `info` | How much the node prints: `trace`, `debug`, `info`, `warn` or `error`. |
| `enable_unauthenticated_access` | none | A list of ceremonies that can begin without a token, on the `admin` socket file only. List `generate-root` from the start; see [below](#a-way-back-to-a-root-token). Leave out `rekey`: to [replace recovery shares](replace-key-holder.md), a root token is the safer way and needs no restart. |
| `disable_mlock` | `false` | Works only in the `dev` profile. It turns off the locking of memory. |
| `bootstrap_log` | `/var/lib/sealward/bootstrap.log` | Only for finding a log of an early version. Leave it out. |

<a id="settings-that-must-stay-the-same"></a>

### The configuration file: Settings that must stay the same

`environment`, `profile` and those unsafe flags that matter for the setup are recorded at the first setup. If one of them differs later, the node cannot be unsealed:

- **With key holders:** the node starts, but the unseal is refused with the code 500 and `the posture of the configuration differs from the one recorded at init`. The node stays sealed. The answer does not say which setting it is; the messages that the node prints name it.
- **With a key file:** the node does not start. The line that it prints names the setting.

> Warning: **Compare these settings before you restart a node.** `check-config` does not see the difference, and the key holders would come for nothing.

<a id="a-way-back-to-a-root-token"></a>

### The configuration file: A way back to a root token

A [root token](../glossary.md#root-token) ends after one hour. When none is left, the holders of [recovery shares](../glossary.md#recovery-share) can make a new one together. For that, the node must let them begin without a token:

```
enable_unauthenticated_access = ["generate-root"]
```

This works only on the socket file of the `admin` listener, so it needs access to the computer, and enough recovery shares as well. Without this line, making a new root token needs a root token. You could still add the line later, but then you must restart the node, and it is locked until enough holders of unseal shares have unsealed it. If too few unseal keys are left, do not restart.

Leave `generate-root` in this list: it works without a token only on the server’s own socket, still needs enough recovery shares, and is your way back when no root token is left; only `rekey` must be removed after use.

The steps are on the page [make a new root token](new-root-token.md).

A program that runs as the service account could also begin such a step. So before a holder enters a share, the holder and the person who began compare the code of the step (the `nonce`) in another way, for example on the telephone.

<a id="sizes-and-memory"></a>

### The configuration file: Sizes and memory

| Setting | If you leave it out | Allowed | What it does |
| --- | --- | --- | --- |
| `cache_max_bytes` | 268435456 (256 MiB) | 1 MiB to 64 GiB | The most memory for the copy of the stored data. |
| `cache_max_entries` | 1000000 | 1000 to 100000000 | The most entries in that copy. |
| `token_index_max_entries` | 100000 | 1000 to 100000000 | How many tokens can exist at one time. No new tokens are made when 90% is reached. |
| `token_index_max_bytes` | 67108864 (64 MiB) | 1 MiB to 64 GiB | The most memory for the list of tokens. |
| `token_dead_set_max_entries` | 300000 | 1000 to 1000000000 | How many ended tokens the node remembers. |
| `sealed_log_max_bytes` | 16777216 (16 MiB) | 1 MiB to 256 MiB | The size of the [sealed-state log](../glossary.md#sealed-state-log). |

Sizes are written in bytes, as whole numbers.

In a container with a memory limit the node checks at the start that the copy fits. It needs twice the sum of `cache_max_bytes` and 100 bytes for each of `cache_max_entries`, and 128 MiB more. For a small container, for example with 256 MiB, these values fit:

```
cache_max_bytes             = 33554432
cache_max_entries           = 100000
token_index_max_entries     = 10000
token_index_max_bytes       = 8388608
token_dead_set_max_entries  = 30000
```

**Change these five settings together.** All tokens, also the ended ones that the node remembers, must fit into the copy. So if you make only the copy smaller, or only a token value much larger, the node refuses the file, and `check-config` does too. The line begins with `token_dead_set_max_entries is` and names the largest value that fits. If it says `at most 0`, lower `token_index_max_entries` and `token_index_max_bytes` as well.

<a id="audit-settings"></a>

### The configuration file: Audit settings

| Setting | If you leave it out | Allowed | What it does |
| --- | --- | --- | --- |
| `audit_flush_max_lag_ms` | 5000 | 1000 to 10000 | How many milliseconds an audit record may wait for the disk before the node refuses requests. |
| `audit_collector_gids` | none | up to 16 group numbers from 1000 | Groups that may be allowed to read an audit file. |

The page [switch on the audit log](audit-device.md) explains both.

<a id="the-storage"></a>

## The configuration file: The storage

There is exactly one group `storage "etcd"`.

| Setting | If you leave it out | What it does |
| --- | --- | --- |
| `endpoints` | required | A list of addresses. Each begins with `https://`. |
| `server_name` | required | The name that the certificate of the storage must have. |
| `ca_file` | required | The certificate of the authority that signed the certificate of the storage. |
| `cert_file` | required | The certificate of this node. |
| `key_file` | required | The private key of that certificate. |
| `connect_timeout_secs` | 5 | Seconds to wait for a connection, 1 to 3600. |
| `request_timeout_secs` | 10 | Seconds to wait for an answer, 1 to 3600. |

<a id="the-seal"></a>

## The configuration file: The seal

| Group | Setting | What it does |
| --- | --- | --- |
| `seal "shamir"` | none | The node is unsealed with shares. This is also what you get without a `seal` group. |
| `seal "keyfile"` | `key_file`, required | The node unseals itself with the key in this file. Only for test and staging systems. |

> Warning: **Choose the seal before the first setup.** A node refuses to start when the seal in the file is not the seal of the cluster. Do not use a key file for real secrets: whoever can read the file can open the data. Sealward refuses it for a cluster whose `environment` is `production`.

<a id="the-listeners"></a>

## The configuration file: The listeners

Each `listener` group is `"tcp"`, for a network address, or `"unix"`, for a socket file on the computer.

| Setting | For | If you leave it out | What it does |
| --- | --- | --- | --- |
| `purpose` | both | required | `api` for applications and users, `admin` for the people who run Sealward, `diag` for measurements. |
| `address` | both | `127.0.0.1:8200` or `/run/vault.sock` | For `tcp` an IP address and a port, not a name. For `unix` the path of the socket file. |
| `socket_mode` | unix | `"0600"` | The file mode of the socket. Only the service account may have access. |
| `tls_cert_file`, `tls_key_file` | tcp | required | The certificate and its private key. |
| `tls_min_version`, `tls_max_version` | tcp | `tls12`, `tls13` | The oldest and the newest TLS version. Older ones than `tls12` are refused. |
| `tls_require_hybrid_key_exchange` | tcp | on for `admin` | Accept only connections that also resist future quantum computers. An `api` listener prefers them, but accepts others. |
| `tls_client_ca_file` | tcp | none | The authorities whose certificates callers may show. |
| `tls_require_and_verify_client_cert` | tcp | `false` | Every caller must show a certificate from one of these authorities. |
| `unseal_allowed_sources` | tcp | any address | A list of address ranges, such as `["192.0.2.0/24"]`, from which shares for an unseal are accepted. See [below](#from-where-shares-are-accepted). |
| `tls_disable` | tcp | `false` | Answers without encryption. See the warning. |

> Warning: **Do not use `tls_disable` where real secrets are.** Everything, also tokens, then travels in readable form. Sealward allows it only for addresses on the same computer, such as `127.0.0.1`.

Rules for the whole set:

- There is at least one `api` and one `admin` listener.
- No two listeners have the same address.
- An `admin` listener may not use `0.0.0.0`, which means “every address of this computer”. Name one address.
- A `diag` listener is always a `unix` listener.
- The port after an `api` port stays free: with `api` on 8200, no listener may use 8201.
- Only programs that run as the service account can connect to a `unix` listener.

<a id="from-where-shares-are-accepted"></a>

### The configuration file: From where shares are accepted

All shares that a node receives go into one common attempt, no matter at which listener they arrive. So without a limit, somebody on another computer could send wrong shares to port 8200 and spoil the attempt of your key holders on port 8210. They would learn nothing, but the node would stay locked.

Therefore write this line into **every** `api` listener, also into the one for applications:

```
unseal_allowed_sources = ["127.0.0.1/32", "::1/128"]
```

These are the two addresses with which a computer reaches itself. Shares from everywhere else are then refused before they are read. Applications and users notice nothing, because the line is only about shares for an unseal.

For the addresses in the list, the pause of up to an hour after several wrong shares does not apply. So a mistake of one key holder does not shut out the others.

> Warning: **Do not write this line into a listener that is reached through a proxy or a port forwarding on the node itself.** Requests from other computers then look as if they came from this computer. They would be accepted, and never be paused for wrong shares. Leave the line out on that listener only.
>
> Know what remains: shares from other computers still count on that listener, so somebody there can spoil the attempt of your key holders on this computer. It is better if no proxy runs on the node itself.

<a id="limits-for-requests"></a>

### The configuration file: Limits for requests

These belong into a `listener` group. The normal values suit nearly everybody.

| Setting | Normal value | Allowed |
| --- | --- | --- |
| `max_request_size` | 33554432 bytes (32 MiB) | not more |
| `max_request_duration` | 90 seconds | not more |
| `max_token_header_size` | 8192 bytes | not more |
| `http_write_timeout` | 60 seconds | any |
| `max_preauth_body` | 65536 bytes | up to 1048576 |
| `max_json_depth` | 127 | 8 to 127 |
| `max_json_string_value_length` | 1048576 | from 65536, not more |
| `max_json_object_entry_count` | 10000 | from 64, not more |
| `max_json_array_element_count` | 10000 | from 256, not more |
| `max_json_token` | 500000 | from 4096, not more |

`max_preauth_body` is for requests that need no token. “Not more” means that you can lower the value, but not raise it. The value 0 means the normal value.

<a id="limits-against-floods"></a>

### The configuration file: Limits against floods

Requests without a good token are counted, so that nobody can keep the node busy with them. One limit counts the requests of one caller address, the other those of all callers together.

| Settings | Counts | One address | All together |
| --- | --- | --- | --- |
| `preauth_status_rate`, `preauth_status_global_rate` | Questions about the state of the node | 100 a second | 2000 a second |
| `preauth_login_rate`, `preauth_login_global_rate` | Attempts to sign in | 10 a second | 500 a second |
| `preauth_unseal_api_rate`, `preauth_unseal_api_global_rate` | Shares for an unseal | 30 a minute | 120 a minute |
| `preauth_share_rate`, `preauth_share_global_rate` | Shares for a ceremony | 30 a minute | 300 a minute |
| `preauth_open_rate`, `preauth_open_global_rate` | Other requests without a token | 20 a second | 1000 a second |
| `preauth_authfail_rate`, `preauth_authfail_global_rate` | Requests with a token that is not good | 10 a second | 500 a second |

A value may be from 1 up to 100 times the normal value; `preauth_share_rate` may not be below 30. Be careful with low values: they can shut out your own users.

**Do not lower `preauth_status_rate` without need.** It counts the questions with which a monitoring system or a load balancer asks for the [health](health.md) of the node. The node keeps count of only so many addresses at a time, and with a lower value each address stays in that list longer. So strangers need fewer requests to fill the list, and then the questions of your own systems are refused with the code 429, although the node is healthy.

The value for all callers must be at least twice the value for one address. Listeners with the same purpose must have the same values. The values for one address do not exist for a `unix` listener.

<a id="the-lockout"></a>

## The configuration file: The lockout

The group `user_lockout` belongs to signing in with a password. It says when a name is paused after wrong passwords. The [administrator report](administrator-report.md#stop-the-guessing-of-passwords) shows where this protection is off or weaker than normal.

| Setting | If you leave it out | What it does |
| --- | --- | --- |
| `lockout_threshold` | 5 | Wrong passwords before the pause. At most 100. |
| `lockout_duration` | 900 seconds | How long the pause lasts. At least 300. |
| `lockout_counter_reset` | 900 seconds | After how much time without an error the count begins again. At least 300. |
| `disable_lockout` | `false` | Switches the pause off. Refused without an unsafe flag. |

The label is `all`, `userpass`, `approle` or `ldap`, for example `user_lockout "all" { ... }`.

<a id="the-dev-profile"></a>

## The configuration file: The dev profile

`profile = "dev"` loosens the protections, so that you can try things out on your own computer. It is never for real secrets, and the node says so at every start:

```
sealward: critical: development profile: not for real secrets
```

It works only if every listener and the storage are on the same computer. With a key file, `environment` must also be `test`.

<a id="unsafe-flags"></a>

## The configuration file: Unsafe flags

Each flag turns one protection off. They exist for tests and for rare cases in which an expert has decided so.

> Warning: **Do not use an unsafe flag on a system with real secrets.** The node prints a warning for each flag at every start: `sealward: warning: unsafe flag on:` with the name and the meaning.

There is **one exception**: `unsafe-custodian-overlap`, for one person who runs Sealward really alone. Read first what that person gives up: [one or two people](first-setup.md#one-or-two-people). For a team it is not an exception.

| Flag | What you lose |
| --- | --- |
| `unsafe-all-listener-roles` | The separation of the listeners by purpose. |
| `unsafe-plain-listener` | Encryption on network addresses. |
| `unsafe-diag-unauthenticated` | Nothing in this version; the flag has no effect yet. |
| `unsafe-forwarding-trust-broad` | The limits on which proxies are believed. |
| `unsafe-unbounded-limits` | The upper limits for requests. |
| `unsafe-unix-socket-mode` | The rule that only the service account has access to a socket file. |
| `unsafe-weak-response-headers` | Protective headers in the answers. |
| `unsafe-unseal-reset-any-source` | The rule about who may join or cancel an unseal that others have begun. |
| `unsafe-log-raw` | One of the two rules that keep readable secret values out of the audit log. The other one, an approval, stays. |
| `unsafe-audit-hash-open` | The need for a special right, and the limit on the number of tries, in the search for hidden values in the audit log. |
| `unsafe-audit-sync-sinks` | Nothing in this version; the flag is recorded, but has no effect yet. |
| `unsafe-audit-plain-socket` | The rule that audit records do not leave the computer unencrypted. |
| `unsafe-classical-key-exchange` | The protection of `admin` connections against future quantum computers. |
| `unsafe-standing-root` | The rule that every root token has an end. This version still refuses a token without an end when it is used. |
| `unsafe-weak-user-password` | The rules for good passwords. Even an empty password is taken. |
| `unsafe-weak-user-lockout` | The limits of the lockout. It may then be switched off, or allow very many wrong passwords. |
| `unsafe-small-init` | The smallest number of shares at the first setup. |
| `unsafe-custodian-overlap` | The rule that one person does not hold several kinds of shares. |
| `unsafe-no-escrow` | The [escrow package](../glossary.md#escrow-package), the way back after the loss of a key file. |
| `unsafe-single-operator` | The need for a second person. |
| `unsafe-fips-software-seal` | A rule of a special build of the program. |
| `unsafe-open-init` | The proof that the person who does the first setup has access to the computer. |

A name that is not in this list is refused with `unknown flag`.

<a id="if-the-node-refuses-the-file"></a>

## The configuration file: If the node refuses the file

| The line says | What to do |
| --- | --- |
| `unknown or unsupported setting` | Look for a spelling mistake at the line and column. The setting may also stand in the wrong group. |
| `missing` and a name | Add this setting or group. |
| `this block may appear only once` | Remove the second `storage` or `seal` group. |
| `this setting does not belong to this listener type` | A `tcp` setting stands in a `unix` listener, or the other way round. |
| ends with `is not built in this version` | Remove the setting. It is known, but does nothing yet. |
| `the configuration path is a symbolic link` | Give the path of the real file. |
| `the configuration file is not owned by the service account` | Change the owner, or run the command as the service account. |
| `the configuration file is readable or writable by group or others` | Set the mode to `0600`. |
| `a storage certificate or key file cannot be read` | Check that all three storage files exist, belong to the service account and have the mode `0600`. |
| `cache_max_bytes and cache_max_entries need more memory` | See [sizes and memory](#sizes-and-memory). |
| begins with `token_dead_set_max_entries is` | The sizes do not fit each other. See [sizes and memory](#sizes-and-memory). |

A line that begins with `listener check failed:` gives a short name for the problem. If the problem is in one listener, its number follows, counted from 1 in the order of the file:

| Name | What to do |
| --- | --- |
| `NoListener`, `NoApiListener`, `NoAdminListener` | Add the listener that is missing. |
| `MissingPurpose` | Add `purpose`. |
| `DuplicateAddress` | Give each listener an address of its own. |
| `ClusterPortCollision` | The listener uses the port right after an `api` port. Choose another one, for example 8220. |
| `WildcardBind` | Name one address in place of `0.0.0.0`. |
| `DiagTcpPhase1` | Make the `diag` listener a `unix` listener. |
| `TlsFilesMissing` | Add `tls_cert_file` and `tls_key_file`. |
| `PlainNonLoopback` | Remove `tls_disable`. |
| `TlsVersionOrder`, `TlsLegacyVersion` | Use `tls12` or `tls13`, with the smaller one as `tls_min_version`. |
| `SocketModeLoose` | Set `socket_mode` to `"0600"`. |
| `LimitAboveCeiling`, `JsonLimitBelowFloor`, `JsonDepthTooLarge`, `JsonDepthNotSupported`, `PreauthBodyTooLarge`, `UnboundedLimit` | Bring the limit back into the allowed range. |
| `RoleNotBuilt`, `UnixCannotBe` | Use `api`, `admin` or `diag` as the purpose. |
| `DevNotLoopback` | In the `dev` profile, use addresses of the same computer only. |
