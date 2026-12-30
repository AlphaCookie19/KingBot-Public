<div align="center">

<img src="docs/images/banner.png" alt="KingBot: your own team of AI bots, on your own PC" width="100%">

# KingBot

**A personal desktop app where you chat with a team of AI bots that run on your own PC.**

![Platform](https://img.shields.io/badge/platform-Windows-0a141e?logo=windows&logoColor=dcae44)
![Electron](https://img.shields.io/badge/Electron-desktop-2B2E3A?logo=electron&logoColor=9FEAF9)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Licence](https://img.shields.io/badge/licence-Apache--2.0-dcae44)

</div>

KingBot is a personal fork of [OpenMausBot](https://github.com/milind-soni/OpenMausBot) by Milind Soni.
Every bot in the sidebar is a real agent with its own personality, model and connected apps. You talk to them
like contacts, watch them work, and approve what matters. Everything runs on your own computer.

This is a hobby project, built and tested on Windows. It is not a company product and not affiliated with OpenMausBot,
Anthropic, OpenAI, xAI or anyone else named in the code.

## What KingBot adds

| | What you get |
|---|---|
| **New look** | **Frostkeep**, a deep navy and gold theme, is the default for new installs |
| **New logo** | A steel knight-bot with a gold crown, as the app icon and the one-line sidebar logo |
| **100+ bot heads** | Original chibi-style heads (heroes, mythical creatures, night creatures, critters, dinosaurs and more) drawn in code, so they stay sharp at any size |
| **Runs beside the original** | Its own name, install folder, data folder (`.kingbot`) and network ports, so it can be installed next to OpenMausBot without clashing |
| **Quiet by default** | Analytics, auto-updates and outside reports are turned off by default |
| **Local models** | Works with Ollama, LM Studio and any OpenAI-compatible endpoint, as well as the usual cloud agents |

Every KingBot change in the code is marked with a `KINGBOT` comment, so it is easy to see what differs from upstream.

## Screenshots

These were taken in a clean copy of the app with no accounts connected, so nothing personal shows.

**Welcome screen** (Frostkeep theme)

![KingBot welcome screen](docs/images/app-welcome.png)

**Chatting with your Chief of Staff bot**

![KingBot chat window](docs/images/app-chat.png)

**Picking a bot head**

![KingBot bot head picker](docs/images/app-bot-picker.png)

## Bot head gallery

Close-ups of some of the 100+ heads.

**Heroes** (crown, king, knight, archmage, ranger and more)

![Hero bot heads](docs/images/bot-heads-heroes.png)

**Mythical creatures**

![Mythical bot heads](docs/images/bot-heads-myth.png)

**Night creatures and legends**

![Night and legend bot heads](docs/images/bot-heads-night-and-legends.png)

**Critters**

![Critter bot heads](docs/images/bot-heads-critters.png)

**Dinosaurs**

![Dinosaur bot heads](docs/images/bot-heads-dinos.png)

All bot heads are original designs. They are not copies of characters from any game, show or franchise.

## Build it on Windows

You need [Git](https://git-scm.com/), [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/). In PowerShell:

```powershell
git clone https://github.com/AlphaCookie19/KingBot-Public.git
cd KingBot-Public
pnpm install
pnpm package:win
```

The installer appears in the `release` folder as `KingBot-<version>-setup.exe`.

## Credits and licence

- KingBot is built on **OpenMausBot** by Milind Soni and contributors, licensed under **Apache-2.0**. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
- Some bundled parts carry their own licences, listed in [NOTICE](NOTICE) and [LICENSING.md](LICENSING.md).
- The original OpenMausBot README, with its full feature guide, is kept in [docs/UPSTREAM-README.md](docs/UPSTREAM-README.md).
