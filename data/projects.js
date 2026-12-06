/* ==========================================================================
   PROJECTS
   File: data/projects.js

   Edit this file to change the Projects showcase. Cards appear in this
   order. This site is public, so describe each project, never its
   internals: no IP addresses, internal hostnames, account names, family
   details or anything from a private repo that isn't meant to be shared.

   Fields
     name        Card title
     tagline     One line under the title
     description Two or three sentences
     status      Short label, e.g. "Live", "Active", "Building", "Paused"
     tags        Short list of tools or topics
     highlight   Optional: one line on what's new or happening now
     links       Optional: [["Label", "https://..."], ...] (public URLs only)
     updated     ISO date this card was last checked (YYYY-MM-DD)
     hidden      true keeps the card off the page (drafts, private work)
   ========================================================================== */

window.SITE_PROJECTS = [
    {
        name: "RDWNET",
        tagline: "My family's self-hosted home network, kept as code.",
        description:
            "One Proxmox server running the apps in Docker, a Raspberry Pi " +
            "that watches it, a Synology NAS for every file and an off-site " +
            "backup server. Single sign-on for the whole family, remote " +
            "access over Tailscale, and everything rebuildable from the repo.",
        status: "Active",
        tags: ["Proxmox", "Docker", "Ansible", "OpenTofu", "Tailscale", "Authelia"],
        highlight:
            "Music moved off Spotify: 6,032 plays of streaming history " +
            "imported into Navidrome.",
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "Quant lab",
        tagline: "A nightly research lab for simple investing rules.",
        description:
            "Collects free market and macro data every night and tests " +
            "well-documented allocation rules (trend, momentum, " +
            "diversification) against buy-and-hold, after trading costs. " +
            "A research tool, not advice, and it never places trades.",
        status: "Building",
        tags: ["Python", "DuckDB", "FRED", "Backtesting"],
        highlight: "Milestone 1: five rules benchmarked against VTI and 60/40.",
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "Dollhouse game",
        tagline: "A 2D paper-doll sandbox for Android.",
        description:
            "A digital dollhouse built in Godot: drag, dress, feed and play " +
            "with characters and pets across a house and a mall, designed " +
            "around playtests with its one very important player.",
        status: "Playtesting",
        tags: ["Godot 4.5", "GDScript", "Android"],
        highlight: "Next: the first build on a phone.",
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "This start page",
        tagline: "The page you're looking at.",
        description:
            "A dependency-free homepage: bookmarks for any device, live " +
            "weather with a garden frost check, a browser fingerprint " +
            "mirror, a few utilities and one hidden surprise.",
        status: "Live",
        tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        links: [
            ["Source", "https://github.com/RyanDanWhite/RyanDanWhite.github.io"]
        ],
        updated: "2026-12-06"
    },
    {
        name: "Hardware tinkering",
        tagline: "Details coming soon.",
        description: "",
        status: "Planning",
        tags: [],
        links: [],
        updated: "2026-12-06",
        hidden: true
    },
    {
        name: "CMDB Remediation",
        tagline: "Details coming soon.",
        description: "",
        status: "Active",
        tags: [],
        links: [],
        updated: "2026-12-06",
        hidden: true
    }
];
