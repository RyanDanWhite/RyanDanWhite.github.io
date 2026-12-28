/* ==========================================================================
   PROJECTS
   File: data/projects.js

   Edit this file to change the Projects showcase. Cards appear in this
   order. This site is public, so describe each project, never its
   internals: no IP addresses, internal hostnames, employer, product or
   application names, account names, family names or anything from a
   private repo that isn't meant to be shared.

   Fields
     name        Card title
     tagline     One line under the title
     description Two or three sentences
     status      Short label, e.g. "Live", "Active", "Building", "Paused"
     tags        Short list of tools or topics
     highlight   Optional: one line on what's new or happening now
     links       Optional: [["Label", "https://..."], ...] (public URLs only)
     source      Where the facts came from (not shown on the page): a local
                 project folder name, or "Ryan" for things he said directly
     updated     ISO date this card was last checked (YYYY-MM-DD)
     hidden      true keeps the card off the page (drafts, private work)

   Refreshing these cards is a repeatable procedure: see docs/REFRESH.md,
   then run `node scripts/check-public.mjs` before committing.
   ========================================================================== */

window.SITE_PROJECTS = [
    {
        name: "CMDB remediation pipeline",
        tagline: "Proves every system agrees on which servers actually exist.",
        description:
            "Pulls true inventory from the cloud and virtualization " +
            "platforms, then backup, endpoint-management and CMDB reports, " +
            "and normalizes them into a star schema. Anti-joins then find " +
            "servers a system is missing and servers a system still lists " +
            "as alive that no longer exist, so each gap can be remediated.",
        status: "Active",
        tags: ["PowerShell", "Star schema", "Anti-joins", "CMDB", "Data quality"],
        highlight:
            "In validation: teams are checking its output against their " +
            "current compliance process, while exceptions and crosswalks " +
            "clear false positives on the way to operational use.",
        links: [],
        source: "Ryan",
        updated: "2026-12-11"
    },
    {
        name: "RDWNET GitOps homelab",
        tagline: "My family's self-hosted home network, kept as code.",
        description:
            "One Proxmox server running the apps in Docker, a Raspberry Pi " +
            "that watches it, a Synology NAS for every file and an off-site " +
            "backup server. Single sign-on for the whole family, remote " +
            "access over Tailscale, a household budget kept as code, and " +
            "everything rebuildable from the repo.",
        status: "Active",
        tags: ["Proxmox", "OpenTofu", "Ansible", "Docker", "GitOps", "Renovate"],
        highlight:
            "This month: the budget became config applied on every " +
            "converge (replacing a custom finance app), meal plans fill " +
            "the grocery list, important papers are scanned and " +
            "searchable, a second household runs as its own site, and " +
            "every container image is pinned and updated by reviewed PRs.",
        links: [],
        source: "RDWNET",
        updated: "2026-12-28"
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
        highlight:
            "The whole house is now illustrated art, and kids can be " +
            "dressed in tops and bottoms that fit standing or sitting. " +
            "Next: the first build on her phone.",
        links: [],
        source: "opal_game",
        updated: "2026-12-28"
    },
    {
        name: "Hardware tinkering",
        tagline: "Small Wi-Fi sensor and automation builds for my smart home.",
        description:
            "ESP32 and ESP8266 boards running ESPHome, feeding Home " +
            "Assistant: a workbench sensor node, a four-zone plant " +
            "waterer with soil-moisture sensors, pumps and relays, and a " +
            "temperature- and humidity-controlled fermentation chamber. " +
            "Where I learn how the hardware under the software works.",
        status: "Building",
        tags: ["ESP32", "ESPHome", "Home Assistant", "Electronics", "IoT"],
        highlight:
            "First node is live: an ESP8266 on the workbench reporting " +
            "temperature and humidity. Build plans are written for the " +
            "plant waterer, the node's enclosure and the fermentation " +
            "chamber.",
        links: [],
        source: "hardware_tinkering",
        updated: "2026-12-28"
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
        source: "RyanDanWhite.github.io",
        updated: "2026-12-28"
    }
];
