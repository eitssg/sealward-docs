---
title: "Licences"
guide: "Look up"
page: "licences.html"
version: "development, not released"
status: "current"
---

<a id="licences"></a>

# Licences

Sealward itself is free software under the [Apache License 2.0](assets/licences/LICENSE-Apache-2.0.txt). It also contains work of other people, and each of these components keeps its own licence. This page lists them. The list is made by a program each time this documentation is built, from the same fixed versions that Sealward is built from.

<a id="overview"></a>

## Licences: Overview

Table: What we deliver, and how many components of other people are in it

| Part | Components |
| --- | --- |
| [Sealward server image](#image) | 90 |
| [Sealward server](#server) | 82 |
| [sealward command line tool](#tool) | 58 |
| [Sealward documentation](#documentation) | 2 |

<a id="how-to-read-the-lists"></a>

## Licences: How to read the lists

- **Licence** is the short name of the licence under which we use the component. The full texts are in the notices file of each part.
- **Offered as** appears where the authors offer a choice, or write the licence in another way. It shows their own words.
- **Author** is what the authors write about themselves. The full copyright lines are in the notices file of each part.
- The name of a component can be a link. It leads to the page of this component on another website, which opens only when you click the link.
- A licence name that begins with `LicenseRef-` is not the name of a standard licence. Read the notices file for what the authors say.

Each part has two files to download:

- **Notices:** the copyright lines and the full licence texts, to read or to print.
- **Component list for programs:** the same components in the CycloneDX format, often called an SBOM (software bill of materials). Tools can read it, for example to look for known security problems.

<a id="image"></a>

## Licences: Sealward server image

- [Notices for Sealward server image (text file)](assets/licences/image/THIRD-PARTY-NOTICES.txt)
- [Component list for programs: Sealward server image (JSON file)](assets/licences/image/sbom.cdx.json)
- [Further notices for the Rust standard library (text file, long)](assets/licences/rust-standard-library-notices.txt)

The image contains the server and also system packages that the server needs to run. These packages are under other licences, which are shown in the first table.

Table: System packages in: Sealward server image

| Component | Version | Licence | Author |
| --- | --- | --- | --- |
| [base-files](https://packages.debian.org/trixie/base-files) | 13.8+deb13u7 | GPL-2.0-or-later | Copyright: (C) 1995-2011 Software in the Public Interest, and others (see the notices file) |
| [ca-certificates](https://packages.debian.org/trixie/ca-certificates) | 20250419+deb13u1 | MPL-2.0 | Copyright: 2003 Fumitoshi UKAI, and others (see the notices file) |
| [libc6](https://packages.debian.org/trixie/libc6) | 2.41-12+deb13u4 | LGPL-2.1-or-later | Copyright: 1991-2025 Free Software Foundation, Inc., and others (see the notices file) |
| [libgcc-s1](https://packages.debian.org/trixie/libgcc-s1) | 14.2.0-19 | GPL-3.0-or-later WITH GCC-exception-3.1 | Copyright (c) 2009-2019 by the LLVM contributors., and others (see the notices file) |
| [media-types](https://packages.debian.org/trixie/media-types) | 13.0.0 | LicenseRef-public-domain | not stated |
| [netbase](https://packages.debian.org/trixie/netbase) | 6.5 | GPL-2.0-only | Copyright (c) 1994-1998 Peter Tobias, and others (see the notices file) |
| [tzdata](https://packages.debian.org/trixie/tzdata) | 2026f-0+deb13u1 | LicenseRef-public-domain | not stated |
| [tzdata-legacy](https://packages.debian.org/trixie/tzdata-legacy) | 2026f-0+deb13u1 | LicenseRef-public-domain | not stated |

Show the 82 other components

Table: Components in: Sealward server image

| Component | Version | Licence | Author |
| --- | --- | --- | --- |
| [AWS-LC](https://github.com/aws/aws-lc) | 5.11.0 | ISC AND Apache-2.0 AND MIT AND BSD-3-Clause; Offered as: ISC AND (Apache-2.0 OR ISC) AND Apache-2.0 AND MIT AND BSD-3-Clause AND (Apache-2.0 OR ISC OR MIT) AND (Apache-2.0 OR ISC OR MIT-0) | Copyright (c) 2014-2024 Google Inc., and others (see the notices file) |
| [Rust standard library](https://doc.rust-lang.org/1.98.1/std/) | 1.98.1 | Apache-2.0 AND Unicode-3.0; Offered as: (Apache-2.0 OR MIT) AND Unicode-3.0 | Copyright (c) The Rust Project Developers (see https://thanks.rust-lang.org) |
| [argon2](https://crates.io/crates/argon2/0.6.0) | 0.6.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [atomic-waker](https://crates.io/crates/atomic-waker/1.1.2) | 1.1.2 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Stjepan Glavina, Contributors to futures-rs |
| [aws-lc-rs](https://crates.io/crates/aws-lc-rs/1.18.2) | 1.18.2 | ISC; Offered as: ISC AND (Apache-2.0 OR ISC) | AWS-LibCrypto |
| [aws-lc-sys](https://crates.io/crates/aws-lc-sys/0.46.0) | 0.46.0 | ISC AND Apache-2.0 AND MIT AND BSD-3-Clause; Offered as: ISC AND (Apache-2.0 OR ISC) AND Apache-2.0 AND MIT AND BSD-3-Clause AND (Apache-2.0 OR ISC OR MIT) AND (Apache-2.0 OR ISC OR MIT-0) | AWS-LC |
| [axum](https://crates.io/crates/axum/0.8.9) | 0.8.9 | MIT | Copyright (c) 2019 axum Contributors |
| [axum-core](https://crates.io/crates/axum-core/0.5.6) | 0.5.6 | MIT | Copyright (c) 2019–2025 axum Contributors |
| [base64](https://crates.io/crates/base64/0.22.1) | 0.22.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Marshall Pierce |
| [base64ct](https://crates.io/crates/base64ct/1.8.3) | 1.8.3 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [bitflags](https://crates.io/crates/bitflags/2.13.2) | 2.13.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Rust Project Developers |
| [blake2](https://crates.io/crates/blake2/0.11.0) | 0.11.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [block-buffer](https://crates.io/crates/block-buffer/0.12.3) | 0.12.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [bytes](https://crates.io/crates/bytes/1.12.1) | 1.12.1 | MIT | Carl Lerche, Sean McArthur |
| [cmov](https://crates.io/crates/cmov/0.5.4) | 0.5.4 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [cpufeatures](https://crates.io/crates/cpufeatures/0.3.2); Only for: x86_64-unknown-linux-gnu | 0.3.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [crypto-common](https://crates.io/crates/crypto-common/0.2.2) | 0.2.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [ctutils](https://crates.io/crates/ctutils/0.4.9) | 0.4.9 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [digest](https://crates.io/crates/digest/0.11.3) | 0.11.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [equivalent](https://crates.io/crates/equivalent/1.0.3) | 1.0.3 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Copyright (c) 2016--2023 |
| [errno](https://crates.io/crates/errno/0.3.14) | 0.3.14 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Chris Wong, Dan Gohman |
| [etcd-client](https://crates.io/crates/etcd-client/0.21.0) | 0.21.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The etcd-client Authors |
| [fnv](https://crates.io/crates/fnv/1.0.7) | 1.0.7 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Alex Crichton |
| [futures-channel](https://crates.io/crates/futures-channel/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-core](https://crates.io/crates/futures-core/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-sink](https://crates.io/crates/futures-sink/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-task](https://crates.io/crates/futures-task/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-util](https://crates.io/crates/futures-util/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [h2](https://crates.io/crates/h2/0.4.20) | 0.4.20 | MIT | Carl Lerche, Sean McArthur |
| [hashbrown](https://crates.io/crates/hashbrown/0.17.1) | 0.17.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Amanieu d'Antras |
| [http](https://crates.io/crates/http/1.5.0) | 1.5.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Alex Crichton, Carl Lerche, Sean McArthur |
| [http-body](https://crates.io/crates/http-body/1.1.0) | 1.1.0 | MIT | Carl Lerche, Lucio Franco, Sean McArthur |
| [http-body-util](https://crates.io/crates/http-body-util/0.1.5) | 0.1.5 | MIT | Carl Lerche, Lucio Franco, Sean McArthur |
| [httparse](https://crates.io/crates/httparse/1.10.1) | 1.10.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Sean McArthur |
| [httpdate](https://crates.io/crates/httpdate/1.0.3) | 1.0.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Pyfisch |
| [hybrid-array](https://crates.io/crates/hybrid-array/0.4.16) | 0.4.16 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [hyper](https://crates.io/crates/hyper/1.12.0) | 1.12.0 | MIT | Sean McArthur |
| [hyper-timeout](https://crates.io/crates/hyper-timeout/0.5.2) | 0.5.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Herman J. Radtke III |
| [hyper-util](https://crates.io/crates/hyper-util/0.1.21) | 0.1.21 | MIT | Sean McArthur |
| [indexmap](https://crates.io/crates/indexmap/2.14.2) | 2.14.2 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Copyright (c) 2016--2017 |
| [itoa](https://crates.io/crates/itoa/1.0.18) | 1.0.18 | Apache-2.0; Offered as: MIT OR Apache-2.0 | David Tolnay |
| [libc](https://crates.io/crates/libc/0.2.191) | 0.2.191 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) The Rust Project Developers |
| [linux-raw-sys](https://crates.io/crates/linux-raw-sys/0.12.1) | 0.12.1 | Apache-2.0; Offered as: Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | Dan Gohman |
| [log](https://crates.io/crates/log/0.4.34) | 0.4.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Rust Project Developers |
| [matchit](https://crates.io/crates/matchit/0.8.4) | 0.8.4 | MIT AND BSD-3-Clause | Ibraheem Ahmed |
| [memchr](https://crates.io/crates/memchr/2.8.3) | 2.8.3 | MIT; Offered as: Unlicense OR MIT | Andrew Gallant, bluss |
| [mime](https://crates.io/crates/mime/0.3.17) | 0.3.17 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Sean McArthur |
| [mio](https://crates.io/crates/mio/1.2.4) | 1.2.4 | MIT | Carl Lerche, Thomas de Zeeuw, Tokio Contributors |
| [once_cell](https://crates.io/crates/once_cell/1.21.4) | 1.21.4 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Aleksey Kladov |
| [percent-encoding](https://crates.io/crates/percent-encoding/2.3.2) | 2.3.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The rust-url developers |
| [pin-project](https://crates.io/crates/pin-project/1.1.13) | 1.1.13 | Apache-2.0; Offered as: Apache-2.0 OR MIT | not stated |
| [pin-project-lite](https://crates.io/crates/pin-project-lite/0.2.19) | 0.2.19 | Apache-2.0; Offered as: Apache-2.0 OR MIT | not stated |
| [prost](https://crates.io/crates/prost/0.14.4) | 0.14.4 | Apache-2.0 | Dan Burkert, Lucio Franco, Casper Meijn, Tokio Contributors |
| [rustix](https://crates.io/crates/rustix/1.1.6) | 1.1.6 | Apache-2.0; Offered as: Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | Dan Gohman, Jakub Konka |
| [rustls](https://crates.io/crates/rustls/0.23.46) | 0.23.46 | Apache-2.0; Offered as: Apache-2.0 OR ISC OR MIT | Copyright (c) 2016, Joseph Birr-Pixton, and others (see the notices file) |
| [rustls-pki-types](https://crates.io/crates/rustls-pki-types/1.15.1) | 1.15.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2023 Dirkjan Ochtman, and others (see the notices file) |
| [rustls-webpki](https://crates.io/crates/rustls-webpki/0.103.16) | 0.103.16 | ISC | Copyright 2015 Brian Smith. |
| [serde_core](https://crates.io/crates/serde_core/1.0.230) | 1.0.230 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Erick Tryzelaar, David Tolnay |
| [serde_json](https://crates.io/crates/serde_json/1.0.157) | 1.0.157 | Apache-2.0; Offered as: MIT OR Apache-2.0 | not stated |
| [signal-hook-registry](https://crates.io/crates/signal-hook-registry/1.4.8) | 1.4.8 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Michal 'vorner' Vaner, Masaki Hara |
| [slab](https://crates.io/crates/slab/0.4.12) | 0.4.12 | MIT | Carl Lerche |
| [smallvec](https://crates.io/crates/smallvec/1.16.4) | 1.16.4 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Servo Project Developers |
| [socket2](https://crates.io/crates/socket2/0.6.5) | 0.6.5 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Alex Crichton, Thomas de Zeeuw |
| [subtle](https://crates.io/crates/subtle/2.6.1) | 2.6.1 | BSD-3-Clause | Isis Lovecruft, Henry de Valence |
| [sync_wrapper](https://crates.io/crates/sync_wrapper/1.0.2) | 1.0.2 | Apache-2.0 | Actyx AG |
| [tokio](https://crates.io/crates/tokio/1.54.1) | 1.54.1 | MIT | Tokio Contributors |
| [tokio-rustls](https://crates.io/crates/tokio-rustls/0.26.6) | 0.26.6 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2017 quininer kel, and others (see the notices file) |
| [tokio-stream](https://crates.io/crates/tokio-stream/0.1.19) | 0.1.19 | MIT | Tokio Contributors |
| [tokio-util](https://crates.io/crates/tokio-util/0.7.20) | 0.7.20 | MIT | Tokio Contributors |
| [tonic](https://crates.io/crates/tonic/0.14.9) | 0.14.9 | MIT | gRPC authors |
| [tonic-prost](https://crates.io/crates/tonic-prost/0.14.9) | 0.14.9 | MIT | gRPC authors |
| [tower](https://crates.io/crates/tower/0.5.3) | 0.5.3 | MIT | Tower Maintainers |
| [tower-layer](https://crates.io/crates/tower-layer/0.3.3) | 0.3.3 | MIT | Tower Maintainers |
| [tower-service](https://crates.io/crates/tower-service/0.3.3) | 0.3.3 | MIT | Tower Maintainers |
| [tracing](https://crates.io/crates/tracing/0.1.44) | 0.1.44 | MIT | Eliza Weisman, Tokio Contributors |
| [tracing-core](https://crates.io/crates/tracing-core/0.1.36) | 0.1.36 | MIT | Tokio Contributors |
| [try-lock](https://crates.io/crates/try-lock/0.2.5) | 0.2.5 | MIT | Sean McArthur |
| [typenum](https://crates.io/crates/typenum/1.20.1) | 1.20.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2014 Paho Lurie-Gregg, and others (see the notices file) |
| [untrusted](https://crates.io/crates/untrusted/0.9.0) | 0.9.0 | ISC | Brian Smith |
| [want](https://crates.io/crates/want/0.3.2) | 0.3.2 | MIT | Sean McArthur |
| [zeroize](https://crates.io/crates/zeroize/1.9.1) | 1.9.1 | Apache-2.0; Offered as: Apache-2.0 OR MIT | The RustCrypto Project Developers |
| [zmij](https://crates.io/crates/zmij/1.0.23) | 1.0.23 | MIT | David Tolnay |

<a id="server"></a>

## Licences: Sealward server

- [Notices for Sealward server (text file)](assets/licences/server/THIRD-PARTY-NOTICES.txt)
- [Component list for programs: Sealward server (JSON file)](assets/licences/server/sbom.cdx.json)
- [Further notices for the Rust standard library (text file, long)](assets/licences/rust-standard-library-notices.txt)

Show the 82 components

Table: Components in: Sealward server

| Component | Version | Licence | Author |
| --- | --- | --- | --- |
| [AWS-LC](https://github.com/aws/aws-lc) | 5.11.0 | ISC AND Apache-2.0 AND MIT AND BSD-3-Clause; Offered as: ISC AND (Apache-2.0 OR ISC) AND Apache-2.0 AND MIT AND BSD-3-Clause AND (Apache-2.0 OR ISC OR MIT) AND (Apache-2.0 OR ISC OR MIT-0) | Copyright (c) 2014-2024 Google Inc., and others (see the notices file) |
| [Rust standard library](https://doc.rust-lang.org/1.98.1/std/) | 1.98.1 | Apache-2.0 AND Unicode-3.0; Offered as: (Apache-2.0 OR MIT) AND Unicode-3.0 | Copyright (c) The Rust Project Developers (see https://thanks.rust-lang.org) |
| [argon2](https://crates.io/crates/argon2/0.6.0) | 0.6.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [atomic-waker](https://crates.io/crates/atomic-waker/1.1.2) | 1.1.2 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Stjepan Glavina, Contributors to futures-rs |
| [aws-lc-rs](https://crates.io/crates/aws-lc-rs/1.18.2) | 1.18.2 | ISC; Offered as: ISC AND (Apache-2.0 OR ISC) | AWS-LibCrypto |
| [aws-lc-sys](https://crates.io/crates/aws-lc-sys/0.46.0) | 0.46.0 | ISC AND Apache-2.0 AND MIT AND BSD-3-Clause; Offered as: ISC AND (Apache-2.0 OR ISC) AND Apache-2.0 AND MIT AND BSD-3-Clause AND (Apache-2.0 OR ISC OR MIT) AND (Apache-2.0 OR ISC OR MIT-0) | AWS-LC |
| [axum](https://crates.io/crates/axum/0.8.9) | 0.8.9 | MIT | Copyright (c) 2019 axum Contributors |
| [axum-core](https://crates.io/crates/axum-core/0.5.6) | 0.5.6 | MIT | Copyright (c) 2019–2025 axum Contributors |
| [base64](https://crates.io/crates/base64/0.22.1) | 0.22.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Marshall Pierce |
| [base64ct](https://crates.io/crates/base64ct/1.8.3) | 1.8.3 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [bitflags](https://crates.io/crates/bitflags/2.13.2) | 2.13.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Rust Project Developers |
| [blake2](https://crates.io/crates/blake2/0.11.0) | 0.11.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [block-buffer](https://crates.io/crates/block-buffer/0.12.3) | 0.12.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [bytes](https://crates.io/crates/bytes/1.12.1) | 1.12.1 | MIT | Carl Lerche, Sean McArthur |
| [cmov](https://crates.io/crates/cmov/0.5.4) | 0.5.4 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [cpufeatures](https://crates.io/crates/cpufeatures/0.3.2); Only for: x86_64-unknown-linux-gnu | 0.3.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [crypto-common](https://crates.io/crates/crypto-common/0.2.2) | 0.2.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [ctutils](https://crates.io/crates/ctutils/0.4.9) | 0.4.9 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [digest](https://crates.io/crates/digest/0.11.3) | 0.11.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [equivalent](https://crates.io/crates/equivalent/1.0.3) | 1.0.3 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Copyright (c) 2016--2023 |
| [errno](https://crates.io/crates/errno/0.3.14) | 0.3.14 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Chris Wong, Dan Gohman |
| [etcd-client](https://crates.io/crates/etcd-client/0.21.0) | 0.21.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The etcd-client Authors |
| [fnv](https://crates.io/crates/fnv/1.0.7) | 1.0.7 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Alex Crichton |
| [futures-channel](https://crates.io/crates/futures-channel/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-core](https://crates.io/crates/futures-core/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-sink](https://crates.io/crates/futures-sink/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-task](https://crates.io/crates/futures-task/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [futures-util](https://crates.io/crates/futures-util/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [h2](https://crates.io/crates/h2/0.4.20) | 0.4.20 | MIT | Carl Lerche, Sean McArthur |
| [hashbrown](https://crates.io/crates/hashbrown/0.17.1) | 0.17.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Amanieu d'Antras |
| [http](https://crates.io/crates/http/1.5.0) | 1.5.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Alex Crichton, Carl Lerche, Sean McArthur |
| [http-body](https://crates.io/crates/http-body/1.1.0) | 1.1.0 | MIT | Carl Lerche, Lucio Franco, Sean McArthur |
| [http-body-util](https://crates.io/crates/http-body-util/0.1.5) | 0.1.5 | MIT | Carl Lerche, Lucio Franco, Sean McArthur |
| [httparse](https://crates.io/crates/httparse/1.10.1) | 1.10.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Sean McArthur |
| [httpdate](https://crates.io/crates/httpdate/1.0.3) | 1.0.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Pyfisch |
| [hybrid-array](https://crates.io/crates/hybrid-array/0.4.16) | 0.4.16 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [hyper](https://crates.io/crates/hyper/1.12.0) | 1.12.0 | MIT | Sean McArthur |
| [hyper-timeout](https://crates.io/crates/hyper-timeout/0.5.2) | 0.5.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Herman J. Radtke III |
| [hyper-util](https://crates.io/crates/hyper-util/0.1.21) | 0.1.21 | MIT | Sean McArthur |
| [indexmap](https://crates.io/crates/indexmap/2.14.2) | 2.14.2 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Copyright (c) 2016--2017 |
| [itoa](https://crates.io/crates/itoa/1.0.18) | 1.0.18 | Apache-2.0; Offered as: MIT OR Apache-2.0 | David Tolnay |
| [libc](https://crates.io/crates/libc/0.2.191) | 0.2.191 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) The Rust Project Developers |
| [linux-raw-sys](https://crates.io/crates/linux-raw-sys/0.12.1) | 0.12.1 | Apache-2.0; Offered as: Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | Dan Gohman |
| [log](https://crates.io/crates/log/0.4.34) | 0.4.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Rust Project Developers |
| [matchit](https://crates.io/crates/matchit/0.8.4) | 0.8.4 | MIT AND BSD-3-Clause | Ibraheem Ahmed |
| [memchr](https://crates.io/crates/memchr/2.8.3) | 2.8.3 | MIT; Offered as: Unlicense OR MIT | Andrew Gallant, bluss |
| [mime](https://crates.io/crates/mime/0.3.17) | 0.3.17 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Sean McArthur |
| [mio](https://crates.io/crates/mio/1.2.4) | 1.2.4 | MIT | Carl Lerche, Thomas de Zeeuw, Tokio Contributors |
| [once_cell](https://crates.io/crates/once_cell/1.21.4) | 1.21.4 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Aleksey Kladov |
| [percent-encoding](https://crates.io/crates/percent-encoding/2.3.2) | 2.3.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The rust-url developers |
| [pin-project](https://crates.io/crates/pin-project/1.1.13) | 1.1.13 | Apache-2.0; Offered as: Apache-2.0 OR MIT | not stated |
| [pin-project-lite](https://crates.io/crates/pin-project-lite/0.2.19) | 0.2.19 | Apache-2.0; Offered as: Apache-2.0 OR MIT | not stated |
| [prost](https://crates.io/crates/prost/0.14.4) | 0.14.4 | Apache-2.0 | Dan Burkert, Lucio Franco, Casper Meijn, Tokio Contributors |
| [rustix](https://crates.io/crates/rustix/1.1.6) | 1.1.6 | Apache-2.0; Offered as: Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | Dan Gohman, Jakub Konka |
| [rustls](https://crates.io/crates/rustls/0.23.46) | 0.23.46 | Apache-2.0; Offered as: Apache-2.0 OR ISC OR MIT | Copyright (c) 2016, Joseph Birr-Pixton, and others (see the notices file) |
| [rustls-pki-types](https://crates.io/crates/rustls-pki-types/1.15.1) | 1.15.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2023 Dirkjan Ochtman, and others (see the notices file) |
| [rustls-webpki](https://crates.io/crates/rustls-webpki/0.103.16) | 0.103.16 | ISC | Copyright 2015 Brian Smith. |
| [serde_core](https://crates.io/crates/serde_core/1.0.230) | 1.0.230 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Erick Tryzelaar, David Tolnay |
| [serde_json](https://crates.io/crates/serde_json/1.0.157) | 1.0.157 | Apache-2.0; Offered as: MIT OR Apache-2.0 | not stated |
| [signal-hook-registry](https://crates.io/crates/signal-hook-registry/1.4.8) | 1.4.8 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Michal 'vorner' Vaner, Masaki Hara |
| [slab](https://crates.io/crates/slab/0.4.12) | 0.4.12 | MIT | Carl Lerche |
| [smallvec](https://crates.io/crates/smallvec/1.16.4) | 1.16.4 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Servo Project Developers |
| [socket2](https://crates.io/crates/socket2/0.6.5) | 0.6.5 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Alex Crichton, Thomas de Zeeuw |
| [subtle](https://crates.io/crates/subtle/2.6.1) | 2.6.1 | BSD-3-Clause | Isis Lovecruft, Henry de Valence |
| [sync_wrapper](https://crates.io/crates/sync_wrapper/1.0.2) | 1.0.2 | Apache-2.0 | Actyx AG |
| [tokio](https://crates.io/crates/tokio/1.54.1) | 1.54.1 | MIT | Tokio Contributors |
| [tokio-rustls](https://crates.io/crates/tokio-rustls/0.26.6) | 0.26.6 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2017 quininer kel, and others (see the notices file) |
| [tokio-stream](https://crates.io/crates/tokio-stream/0.1.19) | 0.1.19 | MIT | Tokio Contributors |
| [tokio-util](https://crates.io/crates/tokio-util/0.7.20) | 0.7.20 | MIT | Tokio Contributors |
| [tonic](https://crates.io/crates/tonic/0.14.9) | 0.14.9 | MIT | gRPC authors |
| [tonic-prost](https://crates.io/crates/tonic-prost/0.14.9) | 0.14.9 | MIT | gRPC authors |
| [tower](https://crates.io/crates/tower/0.5.3) | 0.5.3 | MIT | Tower Maintainers |
| [tower-layer](https://crates.io/crates/tower-layer/0.3.3) | 0.3.3 | MIT | Tower Maintainers |
| [tower-service](https://crates.io/crates/tower-service/0.3.3) | 0.3.3 | MIT | Tower Maintainers |
| [tracing](https://crates.io/crates/tracing/0.1.44) | 0.1.44 | MIT | Eliza Weisman, Tokio Contributors |
| [tracing-core](https://crates.io/crates/tracing-core/0.1.36) | 0.1.36 | MIT | Tokio Contributors |
| [try-lock](https://crates.io/crates/try-lock/0.2.5) | 0.2.5 | MIT | Sean McArthur |
| [typenum](https://crates.io/crates/typenum/1.20.1) | 1.20.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2014 Paho Lurie-Gregg, and others (see the notices file) |
| [untrusted](https://crates.io/crates/untrusted/0.9.0) | 0.9.0 | ISC | Brian Smith |
| [want](https://crates.io/crates/want/0.3.2) | 0.3.2 | MIT | Sean McArthur |
| [zeroize](https://crates.io/crates/zeroize/1.9.1) | 1.9.1 | Apache-2.0; Offered as: Apache-2.0 OR MIT | The RustCrypto Project Developers |
| [zmij](https://crates.io/crates/zmij/1.0.23) | 1.0.23 | MIT | David Tolnay |

<a id="tool"></a>

## Licences: sealward command line tool

- [Notices for sealward command line tool (text file)](assets/licences/tool/THIRD-PARTY-NOTICES.txt)
- [Component list for programs: sealward command line tool (JSON file)](assets/licences/tool/sbom.cdx.json)
- [Further notices for the Rust standard library (text file, long)](assets/licences/rust-standard-library-notices.txt)

Show the 58 components

Table: Components in: sealward command line tool

| Component | Version | Licence | Author |
| --- | --- | --- | --- |
| [AWS-LC](https://github.com/aws/aws-lc) | 5.11.0 | ISC AND Apache-2.0 AND MIT AND BSD-3-Clause; Offered as: ISC AND (Apache-2.0 OR ISC) AND Apache-2.0 AND MIT AND BSD-3-Clause AND (Apache-2.0 OR ISC OR MIT) AND (Apache-2.0 OR ISC OR MIT-0) | Copyright (c) 2014-2024 Google Inc., and others (see the notices file) |
| [Rust standard library](https://doc.rust-lang.org/1.98.1/std/) | 1.98.1 | Apache-2.0 AND Unicode-3.0; Offered as: (Apache-2.0 OR MIT) AND Unicode-3.0 | Copyright (c) The Rust Project Developers (see https://thanks.rust-lang.org) |
| [anstyle](https://crates.io/crates/anstyle/1.0.14) | 1.0.14 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) Individual contributors |
| [argon2](https://crates.io/crates/argon2/0.6.0) | 0.6.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [atomic-waker](https://crates.io/crates/atomic-waker/1.1.2) | 1.1.2 | Apache-2.0; Offered as: Apache-2.0 OR MIT | Stjepan Glavina, Contributors to futures-rs |
| [aws-lc-rs](https://crates.io/crates/aws-lc-rs/1.18.2) | 1.18.2 | ISC; Offered as: ISC AND (Apache-2.0 OR ISC) | AWS-LibCrypto |
| [aws-lc-sys](https://crates.io/crates/aws-lc-sys/0.46.0) | 0.46.0 | ISC AND Apache-2.0 AND MIT AND BSD-3-Clause; Offered as: ISC AND (Apache-2.0 OR ISC) AND Apache-2.0 AND MIT AND BSD-3-Clause AND (Apache-2.0 OR ISC OR MIT) AND (Apache-2.0 OR ISC OR MIT-0) | AWS-LC |
| [base64ct](https://crates.io/crates/base64ct/1.8.3) | 1.8.3 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [bitflags](https://crates.io/crates/bitflags/2.13.2); Only for: x86_64-unknown-linux-gnu, aarch64-unknown-linux-gnu, aarch64-apple-darwin, x86_64-apple-darwin | 2.13.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Rust Project Developers |
| [blake2](https://crates.io/crates/blake2/0.11.0) | 0.11.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [block-buffer](https://crates.io/crates/block-buffer/0.12.3) | 0.12.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [bytes](https://crates.io/crates/bytes/1.12.1) | 1.12.1 | MIT | Carl Lerche, Sean McArthur |
| [clap](https://crates.io/crates/clap/4.6.7) | 4.6.7 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) Individual contributors |
| [clap_builder](https://crates.io/crates/clap_builder/4.6.7) | 4.6.7 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) Individual contributors |
| [clap_complete](https://crates.io/crates/clap_complete/4.6.11) | 4.6.11 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) Individual contributors |
| [clap_lex](https://crates.io/crates/clap_lex/1.1.1) | 1.1.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) Individual contributors |
| [cmov](https://crates.io/crates/cmov/0.5.4) | 0.5.4 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [cpufeatures](https://crates.io/crates/cpufeatures/0.3.2); Only for: x86_64-unknown-linux-gnu, x86_64-pc-windows-msvc, x86_64-apple-darwin | 0.3.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [crypto-common](https://crates.io/crates/crypto-common/0.2.2) | 0.2.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [ctutils](https://crates.io/crates/ctutils/0.4.9) | 0.4.9 | Apache-2.0; Offered as: Apache-2.0 OR MIT | RustCrypto Developers |
| [digest](https://crates.io/crates/digest/0.11.3) | 0.11.3 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [errno](https://crates.io/crates/errno/0.3.14); Only for: x86_64-unknown-linux-gnu, aarch64-unknown-linux-gnu, aarch64-apple-darwin, x86_64-apple-darwin | 0.3.14 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Chris Wong, Dan Gohman |
| [futures-core](https://crates.io/crates/futures-core/0.3.34) | 0.3.34 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) 2016 Alex Crichton, and others (see the notices file) |
| [http](https://crates.io/crates/http/1.5.0) | 1.5.0 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Alex Crichton, Carl Lerche, Sean McArthur |
| [http-body](https://crates.io/crates/http-body/1.1.0) | 1.1.0 | MIT | Carl Lerche, Lucio Franco, Sean McArthur |
| [http-body-util](https://crates.io/crates/http-body-util/0.1.5) | 0.1.5 | MIT | Carl Lerche, Lucio Franco, Sean McArthur |
| [httparse](https://crates.io/crates/httparse/1.10.1) | 1.10.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Sean McArthur |
| [hybrid-array](https://crates.io/crates/hybrid-array/0.4.16) | 0.4.16 | Apache-2.0; Offered as: MIT OR Apache-2.0 | RustCrypto Developers |
| [hyper](https://crates.io/crates/hyper/1.12.0) | 1.12.0 | MIT | Sean McArthur |
| [hyper-util](https://crates.io/crates/hyper-util/0.1.21) | 0.1.21 | MIT | Sean McArthur |
| [itoa](https://crates.io/crates/itoa/1.0.18) | 1.0.18 | Apache-2.0; Offered as: MIT OR Apache-2.0 | David Tolnay |
| [libc](https://crates.io/crates/libc/0.2.191); Only for: x86_64-unknown-linux-gnu, aarch64-unknown-linux-gnu, aarch64-apple-darwin, x86_64-apple-darwin | 0.2.191 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) The Rust Project Developers |
| [linux-raw-sys](https://crates.io/crates/linux-raw-sys/0.12.1); Only for: x86_64-unknown-linux-gnu, aarch64-unknown-linux-gnu | 0.12.1 | Apache-2.0; Offered as: Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | Dan Gohman |
| [memchr](https://crates.io/crates/memchr/2.8.3) | 2.8.3 | MIT; Offered as: Unlicense OR MIT | Andrew Gallant, bluss |
| [mio](https://crates.io/crates/mio/1.2.4) | 1.2.4 | MIT | Carl Lerche, Thomas de Zeeuw, Tokio Contributors |
| [once_cell](https://crates.io/crates/once_cell/1.21.4) | 1.21.4 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Aleksey Kladov |
| [pin-project-lite](https://crates.io/crates/pin-project-lite/0.2.19) | 0.2.19 | Apache-2.0; Offered as: Apache-2.0 OR MIT | not stated |
| [rustix](https://crates.io/crates/rustix/1.1.6); Only for: x86_64-unknown-linux-gnu, aarch64-unknown-linux-gnu, aarch64-apple-darwin, x86_64-apple-darwin | 1.1.6 | Apache-2.0; Offered as: Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | Dan Gohman, Jakub Konka |
| [rustls](https://crates.io/crates/rustls/0.23.46) | 0.23.46 | Apache-2.0; Offered as: Apache-2.0 OR ISC OR MIT | Copyright (c) 2016, Joseph Birr-Pixton, and others (see the notices file) |
| [rustls-pki-types](https://crates.io/crates/rustls-pki-types/1.15.1) | 1.15.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2023 Dirkjan Ochtman, and others (see the notices file) |
| [rustls-webpki](https://crates.io/crates/rustls-webpki/0.103.16) | 0.103.16 | ISC | Copyright 2015 Brian Smith. |
| [serde_core](https://crates.io/crates/serde_core/1.0.230) | 1.0.230 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Erick Tryzelaar, David Tolnay |
| [serde_json](https://crates.io/crates/serde_json/1.0.157) | 1.0.157 | Apache-2.0; Offered as: MIT OR Apache-2.0 | not stated |
| [signal-hook-registry](https://crates.io/crates/signal-hook-registry/1.4.8); Only for: x86_64-unknown-linux-gnu, aarch64-unknown-linux-gnu, aarch64-apple-darwin, x86_64-apple-darwin | 1.4.8 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Michal 'vorner' Vaner, Masaki Hara |
| [smallvec](https://crates.io/crates/smallvec/1.16.4) | 1.16.4 | Apache-2.0; Offered as: MIT OR Apache-2.0 | The Servo Project Developers |
| [socket2](https://crates.io/crates/socket2/0.6.5) | 0.6.5 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Alex Crichton, Thomas de Zeeuw |
| [strsim](https://crates.io/crates/strsim/0.11.1) | 0.11.1 | MIT | Danny Guo, maxbachmann |
| [subtle](https://crates.io/crates/subtle/2.6.1) | 2.6.1 | BSD-3-Clause | Isis Lovecruft, Henry de Valence |
| [tokio](https://crates.io/crates/tokio/1.54.1) | 1.54.1 | MIT | Tokio Contributors |
| [tokio-rustls](https://crates.io/crates/tokio-rustls/0.26.6) | 0.26.6 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2017 quininer kel, and others (see the notices file) |
| [try-lock](https://crates.io/crates/try-lock/0.2.5) | 0.2.5 | MIT | Sean McArthur |
| [typenum](https://crates.io/crates/typenum/1.20.1) | 1.20.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright 2014 Paho Lurie-Gregg, and others (see the notices file) |
| [untrusted](https://crates.io/crates/untrusted/0.9.0) | 0.9.0 | ISC | Brian Smith |
| [want](https://crates.io/crates/want/0.3.2) | 0.3.2 | MIT | Sean McArthur |
| [windows-link](https://crates.io/crates/windows-link/0.2.1); Only for: x86_64-pc-windows-msvc | 0.2.1 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) Microsoft Corporation. |
| [windows-sys](https://crates.io/crates/windows-sys/0.61.2); Only for: x86_64-pc-windows-msvc | 0.61.2 | Apache-2.0; Offered as: MIT OR Apache-2.0 | Copyright (c) Microsoft Corporation. |
| [zeroize](https://crates.io/crates/zeroize/1.9.1) | 1.9.1 | Apache-2.0; Offered as: Apache-2.0 OR MIT | The RustCrypto Project Developers |
| [zmij](https://crates.io/crates/zmij/1.0.23) | 1.0.23 | MIT | David Tolnay |

<a id="documentation"></a>

## Licences: Sealward documentation

- [Notices for Sealward documentation (text file)](assets/licences/documentation/THIRD-PARTY-NOTICES.txt)
- [Component list for programs: Sealward documentation (JSON file)](assets/licences/documentation/sbom.cdx.json)

These pages use the fonts below. The font files are unchanged.

Table: Components in: Sealward documentation

| Component | Version | Licence | Author |
| --- | --- | --- | --- |
| [Atkinson Hyperlegible](https://github.com/googlefonts/atkinson-hyperlegible) | 1.006 | [OFL-1.1, text for Atkinson Hyperlegible](assets/fonts/OFL-Atkinson-Hyperlegible.txt) | Copyright 2020 Braille Institute of America, Inc. |
| [Atkinson Hyperlegible Mono](https://github.com/googlefonts/atkinson-hyperlegible-next-mono) | 2.001 | [OFL-1.1, text for Atkinson Hyperlegible Mono](assets/fonts/OFL-Atkinson-Hyperlegible-Mono.txt) | Copyright 2020-2024 The Atkinson Hyperlegible Mono Project Authors (https://github.com/googlefonts/atkinson-hyperlegible-next-mono) |
