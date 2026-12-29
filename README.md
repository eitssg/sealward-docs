# Sealward documentation

This repository holds the finished pages of the Sealward documentation. Read them at **https://docs.sealward.io/**.

Sealward is an open-source secrets server: one guarded place for the passwords, keys and certificates of a business, which you run on your own computers.

> **Sealward is still being built, and nothing is released yet.** These pages are a preview. Do not keep real secrets in Sealward yet.

## What is in here

| Folder | Address | What it holds |
|---|---|---|
| `site/` | https://docs.sealward.io/ | The newest pages. Before the first release: the preview. |
| `site/vX.Y/` | `https://docs.sealward.io/vX.Y/` | The pages of one released version, for example `v0.1`. There is none yet. |
| `site/next/` | `https://docs.sealward.io/next/` | After the first release: the pages of the coming version. |

Each page is there twice: as HTML for people, and as Markdown (`.md`) for programs. [`llms.txt`](site/llms.txt) lists the Markdown pages.

## Please do not change the pages here

The pages are made by a program from the documentation source in the Sealward project, checked there, and copied here. The next copy overwrites every change that is made in this repository, so pull requests cannot be merged here.

Did you find a mistake? Open an issue, and give the address of the page. **Never write a password, a key or a token into an issue.** Everybody can read it.

## How the pages are published

A push to `main` starts [the workflow](.github/workflows/static.yml). It publishes the folder `site/` with GitHub Pages and builds nothing itself.

## Licence

The documentation is part of Sealward and has the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). The page [licences](https://docs.sealward.io/licences.html) lists the works of others, such as the fonts.
