<div align="center">

<img src="docs/images/kingbot-icon.png" alt="KingBot icon: a steel knight-bot with a gold crown" width="96">

# KingBot

**Your own team of AI bots, in a chat app on your Windows PC.**

Give each bot a job, talk to it like a contact, and let KingBot, the chief, hand out the work.

[See what it does](#what-you-can-ask) · [Choose your AI](#choose-the-ai-for-each-bot) · [Build it](#build-it-on-windows) · [Privacy](#what-stays-on-your-pc)

![Platform](https://img.shields.io/badge/platform-Windows-0a141e?logo=windows&logoColor=dcae44)
![Licence](https://img.shields.io/badge/licence-Apache--2.0-dcae44)

</div>

![KingBot splits a bakery website launch into four jobs and gives each one to a bot](docs/images/chat.webp)

One assistant in one box gets messy fast. In KingBot, every bot in the sidebar is its own agent, with its own job, memory, AI model and
connected apps. Ask the right one, put a few of them in a group chat, or tell the chief and let it sort out who does what.

> **State: a hobby project.** It is a personal fork of [OpenMausBot](https://github.com/milind-soni/OpenMausBot), built and tested on
> Windows. There is no ready-made download yet, so you build it yourself.

## What you can ask

| You say | What happens |
|---|---|
| “I'm launching a website on Saturday. Get the team on it.” | The chief splits it into jobs and gives each one to a bot |
| “What do bakeries around here charge for sourdough?” | A research bot looks it up and answers with a table |
| “Build an order form and test it.” | A builder bot writes the files on your PC and runs them |
| “Sum up my email every weekday at 8.” | It becomes an automation that runs by itself while KingBot is open |
| “Make this sound warmer.” | A writing bot rewrites it in the tone you gave it |

| It looks things up | It can ask before it acts |
|---|---|
| ![A bot answers with a table of sourdough prices](docs/images/research.webp) | ![A bot wants to run a command, with the buttons Deny and Allow once](docs/images/approve.webp) |

**You decide how much each bot may do.** Choose *Ask for approval* and a bot stops for a yes before it runs a command or changes a file.
New bots start with *Full access*, so change that first for any bot that works with things you care about.

## Work as a team

| Bots talk in a group chat | Each one has its own model |
|---|---|
| ![Four bots report on their part of the work, and KingBot sums it up](docs/images/group.webp) | ![The model picker, with Claude and ChatGPT side by side](docs/images/models.webp) |

**Automations** run on a schedule, also with several bots at once:

![Four automations, such as a morning brief every weekday at 8](docs/images/automations.webp)

**The team map** shows who works where, and who reports to whom:

![Seven bots in three departments](docs/images/team-map.webp)

## Choose the AI for each bot

A strong model for the hard jobs, a cheaper or free one for the rest. You can switch in the middle of a chat.

| | How it connects | Where it runs |
|---|---|---|
| **Claude** | your own plan, through [Claude Code](https://claude.com/claude-code) | Anthropic |
| **ChatGPT** | your own plan, through [Codex](https://github.com/openai/codex) | OpenAI |
| **Grok** | your own login, through its command line tool | xAI |
| **Other services** | an API key, for anything that speaks the OpenAI format | that service |
| **Local models** | [Ollama](https://ollama.com) or [LM Studio](https://lmstudio.ai), no key | **your own PC** |

## The rest of it

- **Connected apps.** Bots can use the connectors of your Claude account and other MCP servers, such as Gmail, Notion, Slack or Google Drive.
- **Memory.** Each bot keeps notes in plain text files that you can read, change or delete.
- **Browser and computer.** A bot can work in a browser of its own, or on your PC when you allow it.
- **Voice.** Talk to a bot in a call, with your own key for the voice service.
- **Inbox.** Everything that waits for your answer, in one place.
- **Themes.** Frostkeep, in navy and gold, is the default. There are more than ten others:

![The same chat in four themes: Pop, Aurora, Atelier and Foundry](docs/images/themes.webp)

- **Bot heads.** Over 100 of them, so you can tell your bots apart at a glance.

<details>
<summary><b>See the bot heads</b></summary>

<br>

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

</details>

The chats in these pictures are made up. They were taken in a clean copy of the app with nobody's account connected.

## What stays on your PC

- Bots, chats, memory and settings are saved on your computer. There is no KingBot account and no KingBot server.
- What you write to a bot, and what it reads to do its job, goes to the AI you chose for it. With a local model, that is your own PC.
- Usage statistics, automatic updates and reports to the original project are switched off.

## Build it on Windows

You need [Git](https://git-scm.com/), [Node.js](https://nodejs.org/) 24 or newer and [pnpm](https://pnpm.io/). In PowerShell:

```powershell
git clone https://github.com/AlphaCookie19/KingBot-Public.git
cd KingBot-Public
pnpm install
pnpm package:win
```

The installer appears in the `release` folder as `KingBot-<version>-setup.exe`. Windows may warn you, because it is not signed: *More info*,
then *Run anyway*.

Then open KingBot, connect an AI, and tell the chief what you want done.

## What differs from OpenMausBot

| | |
|---|---|
| **Look** | The Frostkeep theme, the knight-bot logo and the extra bot heads |
| **Runs beside the original** | Its own name, install folder, data folder (`.kingbot`) and ports |
| **Quiet by default** | No usage statistics, automatic updates or outside reports |

Changes made for KingBot are marked with a `KINGBOT` or `PEAK FORK` comment in the code.

## Thanks and licence

- KingBot is built on **OpenMausBot** by Milind Soni and contributors, who made most of what it can do. It is licensed under **Apache-2.0**: see [LICENSE](LICENSE) and [NOTICE](NOTICE).
- Some bundled parts have their own licences, listed in [NOTICE](NOTICE) and [LICENSING.md](LICENSING.md).
- The original README, with the full feature guide, is in [docs/UPSTREAM-README.md](docs/UPSTREAM-README.md).
- KingBot is not affiliated with OpenMausBot, Anthropic, OpenAI, xAI or anyone else named here. The bot heads are original designs.
