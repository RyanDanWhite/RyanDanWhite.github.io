/* ==========================================================================
   BOOKMARKS AND CONTACT
   File: data/links.js

   Edit this file to change the Workbench bookmarks and the Email button.
   This site is public: never put private addresses, internal hostnames
   other than the one home portal, tokens or personal account URLs here.
   ========================================================================== */

window.SITE_LINKS = {

    /* Email for the hero's Email button. The button stays hidden while
       either part is empty. The address is split so it never appears
       whole in the page source, which cuts down scraper spam. */
    contact: {
        emailUser: "ryan.daniel.white",
        emailDomain: "gmail.com"
    },

    /* The one way into the home network. It only answers on home Wi-Fi
       or over Tailscale; sign-in is RDWNET's own (Authelia). */
    home: {
        title: "RDWNET",
        url: "https://home.rdwnet.org/",
        note: "Home dashboard. Works on home Wi-Fi or Tailscale."
    },

    groups: [
        {
            name: "Mail, Calendar & Tasks",
            links: [
                ["Gmail", "https://mail.google.com/"],
                ["Google Calendar", "https://calendar.google.com/"],
                ["Google Tasks", "https://tasks.google.com/"],
                ["Todoist", "https://todoist.com/app/"]
            ]
        },
        {
            name: "Dev",
            links: [
                ["GitHub", "https://github.com/RyanDanWhite"],
                ["Gist", "https://gist.github.com/"],
                ["Colab", "https://colab.research.google.com/"],
                ["Claude", "https://claude.ai/"],
                ["Cloudflare", "https://dash.cloudflare.com/"],
                ["DevDocs", "https://devdocs.io/"],
                ["MDN", "https://developer.mozilla.org/"]
            ]
        },
        {
            name: "Linux & Homelab",
            links: [
                ["Tailscale", "https://login.tailscale.com/admin/machines"],
                ["Arch Wiki", "https://wiki.archlinux.org/"],
                ["Self-Hosted Apps", "https://selfh.st/apps/"],
                ["Docker Hub", "https://hub.docker.com/"],
                ["ServeTheHome", "https://www.servethehome.com/"],
                ["GrapheneOS", "https://grapheneos.org/"]
            ]
        },
        {
            name: "Tools",
            links: [
                ["regex101", "https://regex101.com/"],
                ["crontab.guru", "https://crontab.guru/"],
                ["explainshell", "https://explainshell.com/"],
                ["CyberChef", "https://gchq.github.io/CyberChef/"],
                ["Squoosh", "https://squoosh.app/"],
                ["Can I Use", "https://caniuse.com/"],
                ["Excalidraw", "https://excalidraw.com/"],
                ["Obsidian Help", "https://help.obsidian.md/"]
            ]
        },
        {
            name: "Privacy",
            links: [
                ["Bitwarden", "https://vault.bitwarden.com/"],
                ["Cover Your Tracks", "https://coveryourtracks.eff.org/"],
                ["Privacy Guides", "https://www.privacyguides.org/"],
                ["Surveillance Self-Defense", "https://ssd.eff.org/"],
                ["Have I Been Pwned", "https://haveibeenpwned.com/"]
            ]
        },
        {
            name: "Garden & Weather",
            links: [
                ["NWS Cleveland", "https://www.weather.gov/cle/"],
                ["USDA Hardiness Zones", "https://planthardiness.ars.usda.gov/"],
                ["OSU Extension", "https://extension.osu.edu/"],
                ["Windy", "https://www.windy.com/"]
            ]
        },
        {
            name: "Money & Markets",
            links: [
                ["Vanguard", "https://investor.vanguard.com/"],
                ["TradingView", "https://www.tradingview.com/"],
                ["FRED", "https://fred.stlouisfed.org/"],
                ["SEC EDGAR", "https://www.sec.gov/edgar"]
            ]
        },
        {
            name: "Life",
            links: [
                ["Maps", "https://www.google.com/maps"],
                ["Amazon", "https://www.amazon.com/"],
                ["Walmart", "https://www.walmart.com/"]
            ]
        },
        {
            name: "About Ryan White",
            links: [
                ["LinkedIn", "https://www.linkedin.com/in/ryan-white-7a90b181/"],
                ["Facebook", "https://www.facebook.com/ryan.white.77128261/"]
            ]
        }
    ]
};
