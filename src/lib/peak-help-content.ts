// PEAK FORK: the words on Settings → "KingBot help".
//
// This is plain English on purpose, kept in one file so anyone can update it without touching the page code
// (src/components/settings/pages/PeakHelpPage.tsx draws it). It isn't put through the language files: the help is
// in English only. To change a section, edit its text below; to add one, add an entry
// to PEAK_HELP. Each `points` item is one bullet. Keep it short.

export interface PeakHelpSection {
  /** Used as the section's anchor; letters and dashes only. */
  id: string;
  title: string;
  /** An opening line under the title (optional). */
  intro?: string;
  points: readonly string[];
}

export const PEAK_HELP_CREDITS = {
  madeBy: "AlphaCookie19",
  team: "Personal project",
  builtWith: "Built with Claude (Anthropic)",
  basedOn: "Based on OpenMausBot by Milind Soni and contributors, under the Apache 2.0 licence",
} as const;

export const PEAK_HELP: readonly PeakHelpSection[] = [
  {
    id: "what",
    title: "What KingBot is",
    intro: "KingBot is a personal desktop app for running helper bots that use your Claude subscription.",
    points: [
      "Each bot has its own job (for example link checks, drafting emails or Notion tasks) and can work in group chats with other bots.",
      "It runs on your computer and signs in with your own Claude account. There's no shared KingBot server and no extra subscription.",
      "Bots reach Notion, Gmail, Google Drive, Slack, Ahrefs and the rest through the connectors already on your claude.ai account.",
    ],
  },
  {
    id: "how-built",
    title: "How it was built",
    points: [
      "KingBot is our own copy (a \"fork\") of the open-source OpenMausBot project, so we keep it even if MausBot changes, closes or starts charging.",
      "Under the hood: an Electron desktop app, a small Node.js server that runs on your computer, and a React screen. The AI work is done by Claude Code with your sign-in.",
      "Every change we made is marked in the code with a \"PEAK FORK\" comment, so a person can find and undo it without AI help.",
    ],
  },
  {
    id: "changes",
    title: "What we changed",
    points: [
      "Look: an ice-blue and gold \"Frostkeep\" theme is the default, and the dark navy and gold \"Peak\" theme and the others are under Settings → Appearance (more themes are on the way).",
      "Name and icon: the app, the window and the built-in helper are called KingBot, with the Peak logo as the app icon.",
      "Bot heads: new sticker-style heads (Peak, Kitten, Heart and Rocker), retuned colours, and new faces: pouty, wide-eyed, wink, heart eyes, star eyes and cool sunglasses. New bots start as a gold Peak.",
      "Privacy: the features listed below are switched off for good in our builds.",
      "Removed: MausBot's paid Cloud (sign-in, plans, Add a Cloud, cloud desktops), update checks, phone pairing, its email sign-up, What's new and offer popups, the hosted phone relay and the sample apps.",
      "Connect apps opens on MCP servers (in gold), the Claude connectors we use.",
      "Kept as they were: every bot, chat, skill and connector feature. We changed the look and the privacy settings, not how the bots work.",
    ],
  },
  {
    id: "switched-off",
    title: "Switched off for security",
    intro: "These are off in every KingBot install, and nobody can switch them on from inside the app.",
    points: [
      "Usage analytics: the original app sends how it's used to an analytics service (PostHog). Off, so nothing about your use leaves your computer.",
      "Automatic updates: the original app downloads new versions from MausBot by itself. Off, so only versions we build and send out get installed.",
      "Reports to the MausBot team: problem reports and feedback that would go to MausBot's developers. Off.",
      "Downloads from the MausBot project: news, model lists and release notes fetched from MausBot at start-up. Off, so the app makes no outside connections when it opens.",
      "Turning one back on means building a new installer with a security code set.",
    ],
  },
  {
    id: "remember",
    title: "Things to remember",
    points: [
      "Sign in with your own Claude account. Bots use your plan's limits, so big jobs use more of your allowance.",
      "The badge at the top of each chat (e.g. \"92% left 5h | 35% left this week\") is how much of your Claude account's 5-hour and weekly allowance is left. It counts everything on the account, not just KingBot. Click it for details; turn it off in Settings → Appearance.",
      "Updates don't install themselves. When there's a new version you'll get a new installer; run it over the old one and your bots and chats stay.",
      "On a Mac, open the .dmg and drag KingBot into Applications. The first time, macOS says it can't check the app: click Done, then System Settings → Privacy & Security → Open Anyway. Your bots, chats and settings stay in .openmausbot in your home folder.",
      "On Windows, the installer suggests a folder on C:, but Browse… lets you put KingBot on any drive. Installed elsewhere, your bots, chats and settings go in a \"KingBot Data\" folder next to the app (for example D:\\Apps\\KingBot Data), and updates never touch it. With the suggested folder they stay in .openmausbot in your user folder.",
      "There's no KingBot sign-in or paid plan. Only your Claude account matters.",
      "To reach your bots from a phone, use the same Wi-Fi or Tailscale (Settings → Devices).",
      "Composio is optional. Connectors from your claude.ai account work without it.",
      "Your bots, chats and settings are saved on your own computer in the .openmausbot folder in your user folder. Back it up under Settings → Import & export.",
      "Bots act with your accounts. Check drafts before they're sent and keep bots read-only where they only need to look things up.",
    ],
  },
  {
    id: "where-saved",
    title: "Where your things are saved",
    intro: "Everything you make in KingBot stays on your own PC. Your Claude account doesn't fill up with it.",
    points: [
      "Bots, chats, group chats, threads, skills made in KingBot, routines, bot memory and files bots create: all in KingBot's data folder on this PC (.openmausbot in your user folder, or \"KingBot Data\" next to the app if you installed it on another drive).",
      "None of it appears on claude.ai: no new chats, no new skills there. Other people using the same Claude account don't see it either.",
      "Your Claude account only gives KingBot its sign-in, its usage allowance and your claude.ai connectors.",
      "Claude Code keeps short logs of each bot run in the .claude folder in your user folder. They stay on this PC and are safe to delete.",
      "\"Also use my Claude Code skills\" (in Connect apps) only reads the skills already in .claude\\skills on this PC. KingBot never adds skills there.",
    ],
  },
  {
    id: "shared-account",
    title: "If several people share one Claude account",
    points: [
      "Usage is shared: every bot on every PC uses the same plan allowance. When it runs out, everyone's bots wait until it resets.",
      "Connectors are shared: bots reach the Gmail, Notion, Slack or Drive connected to that account, whoever's PC they run on. Only connect what everyone on the account should be able to use.",
      "Each person's bots and chats still stay on their own PC.",
      "The cleanest setup is one Claude seat per person.",
    ],
  },
  {
    id: "connectors",
    title: "Using your claude.ai connectors",
    points: [
      "Connect apps on claude.ai (Settings → Connectors) first: Notion, Gmail, Google Drive, Slack, Ahrefs and so on.",
      "In KingBot, open Connect apps → MCP servers and switch on \"Also use my Claude Code MCP servers\". Without it, bots can't see your connectors.",
      "Then, in each bot's settings, switch on only the connectors that bot needs.",
      "Bots ask before changing things outside KingBot. Read the approval card before you allow it.",
    ],
  },
  {
    id: "help",
    title: "If something goes wrong",
    points: [
      "First try quitting KingBot fully and opening it again.",
      "Settings → This app has the version number, diagnostics and logs. Send those to whoever builds the app.",
      "If Claude stops answering, check you're still signed in to Claude and haven't hit your plan's usage limit.",
      "If a connector fails, check it's still connected on claude.ai and switched on for that bot.",
    ],
  },
];
