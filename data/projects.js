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
        name: "CMDB reconciliation pipeline",
        tagline: "Makes the CMDB match reality.",
        description:
            "Reconciles configuration records against what the backup " +
            "system actually protects, flags every mismatch, and produces " +
            "clean, reviewable import files so fixes are repeatable " +
            "instead of hand-edited.",
        status: "Active",
        tags: ["PowerShell", "CSV", "CMDB", "Data quality"],
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "RDWNET GitOps homelab",
        tagline: "My family's self-hosted home network, kept as code.",
        description:
            "One Proxmox server running the apps in Docker, a Raspberry Pi " +
            "that watches it, a Synology NAS for every file and an off-site " +
            "backup server. Single sign-on for the whole family, remote " +
            "access over Tailscale, and everything rebuildable from the repo.",
        status: "Active",
        tags: ["Proxmox", "OpenTofu", "Ansible", "Docker", "Traefik", "GitOps"],
        highlight:
            "Music moved off Spotify: 6,032 plays of streaming history " +
            "imported into Navidrome.",
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "ETF & macro research pipeline",
        tagline: "A nightly research lab for simple investing rules.",
        description:
            "Collects free market and macro data every night and tests " +
            "well-documented allocation rules (trend, momentum, " +
            "diversification) against buy-and-hold, after trading costs. " +
            "A research tool, not advice, and it never places trades.",
        status: "Building",
        tags: ["Python", "Yahoo Finance", "FRED", "DuckDB"],
        highlight: "Milestone 1: five rules benchmarked against VTI and 60/40.",
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "A game studio of two",
        tagline: "Building an Android game with my daughter as creative director and lead playtester.",
        description:
            "Drag, dress, feed and play with characters and pets across a " +
            "house and a mall. Built in Godot with a design doc, roadmap, " +
            "automated tests in CI, and a playtest log where my daughter's " +
            "feedback decides what gets built next.",
        status: "Playtesting",
        tags: ["Godot 4.5", "GDScript", "Android", "CI", "Playtesting"],
        highlight: "Next: the first build on her phone.",
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "Hardware tinkering",
        tagline: "Personal electronics and hardware projects.",
        description:
            "Where I take things apart, build small devices and learn how " +
            "the hardware under the software actually works.",
        status: "Ongoing",
        tags: ["Electronics", "Hobby"],
        links: [],
        updated: "2026-12-06"
    },
    {
        name: "This site",
        tagline: "Portfolio up front, personal start page on demand.",
        description:
            "Dependency-free HTML, CSS and JavaScript: a Workbench drawer " +
            "with my bookmarks, live weather and a frost check, client-side " +
            "network utilities, a browser fingerprint mirror, light and " +
            "dark themes, and one hidden surprise.",
        status: "Live",
        tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        links: [
            ["Source", "https://github.com/RyanDanWhite/RyanDanWhite.github.io"]
        ],
        updated: "2026-12-06"
    }
];
