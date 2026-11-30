/* Bismillah */

/*

config.js - Tauri Starter v0.1 (OzdenUI for Tauri)

THE HANDBOOK PAGE: its settings in one place. Texts: js/texts.js.
The chapters are the Markdown files of the handbook of the template (04-templates/tauri-starter/handbook), copied
into english/ and turkce/ by tools/update-handbook.sh of the site. The page reads them with fetch: open it with a
web server.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const CONFIG = {

    // *** BRAND:
    brandName: "OzdenUI for Tauri",
    version: "0.1.0", // the version of the template (src-tauri/Cargo.toml; js/config.js of the main page has it too)

    // *** PATHS:
    // The root of the site (the main page) from the address of this page: it is always <site>/handbook/.
    // WHY from the address and not a parent path written here: _make-standalone.sh lists a path that leaves the folder
    //     in the code; this one is read from the address, so nothing is listed and the logo comes from the site.
    siteRootURL: new URL(".", location.href).href.replace(/handbook\/$/, ""),
    logoFile: "", // written below: the logo of OzdenUI FOR TAURI in assets/ of the site (381 x 130, its version for a light ground)
    logoRatio: 381 / 130,
    // The chapters (Markdown), relative to this page; a folder for each language
    handbookPath: "./",
    languageFolders: {
        en: "english",
        tr: "turkce",
    },

    // *** CHAPTERS: (the order of the menu; group: js/texts.js -> groups; title: the name in the menu, else the title of the file)
    chapters: [
        { id: "start", file: "README.md", group: "start", title: { en: "Introduction", tr: "Giriş" } },
        { id: "getting-started", file: "01-getting-started.md", group: "basics" },
        { id: "the-project", file: "02-the-project.md", group: "basics" },
        { id: "the-page", file: "03-the-page.md", group: "basics" },
        { id: "commands", file: "04-commands.md", group: "rust" },
        { id: "events-and-state", file: "05-events-and-state.md", group: "rust" },
        { id: "plugins", file: "06-plugins.md", group: "rust" },
        { id: "the-window-and-the-app", file: "07-the-window-and-the-app.md", group: "app" },
        { id: "security", file: "08-security.md", group: "app" },
        { id: "tests-and-checks", file: "09-tests-and-checks.md", group: "shipping" },
        { id: "building-and-releasing", file: "10-building-and-releasing.md", group: "shipping" },
        { id: "troubleshooting", file: "11-troubleshooting.md", group: "shipping" },
    ],

    // *** LINKS:
    githubURL: "https://github.com/bug7a/ozdenui-tauri-template", // the repository of the template ("": not opened yet, the button is hidden; _make-repo.sh writes it)
    basicjsURL: "https://bug7a.github.io/basic.js/",
    componentsURL: "https://bug7a.github.io/js-components/",

    // *** LOADING:
    loadConcurrency: 4, // chapters read at the same time

    // *** LAYOUT:
    sidebarWidth: 280,
    headerHeight: 60,
    articleMaxWidth: 780,
    tocWidth: 220,
    drawerBreakpoint: 960, // under it the chapter list is a drawer opened with the menu button
    tocBreakpoint: 1280, // over it the "On this page" list is shown on the right

    // *** LANGUAGE:
    defaultLanguage: "en", // "tr", "en"
    languageStorageKey: "bjstauri_lang", // WHY the key of the main page: a language chosen on either page holds on both

    // *** SEO:
    // The published address of this page. "": not known yet (no canonical / hreflang / og:url until then).
    // _make-repo.sh --with-site writes it: the address of the site + "handbook/".
    siteURL: "https://bug7a.github.io/ozdenui-tauri-template/handbook/",
    ogImage: "images/app-home.png", // the link preview picture: the one of the main page (CONFIG.ogImage there)

    // *** BEHAVIOR:
    resizeDelay: 120,

};

CONFIG.logoFile = CONFIG.siteRootURL + "assets/ozdenui-tauri.svg";
