---
title: "Run Sealward as a service"
guide: "Installation guide"
page: "install/service.html"
version: "development, not released"
status: "partly draft"
---

<a id="run-sealward-as-a-service"></a>

# Run Sealward as a service

A service starts Sealward together with the computer, makes its run folder each time, and stops it in the right way. This page uses systemd, the service manager of most Linux systems.

<a id="what-you-need"></a>

## Run Sealward as a service: What you need

- A [prepared computer](prepare-computer.md), the [certificates](certificates.md) in `/etc/sealward`, and a [storage](prepare-storage.md) that runs.
- A [configuration file](configuration-file.md) at `/etc/sealward/sealward.conf` for which `check-config` says `configuration ok`.

<a id="steps"></a>

## Run Sealward as a service: Steps

<a id="1-describe-the-service"></a>

### Run Sealward as a service: 1. Describe the service

As administrator, write this to the file `/etc/systemd/system/sealward.service`:

```
[Unit]
Description=Sealward secrets server
Wants=network-online.target
After=network-online.target

[Service]
User=sealward
Group=sealward
RuntimeDirectory=sealward
RuntimeDirectoryMode=0700
ExecStartPre=/usr/local/bin/vault-bin check-config /etc/sealward/sealward.conf
ExecStart=/usr/local/bin/vault-bin server /etc/sealward/sealward.conf
LimitMEMLOCK=infinity
LimitCORE=0
NoNewPrivileges=true
TimeoutStopSec=60
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

The same lines are in the source of Sealward, in the file `deploy/systemd/sealward.service`. You can copy it instead of typing.

What the lines are for:

| Line | What it does |
| --- | --- |
| `User`, `Group` | Run Sealward as the [service account](requirements.md#linux-and-a-user-account), never as `root`. |
| `RuntimeDirectory`, `RuntimeDirectoryMode` | Make the run folder `/run/sealward` before each start, open only for the service account, and remove it after each stop. |
| `ExecStartPre` | Check the configuration file first. |
| `LimitMEMLOCK` | Allow Sealward to [lock its memory](requirements.md#locked-memory), so that no key reaches the swap area. |
| `LimitCORE` | Write no copy of the memory to the disk after a crash. |
| `TimeoutStopSec` | Give Sealward a minute to stop. Do not use less than 45 seconds. |
| `Restart`, `RestartSec` | Try again after 10 seconds if the program ended with an error, for example because the storage was not ready yet. |

Do not add variables such as `LD_PRELOAD` or `LD_LIBRARY_PATH` to the service. Sealward refuses to start with them.

<a id="2-start-it"></a>

### Run Sealward as a service: 2. Start it

```
sudo systemctl daemon-reload
sudo systemctl enable --now sealward
```

`enable` means that the service also starts together with the computer.

> Warning: **A node is locked after every start,** also after a restart by itself or a restart of the computer. It does not answer requests until its [key holders](../glossary.md#key-holder) have unsealed it. So watch its [health](health.md), and do not let the computer restart by itself without somebody knowing. Only a node with a [key file](../glossary.md#key-file) unseals itself.

<a id="check"></a>

## Run Sealward as a service: Check

```
systemctl status sealward
sudo journalctl -u sealward -n 50
```

The first command must say `active (running)`. The second one shows the last messages of the node. One of them begins with `memory: key arena locked`.

Then [ask for its health](health.md):

```
curl --cacert ca.pem -i https://sealward.example.com:8200/v1/sys/health
```

The code 501 is right for a cluster that has not been set up. The code 503 with `"sealed": true` is right for one that has.

<a id="restrict-the-service"></a>

## Run Sealward as a service: Restrict the service

> Warning: **Draft: these lines have not been tried yet.** They are chosen from what the program needs, but nobody has run Sealward with them so far. A line could stop the node at the start, or later, for example when you switch on an audit device. Try them on a test system only.

The service runs now, but systemd still lets it do more than it needs. The lines below are meant to take away what Sealward does not use. If somebody ever finds a hole in the program, they can then do less harm on the computer.

**Do this before the [first setup](first-setup.md),** because the node must be restarted, and a node that is set up must then be unsealed again.

1. Make the folder for the [audit log](audit-device.md) now. The service will not start without it:

   ```
   sudo install -d -m 0700 -o sealward -g sealward /var/log/sealward
   ```

2. Make a folder for additions to the service:

   ```
   sudo install -d -m 0755 /etc/systemd/system/sealward.service.d
   ```

3. As administrator, write this to the file `/etc/systemd/system/sealward.service.d/restrict.conf`:

   ```
   [Service]
   MemorySwapMax=0
   CapabilityBoundingSet=
   AmbientCapabilities=
   ProtectSystem=strict
   ReadWritePaths=/var/lib/sealward /var/log/sealward -/run/sealward-holders
   ProtectHome=true
   PrivateTmp=true
   PrivateDevices=true
   ProtectProc=invisible
   ProtectClock=true
   ProtectHostname=true
   ProtectKernelTunables=true
   ProtectKernelModules=true
   ProtectKernelLogs=true
   ProtectControlGroups=true
   RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX
   RestrictNamespaces=true
   RestrictRealtime=true
   RestrictSUIDSGID=true
   LockPersonality=true
   MemoryDenyWriteExecute=true
   SystemCallArchitectures=native
   SystemCallFilter=@system-service
   SystemCallFilter=~@debug @module @mount @raw-io @reboot @swap
   UMask=0077
   ```

   This file, too, is in the source of Sealward: `deploy/systemd/restrict.conf`.

4. Restart the service and do the [check](#check) again:

   ```
   sudo systemctl daemon-reload
   sudo systemctl restart sealward
   ```

   Look especially for the line that begins with `memory: key arena locked`.

What the lines do, and which of them can get in your way:

| Line | What it does | When it can cause trouble |
| --- | --- | --- |
| `MemorySwapMax` | Keeps the memory of the service out of the swap area, as a second protection beside `LimitMEMLOCK`. | On a computer with little memory: the service is ended when the memory is full. |
| `CapabilityBoundingSet`, `AmbientCapabilities` | Take away all special rights of an administrator, and give the service none at the start. The two lines end with `=` on purpose. | If you removed `LimitMEMLOCK=infinity` from the service: the node then says that memory could not be locked. Keep that line. |
| `ProtectSystem`, `ReadWritePaths` | The service can write only to the folders named here and to its run folder. | If you use another state folder or another folder for the audit log, add it here. A folder that does not exist stops the start, except one with a `-` in front: that one may be missing. The folder `/run/sealward-holders` is only used while key holders are being replaced, and does not exist otherwise. |
| `ProtectHome` | Hides `/home`, `/root` and `/run/user`. | If a certificate, a key or the program is in one of these places. Put it into `/etc/sealward` or `/usr/local/bin`. |
| `PrivateTmp` | Gives the service a `/tmp` of its own. | If another program shares a socket file with Sealward in `/tmp`. |
| `PrivateDevices`, `ProtectClock` | No access to disks, the clock and other devices. |  |
| `ProtectProc` | Hides the programs of other users. | Not checked yet: Sealward may then no longer be able to record which person used the socket file of the `admin` listener. Leave the line out if you need that record. |
| `ProtectHostname`, `ProtectControlGroups` and those with `ProtectKernel` | No changes to the settings of the system. |  |
| `RestrictAddressFamilies` | Only normal network connections and socket files. | If names are found in an unusual way on your computer: the node then does not reach the storage. |
| `RestrictNamespaces`, `RestrictRealtime`, `RestrictSUIDSGID`, `LockPersonality` | Closes ways to get around the other limits. |  |
| `MemoryDenyWriteExecute` | Memory with data in it cannot be run as a program. |  |
| `SystemCallArchitectures`, `SystemCallFilter` | Only the calls to the system that a normal service needs. The second line with `SystemCallFilter` begins with `~`. It takes away some groups for certain, for example to load parts of the system, to connect disks, or to restart the computer. | If the program ends at once with the signal `SYS`. |
| `UMask` | New files are closed to other users. |  |

> Warning: **If the node does not start after this,** delete the file `restrict.conf`, do step 4 again, and see whether it starts then. If it does, put the lines back a few at a time until you find the one that is in the way. Leave out only that one.

The renewal of unseal shares and escrow shares, which is not in any release yet, needs one more folder for a short time: see [make the folder](holder-ssh.md#2-make-the-folder).

To see what systemd thinks of the service, before and after:

```
systemd-analyze security sealward
```

A lower number is better. An old version of systemd ignores lines that it does not know and says so in its messages.

<a id="if-it-does-not-start"></a>

## Run Sealward as a service: If it does not start

Look for the last lines that begin with `sealward:` in the messages:

```
sudo journalctl -u sealward -n 100
```

The first of them says what is wrong. If it is about the address of a listener, the state folder, the storage or one of the files for the storage, a second line follows that names the one that is meant, for example `Listener 1 is 192.0.2.10:8200.`, and says what to check.

- What the line means is on the page [stop and restart a node](stop-restart.md#if-the-node-does-not-start). Mistakes in the file are on the page about [the configuration file](configuration-file.md#if-the-node-refuses-the-file).
- systemd goes on trying every 10 seconds, so the same line appears again and again. To stop this while you repair the cause: `sudo systemctl stop sealward`
- If the messages say that the program cannot be found or may not be run, check step 3 of [prepare the computer](prepare-computer.md#3-put-the-programs-in-place).

<a id="next-step"></a>

## Run Sealward as a service: Next step

[Set Sealward up for the first time](first-setup.md). For a further node of a cluster that is already set up, [add it to the cluster](new-node.md#add-a-node-to-a-cluster) instead, while another node is active. After that, [switch on the audit log](audit-device.md). The answer to that step can take some seconds.
