/* Bismillah */

/*

OzdenUI for Tauri Website - Config - v26.11

The values of the site in one place: the brand, the links and the facts of the template (Tauri Starter,
04-templates/tauri-starter). The site is the sister of 03-webpages/webpage-basicjs (the same theme, header and build).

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
    familySelf: "tauri", // this site in the strip of the family (js/sections/family.js)
    templateName: "Tauri Starter", // the name of the app of the template (tauri.conf.json: productName)
    logoFile: "assets/ozdenui-tauri-dark.svg", // the logo of OzdenUI FOR TAURI (381 x 130), its version for the dark bar

    // *** PATHS: (relative to this page)
    rootPath: "./",
    imagesPath: "images/",

    // *** THE TEMPLATE:
    version: "0.1.0",
    tauriVersion: "2",
    rustVersion: "1.90",
    githubURL: "https://github.com/bug7a/ozdenui-tauri-template",
    releasesURL: "https://github.com/bug7a/ozdenui-tauri-template/releases/latest",
    useTemplateURL: "https://github.com/bug7a/ozdenui-tauri-template/generate",
    npmTemplate: "tauri", // npm create basicjs@latest my-app -- --template tauri

    // *** A REAL APP: Ozden DB, built on the plan of the template (js/sections/real-app.js)
    realAppURL: "https://bug7a.github.io/ozden-db/", // its website, with a live demo of its window
    realAppSourceURL: "https://github.com/bug7a/ozden-db",

    // *** THE HANDBOOK OF THE TEMPLATE: a page of this site (handbook/index.htm); its language follows the page.
    // WHY the file and not the folder: Live Server shows the list of a folder that has no index.html; GitHub Pages
    //     serves both, and the handbook page gives its own canonical address (handbook/).
    handbookURL: "handbook/index.htm",
    chapterCount: 11,
    // The rules for an AI assistant (AGENTS.md of the template) as a text of the site. _make-repo.sh --with-site
    // writes it, so it is there only on the published site: its button waits for CONFIG.siteURL.
    llmsFile: "llms.txt",

    // *** LINKS:
    basicjsURL: "https://bug7a.github.io/basic.js/", // the site of basic.js
    basicjsHandbookURL: "https://bug7a.github.io/basic.js-handbook/",
    componentsURL: "https://bug7a.github.io/js-components/",
    tauriURL: "https://tauri.app/",
    tauriPrerequisitesURL: "https://tauri.app/start/prerequisites/",
    tauriDistributeURL: "https://tauri.app/distribute/",
    tauriPluginsURL: "https://tauri.app/plugin/",
    rustupURL: "https://rustup.rs/",
    authorURL: "https://bug7a.github.io/",

    // *** FACTS: (the README of the template: macOS on Apple Silicon and Windows 11, November 2026)
    // WHY  : a number and its unit stay on one line
    appSize: "3.6 MB", // Tauri Starter.app on macOS, tauri-starter.exe on Windows
    dmgSize: "1.7 MB",
    setupSize: "1.4 MB", // the -setup.exe of Windows (NSIS)
    msiSize: "1.9 MB",
    firstBuildTime: "56 s", // the first cargo tauri dev on an Apple Silicon Mac
    // The crates of the first build: macOS 245, Windows 248, Linux 289
    cratesFrom: 250,
    cratesTo: 290,
    callTime: "1 ms",
    bigFolder: "100,000",
    bigFolderTime: "0.3 s",
    rustTests: 16, // cargo test on macOS and Linux (15 on Windows)
    projectTests: 6, // of them, the tests that read the page and Rust together (tests/project.rs)
    checkSteps: 24, // the PASS lines of the window check on macOS
    license: "Apache 2.0",

    // *** THE SECTIONS OF THE HEADER:
    navKeys: ["how", "why", "plugins", "download", "start"],

    // *** LANGUAGE:
    defaultLanguage: "en", // "tr", "en"
    // WHY the handbook page is to read the same key: a language chosen on one page holds on the other
    languageStorageKey: "bjstauri_lang",

    // *** SEO:
    // The published address of this page. "": not known yet (no canonical / hreflang / og:url until then).
    // _make-repo.sh --with-site of the template writes it.
    siteURL: "https://bug7a.github.io/ozdenui-tauri-template/",
    ogImage: "images/app-home.png",

    // *** BEHAVIOR:
    rebuildOnResizeDelay: 180, // ms: the page is built again when the width changes

};
