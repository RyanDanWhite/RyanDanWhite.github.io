#!/usr/bin/env node
/* ==========================================================================
   PUBLIC-SAFETY AND SCHEMA CHECK
   File: scripts/check-public.mjs

   Run before committing a change to data/projects.js or data/links.js:

       node scripts/check-public.mjs
       node scripts/check-public.mjs --deny "Name1,Name2"   # private terms

   It fails (exit code 1) when:
     - a project card is missing a required field or breaks the schema
     - a data file or the About text contains something that must never be
       public: IP addresses, internal hostnames, product or application
       names from work projects, or any extra term passed with --deny.

   Private terms (family names, employer names) are deliberately NOT kept
   in this public repo. Pass them with --deny or the PUBLIC_DENY variable
   (comma-separated). See docs/REFRESH.md.

   No dependencies; needs Node 18+.
   ========================================================================== */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];

function fail(where, message) {
    problems.push(`${where}: ${message}`);
}


/* --------------------------------------------------------------------------
   Load the data files the same way the browser does.
   -------------------------------------------------------------------------- */

function loadData(file) {
    const sandbox = { window: {} };
    vm.runInNewContext(readFileSync(join(root, file), "utf8"), sandbox, { filename: file });
    return sandbox.window;
}

const { SITE_PROJECTS: projects = [] } = loadData("data/projects.js");
const { SITE_LINKS: links = {} } = loadData("data/links.js");


/* --------------------------------------------------------------------------
   Project card schema
   -------------------------------------------------------------------------- */

const STATUSES = ["Live", "Active", "Building", "Playtesting", "Ongoing", "Planning", "Paused", "Archived"];

projects.forEach((card, index) => {
    const where = `data/projects.js card ${index + 1} (${card.name || "no name"})`;

    for (const field of ["name", "tagline", "status", "source", "updated"]) {
        if (typeof card[field] !== "string" || !card[field].trim()) {
            fail(where, `"${field}" is required`);
        }
    }

    if (!card.hidden && !(card.description || "").trim()) {
        fail(where, "a visible card needs a description");
    }

    if ((card.description || "").length > 420) {
        fail(where, `description is ${card.description.length} characters; keep it under 420 (two or three sentences)`);
    }

    if ((card.tagline || "").length > 100) {
        fail(where, "tagline should be one short line (under 100 characters)");
    }

    if (card.status && !STATUSES.includes(card.status)) {
        fail(where, `status "${card.status}" is not one of: ${STATUSES.join(", ")}`);
    }

    if (!Array.isArray(card.tags) || card.tags.length > 6) {
        fail(where, "tags must be a list of at most 6");
    }

    if (card.updated && !/^\d{4}-\d{2}-\d{2}$/.test(card.updated)) {
        fail(where, "updated must be YYYY-MM-DD");
    }

    for (const [label, url] of card.links || []) {
        if (!/^https:\/\//.test(url)) {
            fail(where, `link "${label}" must be a public https URL`);
        }
    }
});


/* --------------------------------------------------------------------------
   Public-safety scan
   -------------------------------------------------------------------------- */

const ALLOWED_HOSTS = new Set(["home.rdwnet.org"]);

const PATTERNS = [
    [/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, "IP address"],
    [/\b[a-z0-9-]+\.rdwnet\.org\b/gi, "RDWNET hostname"],
    [/\b[a-z0-9-]+\.(?:lan|local|internal|home\.arpa|corp)\b/gi, "internal hostname"],
    // Work-project product names Ryan asked to keep off the site (2026-12-06).
    [/\b(?:ServiceNow|SCCM|MECM|Azure|VMware|vSphere|vCenter|Intune)\b/gi, "product or application name"]
];

const extraTerms = [
    ...(process.env.PUBLIC_DENY || "").split(","),
    ...(() => {
        const i = process.argv.indexOf("--deny");
        return i > -1 ? (process.argv[i + 1] || "").split(",") : [];
    })()
].map((term) => term.trim()).filter(Boolean);

function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

for (const term of extraTerms) {
    PATTERNS.push([new RegExp(`\\b${escapeRegExp(term)}\\b`, "gi"), "private term"]);
}

/* Visible text only: the About section of index.html, plus both data files. */

const indexHtml = readFileSync(join(root, "index.html"), "utf8");
const aboutMatch = indexHtml.match(/<section id="about"[\s\S]*?<\/section>/);

const texts = [
    ["data/projects.js", JSON.stringify(projects)],
    ["data/links.js", JSON.stringify(links)],
    ["index.html #about", aboutMatch ? aboutMatch[0] : ""]
];

for (const [where, text] of texts) {
    for (const [pattern, kind] of PATTERNS) {
        for (const match of text.matchAll(pattern)) {
            if (ALLOWED_HOSTS.has(match[0].toLowerCase())) {
                continue;
            }
            fail(where, `${kind} "${match[0]}" must not be public`);
        }
    }
}


/* -------------------------------------------------------------------------- */

if (problems.length) {
    console.error(`check-public: ${problems.length} problem(s)\n`);
    problems.forEach((problem) => console.error(" - " + problem));
    process.exit(1);
}

const visible = projects.filter((card) => !card.hidden).length;
console.log(
    `check-public: OK (${projects.length} cards, ${visible} visible` +
    (extraTerms.length ? `, ${extraTerms.length} private terms checked` : ", no private terms given") +
    ")"
);
