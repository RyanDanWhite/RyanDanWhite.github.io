"use strict";

/* ==========================================================================
   WORKBENCH DRAWER AND THEME
   File: js/workbench.js

   Workbench: the personal start-page tools (search, bookmarks, clock,
   weather, scratchpad) in a drawer that slides in from the right.
   Closed by default; "Pin open on this device" keeps it open on load
   (saved in localStorage, so it only affects that browser).
   Open with the navbar button, "/" or Ctrl+K (Cmd+K on a Mac).

   Theme: dark by default; the navbar toggle switches to light and
   remembers the choice. The <head> script applies both before first paint.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const root = document.documentElement;

    function store(key, value) {
        try {
            if (value === null) {
                localStorage.removeItem(key);
            } else {
                localStorage.setItem(key, value);
            }
        } catch (error) {
            /* Storage blocked: the setting just won't persist. */
        }
    }


    /* ======================================================================
       THEME
       ====================================================================== */

    const themeToggle = document.getElementById("theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function currentTheme() {
        return root.dataset.theme === "light" ? "light" : "dark";
    }

    function showTheme() {
        const theme = currentTheme();
        const next = theme === "light" ? "dark" : "light";

        if (themeToggle) {
            themeToggle.setAttribute("aria-label", "Switch to " + next + " theme");
            themeToggle.title = "Switch to " + next + " theme";
        }

        if (themeColor) {
            themeColor.content = theme === "light" ? "#f6f6f4" : "#121212";
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const next = currentTheme() === "light" ? "dark" : "light";
            root.dataset.theme = next;
            store("site-theme", next);
            showTheme();
        });
    }

    showTheme();


    /* ======================================================================
       WORKBENCH
       ====================================================================== */

    const drawer = document.getElementById("workbench");
    const backdrop = document.getElementById("workbench-backdrop");
    const openButton = document.getElementById("workbench-toggle");
    const closeButton = document.getElementById("workbench-close");
    const pinBox = document.getElementById("workbench-pin");
    const searchInput = document.getElementById("search-input");

    if (!drawer || !openButton) {
        return;
    }

    let returnFocusTo = null;

    function isOpen() {
        return root.classList.contains("workbench-open");
    }

    function setOpen(open, options) {
        const settings = options || {};

        root.classList.toggle("workbench-open", open);
        drawer.inert = !open;
        openButton.setAttribute("aria-expanded", String(open));

        if (backdrop) {
            backdrop.hidden = !open;
        }

        if (open) {
            returnFocusTo = document.activeElement;

            if (settings.focusSearch && searchInput) {
                searchInput.focus({ preventScroll: true });
            }
        } else if (settings.restoreFocus && returnFocusTo && returnFocusTo.focus) {
            returnFocusTo.focus({ preventScroll: true });
        }
    }

    openButton.addEventListener("click", function () {
        setOpen(!isOpen(), { focusSearch: true });
    });

    if (closeButton) {
        closeButton.addEventListener("click", function () {
            setOpen(false, { restoreFocus: true });
        });
    }

    if (backdrop) {
        backdrop.addEventListener("click", function () {
            setOpen(false);
        });
    }

    /* Pin: remembered per browser. Pinning also opens it now. */

    const pinned = root.classList.contains("workbench-pinned");

    if (pinBox) {
        pinBox.checked = pinned;

        pinBox.addEventListener("change", function () {
            root.classList.toggle("workbench-pinned", pinBox.checked);
            store("workbench-pinned", pinBox.checked ? "true" : null);

            if (pinBox.checked) {
                setOpen(true);
            }
        });
    }

    setOpen(pinned);


    /* Keyboard: "/" or Ctrl/Cmd+K opens and focuses search; Escape closes. */

    function isTyping(target) {
        if (!target) {
            return false;
        }

        const tag = target.tagName;

        return target.isContentEditable ||
            tag === "INPUT" ||
            tag === "TEXTAREA" ||
            tag === "SELECT";
    }

    function gameIsRunning() {
        const overlay = document.getElementById("game-overlay");
        return overlay && overlay.classList.contains("active");
    }

    document.addEventListener("keydown", function (event) {
        if (gameIsRunning()) {
            return;
        }

        const commandK = (event.ctrlKey || event.metaKey) &&
            !event.altKey &&
            event.key.toLowerCase() === "k";

        const slash = event.key === "/" &&
            !event.ctrlKey && !event.metaKey && !event.altKey &&
            !isTyping(event.target);

        if (commandK || slash) {
            event.preventDefault();

            if (commandK && isOpen() && document.activeElement === searchInput) {
                setOpen(false, { restoreFocus: true });
            } else {
                setOpen(true, { focusSearch: true });
            }

            return;
        }

        if (event.key === "Escape" && isOpen()) {
            setOpen(false, { restoreFocus: true });
        }
    });

});
