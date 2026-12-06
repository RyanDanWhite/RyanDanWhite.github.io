"use strict";

/* ==========================================================================
   HOMEPAGE
   File: js/homepage.js

   Renders the bookmarks and Email button (data/links.js) and the projects
   (data/projects.js), and wires the search box, the date line and the
   "clear this site's saved data" button.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================================================
       HELPERS
       ====================================================================== */

    function element(tag, className, text) {
        const node = document.createElement(tag);

        if (className) {
            node.className = className;
        }

        if (text !== undefined && text !== null && text !== "") {
            node.textContent = text;
        }

        return node;
    }

    /* Only plain web links are rendered, so a typo in a data file can't
       turn into a javascript: or data: URL. */
    function safeUrl(url) {
        try {
            const parsed = new URL(url, window.location.href);

            return parsed.protocol === "https:" || parsed.protocol === "http:"
                ? parsed.href
                : null;
        } catch (error) {
            return null;
        }
    }

    function externalLink(label, url, className) {
        const href = safeUrl(url);

        if (!href) {
            return null;
        }

        const link = element("a", className, label);
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        return link;
    }


    /* ======================================================================
       BOOKMARKS
       ====================================================================== */

    const siteLinks = window.SITE_LINKS || {};

    const homeLink = document.getElementById("home-network");
    const home = siteLinks.home;

    if (homeLink && home && safeUrl(home.url)) {
        homeLink.href = safeUrl(home.url);
        homeLink.querySelector(".home-network-title").textContent = home.title || "Home";
        homeLink.querySelector(".home-network-note").textContent = home.note || "";
        homeLink.hidden = false;
    }

    const groupsContainer = document.getElementById("link-groups");

    if (groupsContainer && Array.isArray(siteLinks.groups)) {
        siteLinks.groups.forEach(function (group) {
            const box = element("section", "link-group");
            box.appendChild(element("h3", "link-group-name", group.name));

            const list = element("div", "link-group-links");

            (group.links || []).forEach(function ([label, url]) {
                const link = externalLink(label, url);

                if (link) {
                    list.appendChild(link);
                }
            });

            box.appendChild(list);
            groupsContainer.appendChild(box);
        });
    }


    /* ======================================================================
       EMAIL BUTTON
       ====================================================================== */

    const contact = siteLinks.contact || {};
    const emailButton = document.getElementById("cta-email");

    if (emailButton && contact.emailUser && contact.emailDomain) {
        emailButton.href = "mailto:" + contact.emailUser + "@" + contact.emailDomain;
        emailButton.hidden = false;
    }


    /* ======================================================================
       PROJECTS
       ====================================================================== */

    const projectGrid = document.getElementById("project-grid");
    const projects = (window.SITE_PROJECTS || []).filter(function (project) {
        return project && !project.hidden;
    });

    if (projectGrid) {
        projects.forEach(function (project) {
            const card = element("article", "project-card");

            const header = element("header", "project-card-header");
            header.appendChild(element("h3", "project-name", project.name));

            if (project.status) {
                const status = element("span", "project-status", project.status);
                status.dataset.status = project.status.toLowerCase();
                header.appendChild(status);
            }

            card.appendChild(header);

            if (project.tagline) {
                card.appendChild(element("p", "project-tagline", project.tagline));
            }

            if (project.description) {
                card.appendChild(element("p", "project-description", project.description));
            }

            if (project.highlight) {
                card.appendChild(element("p", "project-highlight", project.highlight));
            }

            if (Array.isArray(project.tags) && project.tags.length) {
                const tags = element("ul", "project-tags");
                tags.setAttribute("aria-label", "Built with");

                project.tags.forEach(function (tag) {
                    tags.appendChild(element("li", "", tag));
                });

                card.appendChild(tags);
            }

            const links = (project.links || [])
                .map(function ([label, url]) {
                    return externalLink(label + " ↗", url);
                })
                .filter(Boolean);

            if (links.length) {
                const linkRow = element("div", "project-links");
                links.forEach(function (link) {
                    linkRow.appendChild(link);
                });
                card.appendChild(linkRow);
            }

            projectGrid.appendChild(card);
        });

        if (!projects.length) {
            projectGrid.appendChild(element("p", "project-empty", "Projects coming soon."));
        }
    }


    /* ======================================================================
       SEARCH
       One box, two engines. Enter uses Google.
       ====================================================================== */

    const searchForm = document.getElementById("search");
    const searchInput = document.getElementById("search-input");

    const engines = {
        google: function (query) {
            return "https://www.google.com/search?q=" + encodeURIComponent(query);
        },
        wikipedia: function (query) {
            return "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(query);
        }
    };

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const query = searchInput.value.trim();

            if (!query) {
                searchInput.focus();
                return;
            }

            const submitter = event.submitter;
            const engine = engines[submitter && submitter.dataset.engine] || engines.google;

            window.open(engine(query), "_blank", "noopener");
        });
    }


    /* ======================================================================
       DATE LINE (the clock itself is in startpage.js)
       ====================================================================== */

    const dateLine = document.getElementById("clock-date");

    function updateDate() {
        if (dateLine) {
            dateLine.textContent = new Date().toLocaleDateString([], {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            });
        }
    }

    updateDate();
    setInterval(updateDate, 60 * 1000);


    /* ======================================================================
       CLEAR SAVED DATA
       For a borrowed or public computer: removes the scratchpad, the weather
       cache and anything else this site saved in the browser.
       ====================================================================== */

    const clearButton = document.getElementById("clear-site-data");
    const clearStatus = document.getElementById("clear-site-data-status");

    if (clearButton) {
        clearButton.addEventListener("click", function () {
            try {
                localStorage.clear();
                sessionStorage.clear();
            } catch (error) {
                /* Storage may be blocked; nothing was saved then. */
            }

            const scratchpad = document.getElementById("scratchpad");

            if (scratchpad) {
                scratchpad.value = "";
            }

            if (clearStatus) {
                clearStatus.textContent = "Cleared. Close the tab when you're done.";
            }
        });
    }

});
