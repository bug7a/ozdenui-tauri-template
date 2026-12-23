/* Bismillah */

/*

OzdenUI for Tauri Website - Texts - v26.11

The texts of the page in English and Turkish (the same keys). TEXTS.fill(text) writes the facts of CONFIG into
{version}, {tauri}, {rust}, {app}, {dmg}, {setup}, {msi}, {firstBuild}, {cratesFrom}, {cratesTo}, {call}, {big},
{bigTime}, {tests}, {projectTests}, {checkSteps}, {chapters}, {license}, {name}.
The facts come from the README of the template: a text here says the same as the README and AGENTS.md.
  (a no-break space) keeps a number and its unit on one line.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const TEXTS = {

    en: {

        htmlLang: "en",
        pageTitle: "OzdenUI for Tauri – Desktop apps made of OzdenUI and Rust",
        pageDescription: "A Tauri 2 template: the window is an OzdenUI page (basic.js and its components), the work is done in Rust. A 3.6 MB app on macOS and Windows, tests in the real window, a handbook of 11 chapters and the rules for an AI assistant. No npm and no build step for the page.",
        languageButton: "TR",
        languageHint: "Türkçe",
        nav: { how: "How it works", why: "Why", plugins: "Plugins", download: "Demo", start: "Start" },
        navBasicJs: "basic.js",
        navHandbook: "Handbook",
        navBasicJsHandbook: "basic.js handbook",
        navComponents: "Components",
        menu: "Menu",
        copy: "Copy",
        copied: "The code is copied.",
        copyFailed: "The code could not be copied.",

        // HERO
        heroEyebrow: "v{version} · Tauri {tauri} · macOS, Windows, Linux",
        heroTitle: "Desktop apps made of OzdenUI and Rust",
        heroLead: "A Tauri template: the window is an OzdenUI page (basic.js and its components), the work that touches the computer is done in Rust. Write the interface in plain JavaScript and ship a small app for three systems.",
        heroPrimary: "Get started",
        heroSecondary: "Download the demo",
        heroFacts: ["a {app} app on macOS and Windows", "no npm, no build step for the page", "{tests} tests and a window check", "a handbook of {chapters} chapters", "{license}"],
        heroShotAlt: "The window of Tauri Starter on macOS: a top bar with the buttons Up, Home, Open... and Sizes, the path of the folder, a Hidden files check box, a table of the folders and files with their kind, size and date, and a status bar.",

        // HOW: THE PAGE ASKS, RUST ANSWERS
        howEyebrow: "How it works",
        howTitle: "The page asks, Rust answers",
        howLead: "A function of Rust becomes a command; the page calls it by its name and gets a promise. The answer is a plain object; an Err of Rust is the error of the promise, as a text.",
        howPoints: [
            { title: "One door to Rust", text: "Every call to Rust is in <code>ui/backend.js</code>. In a browser it gives sample folders, so the view is drawn and tried without Rust." },
            { title: "The names match", text: "<code>showHidden</code> in JavaScript is <code>show_hidden</code> in Rust, and the fields of the answer come in camelCase (<code>isFolder</code>): Tauri matches them." },
            { title: "The window never waits", text: "<code>#[tauri::command(async)]</code> runs the command off the main thread: a slow folder does not stop the window." },
        ],

        // EVENTS
        eventsEyebrow: "Events",
        eventsTitle: "Rust tells the page how it goes",
        eventsLead: "A long job runs in a thread of Rust and sends events; the page listens and shows each result as it comes. \"Sizes\" measures every folder and fills the rows one by one.",
        eventsPoints: [
            "progress at most every 100 ms: a million files do not flood the page",
            "a job number in every event: an old job is not shown",
            "Stop sets a flag that the thread reads",
        ],
        eventsShotAlt: "The window of Tauri Starter after Sizes: every folder row shows its size, and the status bar says how many bytes in how many files Rust measured.",

        // WHY
        whyEyebrow: "Why",
        whyTitle: "Small, fast, and plain JavaScript",
        why: [
            { icon: "feather", title: "A few megabytes", text: "The app is {app} on macOS and Windows, its installers {setup} to {msi}: Tauri uses the web view of the system instead of carrying a browser in every app." },
            { icon: "bolt", title: "Fast to the screen", text: "A call to Rust and back takes about {call}. A folder of {big} entries reaches the page in {bigTime}; the table draws only the rows that are seen." },
            { icon: "code", title: "No build step for the page", text: "<code>ui/</code> is plain files: basic.js, its components and your code. Save a file and the window reloads. No npm, no bundler." },
            { icon: "shield", title: "Safe by default", text: "The page runs only the scripts of the app, under a strict security policy, and uses only what its capabilities file allows. The window check proves it." },
        ],

        // SPEED
        speedEyebrow: "Measured",
        speedTitle: "Large folders, at once",
        speedLead: "The release build on a Mac with Apple M1 and 8 GB, in November 2026. Rust reads the folder, the answer goes to the page as JSON, and SmartTable draws the rows.",
        speedColumns: ["A folder of", "Rust reads it", "On the page", "On the screen"],
        speedRows: [
            ["23 entries", "0.3 ms", "1 ms", "80 ms"],
            ["932 entries", "5 ms", "6 ms", "66 ms"],
            ["10,000 entries", "22 ms", "29 ms", "62 ms"],
            ["100,000 entries", "226 ms", "302 ms", "89 ms"],
        ],
        speedNote: "\"Sizes\" measured <code>/usr</code> (68,000 files, 3.2 GB) in 1.7 s, with 17 progress events, and the page drew 60 frames a second meanwhile.",

        // PLUGINS
        pluginsEyebrow: "Plugins",
        pluginsTitle: "The dialogs of the system, with no Rust to write",
        pluginsLead: "A plugin of Tauri brings its own Rust code and its own JavaScript. One command adds it, and the page calls it like a command: the \"Open...\" button of the template opens the folder dialog of the system this way.",
        pluginsSteps: ["Add the plugin", "What the command wrote", "Call it from the page"],
        pluginsOthersTitle: "Other official plugins, the same way",
        pluginsOthers: ["notification", "clipboard-manager", "fs", "store", "opener", "global-shortcut", "window-state", "updater"],
        pluginsMore: "All plugins",

        // CHECKS: TESTS AND SECURITY
        checksEyebrow: "Tested",
        checksTitle: "Checked in its real window",
        checksLead: "The template comes with its tests. They run on your computer in seconds, and on GitHub at every push.",
        checksPoints: [
            "<code>cargo test</code>: {tests} tests, the work of the commands and {projectTests} tests that read the page and Rust together: a command the page calls that Rust does not have, a plugin without its permission, a script written into the page or loaded from the web",
            "the window check opens the real window, uses the page as a person would and prints a PASS line for every step: {checkSteps} on macOS",
            "<code>tests.yml</code> runs the format, clippy, the tests and the window check on Linux, macOS and Windows at every push",
            "a feature of yours gets its own step in <code>checks/window-check.js</code>",
        ],
        securityTitle: "Safe by default",
        securityText: "The page can reach Rust, and Rust can reach the computer. So the page lives in a small room:",
        securityPoints: [
            "the security policy (CSP): scripts only from the files of the app; no <code>eval</code>, no script made from a text, no script from the web",
            "styles from code (basic.js writes them), pictures from the app and from <code>data:</code> addresses (the icons are SVG texts), and the calls to Rust",
            "the capabilities file: the core of Tauri and only the folder dialog of the plugin (<code>dialog:allow-open</code>); a new plugin adds its own line",
            "a name that comes from Rust is shown as text (<code>plainText</code>): a file named like an HTML tag stays a name",
        ],
        securityNote: "<code>list_folder</code> reads any folder the page asks for: right for a file browser, a thing to limit in another app (chapter 8 of the handbook).",

        // DOWNLOAD
        downloadEyebrow: "Try it first",
        downloadTitle: "The demo, ready to open",
        downloadLead: "The app of the template, built by GitHub Actions for each system. No Rust is needed to try it.",
        downloadButton: "Download",
        systems: [
            { icon: "apple", name: "macOS", files: ".dmg", note: "Apple Silicon and Intel" },
            { icon: "windows", name: "Windows", files: "-setup.exe · .msi", note: "Windows 10 and 11 (WebView2)" },
            { icon: "linux", name: "Linux", files: ".AppImage · .deb · .rpm", note: "WebKitGTK 4.1" },
        ],
        downloadNote: "The demo is not signed with a certificate, so the system asks once before it opens it. macOS: System Settings > Privacy & Security > \"Open Anyway\" (macOS 15 and newer; on older ones: right click on the app > Open). Windows: \"More info\" > \"Run anyway\". A certificate of your own removes the question (see the questions below).",

        // START
        startEyebrow: "Get started",
        startTitle: "Four steps",
        steps: [
            { title: "Make your copy", text: "With the <b>Use this template</b> button on GitHub, or with npm. Both give the same folder; npm is used only for this step." },
            { title: "Set up Rust, once", text: "Rust {rust} or newer, the tools of your system and the Tauri CLI. macOS: <code>xcode-select --install</code>. Windows: the C++ Build Tools of Microsoft and WebView2. Linux: a few packages (the README lists them)." },
            { title: "Run it", text: "A window opens. A change in <code>ui/</code> reloads it; a change in <code>src-tauri/src/</code> compiles and starts the app again. The page opens in a browser too, with sample folders." },
            { title: "Build the app", text: "The app and its installers for the system you are on, in <code>src-tauri/target/release/bundle/</code>: <code>.app</code> and <code>.dmg</code>, <code>-setup.exe</code> and <code>.msi</code>, or <code>.deb</code>, <code>.rpm</code> and <code>.AppImage</code>." },
        ],
        startUseTemplate: "Use this template",
        startPrerequisites: "Prerequisites of Tauri",
        startNote: "The first run compiles about {cratesFrom} to {cratesTo} crates ({firstBuild} on an Apple Silicon Mac, some minutes on a slower computer); the next runs take seconds.",

        // LEARN: THE HANDBOOK AND AN AI ASSISTANT
        learnEyebrow: "The handbook",
        learnTitle: "Learn it step by step",
        learnLead: "{chapters} chapters, in English and Turkish, from the first run to a release. Each pattern step by step, with a new command, a new event and a second plugin.",
        chapters: [
            { title: "Getting started", text: "Rust, the tools of your system, the Tauri CLI and the first run" },
            { title: "The project", text: "every file, tauri.conf.json and Cargo.toml; make it your own" },
            { title: "The page", text: "basic.js, its components and the rules of the page in the app" },
            { title: "Commands", text: "the page asks, Rust answers: a new command, step by step" },
            { title: "Events and state", text: "a long job in a thread, its events and the state of the app" },
            { title: "Plugins", text: "cargo tauri add, the dialogs of the system and a second plugin" },
            { title: "The window and the app", text: "the window, from tauri.conf.json and from the page" },
            { title: "Security", text: "the security policy and the capabilities, part by part" },
            { title: "Tests and checks", text: "cargo test, the window check, the workflow, an AI assistant" },
            { title: "Building and releasing", text: "the installers, the version, the workflow and signing" },
            { title: "Troubleshooting", text: "what you see, why, and what to do" },
        ],
        learnButton: "Read the handbook",
        learnNote: "The same chapters are in <code>handbook/</code> of every copy, as Markdown files.",
        agentsTitle: "With an AI assistant",
        agentsText: "<code>AGENTS.md</code> is what an AI assistant (Claude Code, Codex, Cursor, Copilot...) must know to change the app: where the truth is, the three patterns, the rules of a basic.js page, the mistakes to avoid and the checks to run before it says it is done. Claude Code reads it through <code>CLAUDE.md</code> (one line: <code>@AGENTS.md</code>); most other tools read <code>AGENTS.md</code> by themselves. An assistant that can not read the files (a chat) reads the same text on this site: <code>llms.txt</code>.",
        agentsKeep: "Keep <code>AGENTS.md</code> true when your app grows: a new pattern or a rule of your own goes there.",

        // INSIDE
        insideEyebrow: "Inside",
        insideTitle: "Two folders: the page and Rust",
        insideLead: "The page is in ui/, the Rust side in src-tauri/. Three working examples show the three ways they work together: a command, events and a plugin. Take out the ones you do not need.",
        tree: {
            ui: "the page: what the window shows",
            index: "loads the files below, in this order",
            backend: "every call to Rust, every event of Rust",
            app: "the page, example 1 (Folders) and 3 (Open...)",
            sizes: "example 2 (Sizes)",
            theme: "the light and the dark look",
            basic: "basic.js (a copy, no npm)",
            comp: "the components, in one file",
            srcTauri: "the Rust side",
            cargo: "the name and the version of the app, the crates",
            conf: "the window, the security policy, the installers",
            capabilities: "what the page may use",
            main: "starts the app: the plugin, the state, the commands",
            files: "list_folder, and its tests",
            sizesRs: "measure_folder, stop_measure, the events",
            themeRs: "opens the window in the color of the page",
            check: "the window check (only with its feature)",
            projectTests: "the tests that read the page and Rust together",
            windowCheck: "the steps of the window check",
            workflows: "GitHub Actions",
            testsYml: "every push: the tests, on three systems",
            buildYml: "a tag: the installers, in a draft release",
            handbook: "the handbook (English, turkce/)",
            readme: "every step, in detail",
            agents: "the rules for an AI assistant",
            license: "Apache 2.0",
        },
        ownTitle: "Make it your own",
        ownSteps: [
            "<code>tauri.conf.json</code>: <code>productName</code>, your <code>identifier</code> (Ex: <code>com.yourname.notes</code>), the window and <code>bundle</code>.",
            "<code>Cargo.toml</code>: the name, the version, the description, the authors.",
            "The icon: <code>cargo tauri icon my-icon.svg</code> in <code>src-tauri/</code> writes every size.",
            "The page: <code>ui/app.js</code> (<code>start()</code> runs first). <code>ui/backend.js</code> stays the one place that calls Rust.",
            "Another component: its file from <code>comp/</code> of js-components into <code>ui/comp/</code>, and its script line after <code>components.min.js</code>.",
            "Without an example: take out its files and its lines (the README lists them). <code>cargo test</code> and the window check tell what is left.",
        ],

        // SHIP
        shipEyebrow: "Ship it",
        shipTitle: "One tag, three systems",
        shipLead: "Write the version in Cargo.toml, then push a tag of the same version. GitHub builds the app for macOS (Apple Silicon and Intel), Windows and Linux, and puts the installers into a draft release.",
        shipPoints: [
            "no Windows or Linux computer is needed",
            "the workflow stops when the tag is not the version of Cargo.toml",
            "the release stays a draft until you publish it",
            "\"Run workflow\" builds the same files without a release",
        ],

        // A REAL APP
        realAppEyebrow: "A real app",
        realAppTitle: "Ozden DB, built on this plan",
        realAppLead: "A small, free database editor for macOS, Windows and Linux. Its source shows where an app started like this one goes when it grows.",
        realAppPoints: [
            "the window is an OzdenUI page in the minimal look, light and dark: 19 components, one file for each tab and dialog",
            "only <code>ui/backend.js</code> calls Rust; in a browser it answers from <code>ui/sample.js</code>, so the same page is the live demo of its website",
            "the work is done in a Rust core without Tauri: one driver for each database",
            "the same checks: <code>cargo test</code> and a window check of about 200 steps, on Linux, macOS and Windows at every push",
        ],
        realAppLessons: "What it taught came back into this template: a smaller <code>target/</code> folder, <code>try-deb.yml</code>, the password store on Linux (handbook 11).",
        realAppSite: "Ozden DB",
        realAppSiteHint: "The website of Ozden DB, with a live demo of its window",
        realAppSource: "Its source",
        realAppShotAlt: "The window of Ozden DB: a tree of databases at the left, the rows of a table at the right; a changed cell, a deleted row and a new row wait for Save",

        // WHERE IT FITS
        fitEyebrow: "Where it fits",
        fitTitle: "Apps people install",
        fitGoodTitle: "A good choice for",
        fitGood: [
            "a tool that others download and install: a few megabytes",
            "an app that works with files, folders and long jobs",
            "the forms, tables and lists of an office app, made with OzdenUI",
            "people who know JavaScript: Rust only where it is needed",
        ],
        fitOtherTitle: "Something else is better for",
        fitOther: [
            "an app that needs Node.js packages, or the same browser on every system: Electron",
            "a phone app: the mobile app template of OzdenUI",
            "a site or a web app: basic.js alone, in the browser",
        ],
        fitNote: "Tauri draws the page with the web view of each system: test the look on each one before a release.",

        // FAQ
        faqEyebrow: "Questions",
        faqTitle: "Good to know",
        faq: [
            { q: "Do I need to know Rust?", a: "Not to start. The page is plain JavaScript, and the plugins of Tauri open dialogs, send notifications and read files without Rust code. Write Rust when you need a command of your own: the first two examples show how, and chapters 4 and 5 of the handbook explain the Rust they use." },
            { q: "Why is there no npm?", a: "<code>\"withGlobalTauri\": true</code> gives the page <code>window.__TAURI__</code>, so the APIs of Tauri need no package and no bundler. basic.js and its components are plain files in <code>ui/</code>." },
            { q: "What does my computer need to build it?", a: "Rust {rust} or newer, the Tauri CLI and the tools of the system. macOS: <code>xcode-select --install</code>. Windows: \"Desktop development with C++\" of the Microsoft C++ Build Tools, and WebView2 (in Windows 11, and in Windows 10 from version 1803). Linux (Debian / Ubuntu): <code>libwebkit2gtk-4.1-dev</code> and a few other packages, listed in the README." },
            { q: "Why does the system warn when my app opens?", a: "The app is not signed with a certificate. On macOS it is signed \"ad hoc\": it runs, but a downloaded copy is stopped once, until the user allows it (as the note of the demo says). A Developer ID certificate and notarization (a paid Apple Developer account) remove the question on macOS, a certificate of your own on Windows: chapter 10 of the handbook and the guide of Tauri." },
            { q: "Does it look the same everywhere?", a: "Almost. Tauri uses the web view of each system: WebKit on macOS and Linux, WebView2 (Chromium) on Windows. basic.js draws with plain boxes and its own font, so the differences are small. The template was tried on macOS (Apple Silicon) and Windows 11; on Linux it is built and checked by the workflows on GitHub." },
            { q: "Can I use other components?", a: "Yes: every component of OzdenUI works in the window. Put its file from <code>comp/</code> of js-components into <code>ui/comp/</code> and add its script line to <code>ui/index.html</code>, after <code>components.min.js</code>." },
            { q: "Can an AI assistant work on it?", a: "Yes: <code>AGENTS.md</code> gives it the three patterns, the rules of the page and the checks to run. Ask it to run <code>cargo test</code> and the window check before it says it is done, and look yourself at a new permission, a change of the security policy or a new crate." },
            { q: "Does it work on phones?", a: "Tauri 2 can build for iOS and Android, but this template is made and tested for the desktop. For a phone app, see the mobile app template of OzdenUI." },
        ],

        // FOOTER
        footerText: "OzdenUI for Tauri is a community template: not an official project of Tauri. {license}.",
        footerMade: "This page is made with basic.js, as the window of the template. Developed with the help of Claude Code (Anthropic).",

    },

    tr: {

        htmlLang: "tr",
        pageTitle: "OzdenUI for Tauri – OzdenUI ve Rust ile masaüstü uygulamaları",
        pageDescription: "Bir Tauri 2 şablonu: pencere bir OzdenUI sayfası (basic.js ve bileşenleri), iş Rust'ta yapılır. macOS ve Windows'ta 3,6 MB'lık bir uygulama, gerçek pencerede testler, 11 bölümlük bir el kitabı ve bir yapay zekâ yardımcısı için kurallar. Sayfa için npm ve derleme adımı yok.",
        languageButton: "EN",
        languageHint: "English",
        nav: { how: "Nasıl çalışır", why: "Neden", plugins: "Eklentiler", download: "Demo", start: "Başlangıç" },
        navBasicJs: "basic.js",
        navHandbook: "El kitabı",
        navBasicJsHandbook: "basic.js el kitabı",
        navComponents: "Bileşenler",
        menu: "Menü",
        copy: "Kopyala",
        copied: "Kod kopyalandı.",
        copyFailed: "Kod kopyalanamadı.",

        // HERO
        heroEyebrow: "v{version} · Tauri {tauri} · macOS, Windows, Linux",
        heroTitle: "OzdenUI ve Rust ile masaüstü uygulamaları",
        heroLead: "Bir Tauri şablonu: pencere bir OzdenUI sayfası (basic.js ve bileşenleri), bilgisayara dokunan işler Rust'ta yapılır. Arayüzü düz JavaScript ile yazın, üç sistem için küçük bir uygulama çıkarın.",
        heroPrimary: "Başlayın",
        heroSecondary: "Demoyu indirin",
        heroFacts: ["macOS ve Windows'ta {app} uygulama", "sayfa için npm ve derleme yok", "{tests} test ve bir pencere denetimi", "{chapters} bölümlük bir el kitabı", "{license}"],
        heroShotAlt: "macOS'ta Tauri Starter penceresi: Up, Home, Open... ve Sizes düğmeleri olan bir üst çubuk, klasörün yolu, Hidden files onay kutusu, klasörlerle dosyaların türü, boyutu ve tarihiyle bir tablo ve bir durum çubuğu.",

        // HOW: THE PAGE ASKS, RUST ANSWERS
        howEyebrow: "Nasıl çalışır",
        howTitle: "Sayfa sorar, Rust cevaplar",
        howLead: "Rust'taki bir fonksiyon bir komut olur; sayfa onu adıyla çağırır ve bir promise alır. Cevap düz bir nesnedir; Rust'ın bir Err'i promise'in hatasıdır, bir metin olarak.",
        howPoints: [
            { title: "Rust'a tek kapı", text: "Rust'a giden her çağrı <code>ui/backend.js</code> dosyasında. Tarayıcıda örnek klasörler verir; görünüm Rust olmadan çizilir ve denenir." },
            { title: "Adlar eşleşir", text: "JavaScript'teki <code>showHidden</code> Rust'ta <code>show_hidden</code> olur, cevabın alanları da camelCase gelir (<code>isFolder</code>): Tauri onları eşler." },
            { title: "Pencere hiç beklemez", text: "<code>#[tauri::command(async)]</code> komutu ana iş parçacığının dışında çalıştırır: yavaş bir klasör pencereyi durdurmaz." },
        ],

        // EVENTS
        eventsEyebrow: "Olaylar",
        eventsTitle: "Rust işin nasıl gittiğini sayfaya söyler",
        eventsLead: "Uzun bir iş Rust'ın bir iş parçacığında çalışır ve olaylar gönderir; sayfa onları dinler ve her sonucu geldiği anda gösterir. \"Sizes\" her klasörü ölçer ve satırları tek tek doldurur.",
        eventsPoints: [
            "ilerleme en çok 100 ms'de bir: bir milyon dosya sayfayı boğmaz",
            "her olayda bir iş numarası: eski bir iş gösterilmez",
            "Stop, iş parçacığının okuduğu bir bayrağı kaldırır",
        ],
        eventsShotAlt: "Sizes'tan sonra Tauri Starter penceresi: her klasör satırı boyutunu gösteriyor, durum çubuğu Rust'ın kaç dosyada kaç bayt ölçtüğünü söylüyor.",

        // WHY
        whyEyebrow: "Neden",
        whyTitle: "Küçük, hızlı ve düz JavaScript",
        why: [
            { icon: "feather", title: "Birkaç megabayt", text: "Uygulama macOS ve Windows'ta {app}, kurulum dosyaları {setup} ile {msi} arası: Tauri her uygulamada bir tarayıcı taşımaz, sistemin web görünümünü kullanır." },
            { icon: "bolt", title: "Ekrana hızlı", text: "Rust'a gidip dönen bir çağrı yaklaşık {call} sürer. {big} öğelik bir klasör {bigTime} içinde sayfaya ulaşır; tablo yalnızca görünen satırları çizer." },
            { icon: "code", title: "Sayfa için derleme yok", text: "<code>ui/</code> düz dosyalardır: basic.js, bileşenleri ve sizin kodunuz. Bir dosyayı kaydedin, pencere yenilenir. npm yok, paketleyici yok." },
            { icon: "shield", title: "Baştan güvenli", text: "Sayfa sıkı bir güvenlik politikasıyla yalnızca uygulamanın kendi betiklerini çalıştırır ve yalnızca yetenek dosyasının izin verdiklerini kullanır. Pencere denetimi bunu kanıtlar." },
        ],

        // SPEED
        speedEyebrow: "Ölçüldü",
        speedTitle: "Büyük klasörler, bir anda",
        speedLead: "Sürüm derlemesi, Apple M1 ve 8 GB'lık bir Mac'te, Kasım 2026. Rust klasörü okur, cevap JSON olarak sayfaya gider, SmartTable satırları çizer.",
        speedColumns: ["Klasördeki öğe", "Rust okur", "Sayfada", "Ekranda"],
        speedRows: [
            ["23 öğe", "0,3 ms", "1 ms", "80 ms"],
            ["932 öğe", "5 ms", "6 ms", "66 ms"],
            ["10.000 öğe", "22 ms", "29 ms", "62 ms"],
            ["100.000 öğe", "226 ms", "302 ms", "89 ms"],
        ],
        speedNote: "\"Sizes\" <code>/usr</code> klasörünü (68.000 dosya, 3,2 GB) 1,7 saniyede, 17 ilerleme olayıyla ölçtü; sayfa bu sırada saniyede 60 kare çizdi.",

        // PLUGINS
        pluginsEyebrow: "Eklentiler",
        pluginsTitle: "Sistemin pencereleri, Rust yazmadan",
        pluginsLead: "Tauri'nin bir eklentisi kendi Rust kodunu ve kendi JavaScript'ini getirir. Tek bir komut onu ekler, sayfa da onu bir komut gibi çağırır: şablonun \"Open...\" düğmesi sistemin klasör penceresini böyle açar.",
        pluginsSteps: ["Eklentiyi ekleyin", "Komutun yazdıkları", "Sayfadan çağırın"],
        pluginsOthersTitle: "Öteki resmî eklentiler, aynı yolla",
        pluginsOthers: ["notification", "clipboard-manager", "fs", "store", "opener", "global-shortcut", "window-state", "updater"],
        pluginsMore: "Bütün eklentiler",

        // CHECKS: TESTS AND SECURITY
        checksEyebrow: "Denendi",
        checksTitle: "Kendi gerçek penceresinde denetlenir",
        checksLead: "Şablon testleriyle gelir. Testler bilgisayarınızda saniyeler içinde, GitHub'da da her gönderimde çalışır.",
        checksPoints: [
            "<code>cargo test</code>: {tests} test; komutların işi ve sayfayla Rust'ı birlikte okuyan {projectTests} test: sayfanın çağırdığı ama Rust'ta olmayan bir komut, izni olmayan bir eklenti, sayfaya yazılmış ya da web'den yüklenen bir betik",
            "pencere denetimi (window check) gerçek pencereyi açar, sayfayı bir insan gibi kullanır ve her adım için bir PASS satırı yazar: macOS'ta {checkSteps} adım",
            "<code>tests.yml</code> her gönderimde Linux, macOS ve Windows'ta biçimi, clippy'yi, testleri ve pencere denetimini çalıştırır",
            "sizin bir özelliğiniz <code>checks/window-check.js</code> içinde kendi adımını alır",
        ],
        securityTitle: "Baştan güvenli",
        securityText: "Sayfa Rust'a ulaşabilir, Rust da bilgisayara. Bu yüzden sayfa küçük bir odada yaşar:",
        securityPoints: [
            "güvenlik politikası (CSP): betikler yalnızca uygulamanın dosyalarından; <code>eval</code> yok, bir metinden yapılan betik yok, web'den betik yok",
            "kodun yazdığı stiller (basic.js onları yazar), uygulamanın ve <code>data:</code> adreslerinin resimleri (simgeler SVG metinleridir) ve Rust'a çağrılar",
            "yetenek dosyası (capabilities): Tauri'nin çekirdeği ve eklentinin yalnızca klasör penceresi (<code>dialog:allow-open</code>); yeni bir eklenti kendi satırını ekler",
            "Rust'tan gelen bir ad metin olarak gösterilir (<code>plainText</code>): HTML etiketi gibi adlandırılmış bir dosya bir ad olarak kalır",
        ],
        securityNote: "<code>list_folder</code> sayfanın istediği her klasörü okur: bir dosya gezgini için doğru, başka bir uygulamada sınırlanacak bir şey (el kitabının 8. bölümü).",

        // DOWNLOAD
        downloadEyebrow: "Önce deneyin",
        downloadTitle: "Demo, açılmaya hazır",
        downloadLead: "Şablonun uygulaması, her sistem için GitHub Actions ile derlendi. Denemek için Rust gerekmez.",
        downloadButton: "İndir",
        systems: [
            { icon: "apple", name: "macOS", files: ".dmg", note: "Apple Silicon ve Intel" },
            { icon: "windows", name: "Windows", files: "-setup.exe · .msi", note: "Windows 10 ve 11 (WebView2)" },
            { icon: "linux", name: "Linux", files: ".AppImage · .deb · .rpm", note: "WebKitGTK 4.1" },
        ],
        downloadNote: "Demo bir sertifikayla imzalanmadı, bu yüzden sistem onu açmadan önce bir kez sorar. macOS: Sistem Ayarları > Gizlilik ve Güvenlik > \"Yine de Aç\" (macOS 15 ve sonrası; daha eskilerde: uygulamaya sağ tık > Aç). Windows: \"Ek bilgi\" > \"Yine de çalıştır\". Kendi sertifikanız bu soruyu kaldırır (aşağıdaki sorulara bakın).",

        // START
        startEyebrow: "Başlangıç",
        startTitle: "Dört adım",
        steps: [
            { title: "Kopyanızı alın", text: "GitHub'daki <b>Use this template</b> düğmesiyle ya da npm ile. İkisi de aynı klasörü verir; npm yalnızca bu adımda kullanılır." },
            { title: "Rust'ı bir kez kurun", text: "Rust {rust} ya da daha yenisi, sisteminizin araçları ve Tauri CLI. macOS: <code>xcode-select --install</code>. Windows: Microsoft'un C++ Build Tools'u ve WebView2. Linux: birkaç paket (README hepsini sayar)." },
            { title: "Çalıştırın", text: "Bir pencere açılır. <code>ui/</code> içindeki bir değişiklik onu yeniler; <code>src-tauri/src/</code> içindeki bir değişiklik derlenir ve uygulamayı yeniden başlatır. Sayfa tarayıcıda da açılır, örnek klasörlerle." },
            { title: "Uygulamayı derleyin", text: "Üzerinde çalıştığınız sistem için uygulama ve kurulum dosyaları, <code>src-tauri/target/release/bundle/</code> içinde: <code>.app</code> ve <code>.dmg</code>, <code>-setup.exe</code> ve <code>.msi</code> ya da <code>.deb</code>, <code>.rpm</code> ve <code>.AppImage</code>." },
        ],
        startUseTemplate: "Use this template",
        startPrerequisites: "Tauri'nin gereksinimleri",
        startNote: "İlk çalıştırma yaklaşık {cratesFrom} ile {cratesTo} arası paket (crate) derler (Apple Silicon bir Mac'te {firstBuild}, daha yavaş bir bilgisayarda birkaç dakika); sonrakiler saniyeler sürer.",

        // LEARN: THE HANDBOOK AND AN AI ASSISTANT
        learnEyebrow: "El kitabı",
        learnTitle: "Adım adım öğrenin",
        learnLead: "İngilizce ve Türkçe {chapters} bölüm, ilk çalıştırmadan bir sürüme kadar. Her kalıp adım adım: yeni bir komut, yeni bir olay ve ikinci bir eklentiyle.",
        chapters: [
            { title: "Başlarken", text: "Rust, sisteminizin araçları, Tauri CLI ve ilk çalıştırma" },
            { title: "Proje", text: "her dosya, tauri.conf.json ve Cargo.toml; kendinize göre değiştirin" },
            { title: "Sayfa", text: "basic.js, bileşenleri ve uygulamadaki sayfanın kuralları" },
            { title: "Komutlar", text: "sayfa sorar, Rust cevaplar: adım adım yeni bir komut" },
            { title: "Olaylar ve durum", text: "bir iş parçacığında uzun bir iş, olayları ve uygulamanın durumu" },
            { title: "Eklentiler", text: "cargo tauri add, sistemin pencereleri ve ikinci bir eklenti" },
            { title: "Pencere ve uygulama", text: "pencere, tauri.conf.json'dan ve sayfadan" },
            { title: "Güvenlik", text: "güvenlik politikası ve yetenek dosyası, parça parça" },
            { title: "Testler ve denetimler", text: "cargo test, pencere denetimi, iş akışı, bir yapay zekâ yardımcısı" },
            { title: "Derleme ve yayınlama", text: "kurulum dosyaları, sürüm, iş akışı ve imzalama" },
            { title: "Sorun giderme", text: "ne görürsünüz, neden, ne yaparsınız" },
        ],
        learnButton: "El kitabını okuyun",
        learnNote: "Aynı bölümler her kopyanın <code>handbook/</code> klasöründe, Markdown dosyaları olarak.",
        agentsTitle: "Bir yapay zekâ yardımcısıyla",
        agentsText: "<code>AGENTS.md</code>, bir yapay zekâ yardımcısının (Claude Code, Codex, Cursor, Copilot...) uygulamayı değiştirmek için bilmesi gerekenlerdir: doğrunun nerede olduğu, üç kalıp, bir basic.js sayfasının kuralları, kaçınılacak hatalar ve \"bitti\" demeden önce çalıştıracağı denetimler. Claude Code onu <code>CLAUDE.md</code> ile okur (tek satır: <code>@AGENTS.md</code>); öteki araçların çoğu <code>AGENTS.md</code>'yi kendiliğinden okur. Dosyaları okuyamayan bir yardımcı (bir sohbet) aynı metni bu sitede okur: <code>llms.txt</code>.",
        agentsKeep: "Uygulamanız büyüdükçe <code>AGENTS.md</code>'yi doğru tutun: yeni bir kalıp ya da kendi bir kuralınız oraya yazılır.",

        // INSIDE
        insideEyebrow: "İçinde",
        insideTitle: "İki klasör: sayfa ve Rust",
        insideLead: "Sayfa ui/ içinde, Rust tarafı src-tauri/ içinde. Çalışan üç örnek, ikisinin birlikte çalışmasının üç yolunu gösterir: bir komut, olaylar ve bir eklenti. Gerekmeyenleri çıkarın.",
        tree: {
            ui: "sayfa: pencerenin gösterdiği",
            index: "aşağıdaki dosyaları bu sırayla yükler",
            backend: "Rust'a her çağrı, Rust'tan her olay",
            app: "sayfa, 1. örnek (Folders) ve 3. örnek (Open...)",
            sizes: "2. örnek (Sizes)",
            theme: "açık ve koyu görünüm",
            basic: "basic.js (kopya, npm yok)",
            comp: "bileşenler, tek dosyada",
            srcTauri: "Rust tarafı",
            cargo: "uygulamanın adı ve sürümü, paketler",
            conf: "pencere, güvenlik politikası, kurulum dosyaları",
            capabilities: "sayfanın neleri kullanabileceği",
            main: "uygulamayı başlatır: eklenti, durum, komutlar",
            files: "list_folder ve testleri",
            sizesRs: "measure_folder, stop_measure, olaylar",
            themeRs: "pencereyi sayfanın renginde açar",
            check: "pencere denetimi (yalnızca kendi özelliğiyle)",
            projectTests: "sayfayla Rust'ı birlikte okuyan testler",
            windowCheck: "pencere denetiminin adımları",
            workflows: "GitHub Actions",
            testsYml: "her gönderim: testler, üç sistemde",
            buildYml: "bir etiket: taslak bir sürümde kurulum dosyaları",
            handbook: "el kitabı (İngilizce, turkce/)",
            readme: "her adım, ayrıntılarıyla",
            agents: "bir yapay zekâ yardımcısı için kurallar",
            license: "Apache 2.0",
        },
        ownTitle: "Kendinize göre değiştirin",
        ownSteps: [
            "<code>tauri.conf.json</code>: <code>productName</code>, kendi <code>identifier</code>'ınız (Ör: <code>com.adiniz.notlar</code>), pencere ve <code>bundle</code>.",
            "<code>Cargo.toml</code>: ad, sürüm, açıklama, yazarlar.",
            "Simge: <code>src-tauri/</code> içinde <code>cargo tauri icon simgem.svg</code> her boyutu yazar.",
            "Sayfa: <code>ui/app.js</code> (önce <code>start()</code> çalışır). Rust'ı çağıran tek yer <code>ui/backend.js</code> olarak kalır.",
            "Başka bir bileşen: js-components'in <code>comp/</code> klasöründen dosyası <code>ui/comp/</code> içine, script satırı da <code>components.min.js</code>'den sonraya.",
            "Bir örnek olmadan: dosyalarını ve satırlarını çıkarın (README hepsini sayar). Geriye kalanı <code>cargo test</code> ve pencere denetimi söyler.",
        ],

        // SHIP
        shipEyebrow: "Yayınlayın",
        shipTitle: "Bir etiket, üç sistem",
        shipLead: "Sürümü Cargo.toml'a yazın, sonra aynı sürümün etiketini gönderin. GitHub uygulamayı macOS (Apple Silicon ve Intel), Windows ve Linux için derler, kurulum dosyalarını da taslak bir sürüme koyar.",
        shipPoints: [
            "Windows ya da Linux bir bilgisayar gerekmez",
            "etiket Cargo.toml'daki sürüm değilse iş akışı durur",
            "sürüm siz yayınlayana kadar taslak kalır",
            "\"Run workflow\" aynı dosyaları sürümsüz derler",
        ],

        // A REAL APP
        realAppEyebrow: "Gerçek bir uygulama",
        realAppTitle: "Ozden DB, aynı planla yapıldı",
        realAppLead: "macOS, Windows ve Linux için küçük, ücretsiz bir veritabanı editörü. Kaynak kodu, böyle başlayan bir uygulamanın büyüyünce nereye vardığını gösterir.",
        realAppPoints: [
            "penceresi minimal görünümde (açık ve koyu) bir OzdenUI sayfası: 19 bileşen, her sekme ve pencere için bir dosya",
            "Rust'ı yalnız <code>ui/backend.js</code> çağırır; tarayıcıda <code>ui/sample.js</code>'ten cevap verir, böylece aynı sayfa sitesindeki canlı demodur",
            "iş, Tauri'siz bir Rust çekirdeğinde yapılır: her veritabanı için bir sürücü",
            "aynı denetimler: <code>cargo test</code> ve yaklaşık 200 adımlık bir pencere denetimi, her gönderimde Linux, macOS ve Windows'ta",
        ],
        realAppLessons: "Öğrettikleri bu şablona döndü: daha küçük bir <code>target/</code> klasörü, <code>try-deb.yml</code>, Linux'ta şifre deposu (el kitabı 11).",
        realAppSite: "Ozden DB",
        realAppSiteHint: "Ozden DB'nin sitesi, penceresinin canlı demosuyla",
        realAppSource: "Kaynak kodu",
        realAppShotAlt: "Ozden DB'nin penceresi: solda veritabanlarının ağacı, sağda bir tablonun satırları; değişen bir hücre, silinen bir satır ve yeni bir satır Save'i bekliyor",

        // WHERE IT FITS
        fitEyebrow: "Nerede uygun",
        fitTitle: "İnsanların kurduğu uygulamalar",
        fitGoodTitle: "İyi bir seçim",
        fitGood: [
            "başkalarının indirip kurduğu bir araç için: birkaç megabayt",
            "dosyalarla, klasörlerle ve uzun işlerle çalışan bir uygulama için",
            "bir ofis uygulamasının formları, tabloları ve listeleri için, OzdenUI ile",
            "JavaScript bilenler için: Rust yalnızca gereken yerde",
        ],
        fitOtherTitle: "Başka bir şey daha iyi",
        fitOther: [
            "Node.js paketleri ya da her sistemde aynı tarayıcı gereken bir uygulama için: Electron",
            "bir telefon uygulaması için: OzdenUI'ın mobil uygulama şablonu",
            "bir site ya da web uygulaması için: tarayıcıda yalnızca basic.js",
        ],
        fitNote: "Tauri sayfayı her sistemin kendi web görünümüyle çizer: bir sürümden önce görünüşü her birinde deneyin.",

        // FAQ
        faqEyebrow: "Sorular",
        faqTitle: "Bilmeniz gerekenler",
        faq: [
            { q: "Rust bilmem gerekir mi?", a: "Başlamak için hayır. Sayfa düz JavaScript; Tauri'nin eklentileri Rust kodu olmadan pencere açar, bildirim gönderir, dosya okur. Kendi komutunuz gerektiğinde Rust yazarsınız: ilk iki örnek nasıl yapıldığını gösterir, el kitabının 4. ve 5. bölümleri de kullandıkları Rust'ı anlatır." },
            { q: "Neden npm yok?", a: "<code>\"withGlobalTauri\": true</code> sayfaya <code>window.__TAURI__</code> nesnesini verir; Tauri'nin API'leri için paket ve paketleyici gerekmez. basic.js ve bileşenleri <code>ui/</code> içinde düz dosyalardır." },
            { q: "Derlemek için bilgisayarımda ne gerekir?", a: "Rust {rust} ya da daha yenisi, Tauri CLI ve sistemin araçları. macOS: <code>xcode-select --install</code>. Windows: Microsoft C++ Build Tools'un \"Desktop development with C++\" bölümü ve WebView2 (Windows 11'de ve Windows 10'da 1803 sürümünden beri vardır). Linux (Debian / Ubuntu): <code>libwebkit2gtk-4.1-dev</code> ve README'nin saydığı birkaç paket daha." },
            { q: "Uygulamam açılırken sistem neden uyarıyor?", a: "Uygulama bir sertifikayla imzalanmadı. macOS'ta \"ad hoc\" imzalanır: çalışır, ama indirilen bir kopya, kullanıcı bir kez izin verene kadar durdurulur (demonun notundaki gibi). macOS'ta bir Developer ID sertifikası ve notarization (ücretli bir Apple Developer hesabı), Windows'ta kendi sertifikanız bu soruyu kaldırır: el kitabının 10. bölümü ve Tauri'nin rehberi." },
            { q: "Her yerde aynı mı görünür?", a: "Hemen hemen. Tauri her sistemin web görünümünü kullanır: macOS ve Linux'ta WebKit, Windows'ta WebView2 (Chromium). basic.js düz kutularla ve kendi yazı tipiyle çizer; farklar küçüktür. Şablon macOS'ta (Apple Silicon) ve Windows 11'de denendi; Linux'ta GitHub'daki iş akışları onu derler ve denetler." },
            { q: "Başka bileşenler kullanabilir miyim?", a: "Evet: OzdenUI'ın her bileşeni pencerede çalışır. js-components'in <code>comp/</code> klasöründen dosyasını <code>ui/comp/</code> içine koyun ve <code>ui/index.html</code>'e, <code>components.min.js</code>'den sonra script satırını ekleyin." },
            { q: "Bir yapay zekâ yardımcısı üzerinde çalışabilir mi?", a: "Evet: <code>AGENTS.md</code> ona üç kalıbı, sayfanın kurallarını ve çalıştıracağı denetimleri verir. \"Bitti\" demeden önce <code>cargo test</code>'i ve pencere denetimini çalıştırmasını isteyin; yeni bir izne, güvenlik politikasındaki bir değişikliğe ya da yeni bir pakete kendiniz bakın." },
            { q: "Telefonda çalışır mı?", a: "Tauri 2 iOS ve Android için de derleyebilir, ama bu şablon masaüstü için yapıldı ve denendi. Bir telefon uygulaması için OzdenUI'ın mobil uygulama şablonuna bakın." },
        ],

        // FOOTER
        footerText: "OzdenUI for Tauri bir topluluk şablonudur: Tauri'nin resmî bir projesi değildir. {license}.",
        footerMade: "Bu sayfa da şablonun penceresi gibi basic.js ile yapıldı. Claude Code (Anthropic) yardımıyla geliştirildi.",

    },

};

TEXTS.fill = function (text) {
    return String(text)
        .replace(/\{version\}/g, CONFIG.version)
        .replace(/\{tauri\}/g, CONFIG.tauriVersion)
        .replace(/\{rust\}/g, CONFIG.rustVersion)
        .replace(/\{app\}/g, TEXTS.localNumber(CONFIG.appSize))
        .replace(/\{dmg\}/g, TEXTS.localNumber(CONFIG.dmgSize))
        .replace(/\{setup\}/g, TEXTS.localNumber(CONFIG.setupSize))
        .replace(/\{msi\}/g, TEXTS.localNumber(CONFIG.msiSize))
        .replace(/\{firstBuild\}/g, TEXTS.localNumber(CONFIG.firstBuildTime))
        .replace(/\{cratesFrom\}/g, CONFIG.cratesFrom)
        .replace(/\{cratesTo\}/g, CONFIG.cratesTo)
        .replace(/\{call\}/g, CONFIG.callTime)
        .replace(/\{big\}/g, TEXTS.localNumber(CONFIG.bigFolder))
        .replace(/\{bigTime\}/g, TEXTS.localNumber(CONFIG.bigFolderTime))
        .replace(/\{tests\}/g, CONFIG.rustTests)
        .replace(/\{projectTests\}/g, CONFIG.projectTests)
        .replace(/\{checkSteps\}/g, CONFIG.checkSteps)
        .replace(/\{chapters\}/g, CONFIG.chapterCount)
        .replace(/\{license\}/g, CONFIG.license)
        .replace(/\{name\}/g, CONFIG.templateName);
};

// "3.6 MB" -> "3,6 MB" and "100,000" -> "100.000" in Turkish
TEXTS.localNumber = function (text) {
    if (SITE.lang != "tr") return text;
    return String(text).replace(/[.,]/g, function (mark) { return (mark == ".") ? "," : "."; });
};
