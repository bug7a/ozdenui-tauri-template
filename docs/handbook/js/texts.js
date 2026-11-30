/* Bismillah */

/*

texts.js - Tauri Starter v0.1 (OzdenUI for Tauri)

THE HANDBOOK PAGE: its texts in English and Turkish (the same keys). The chapters come from the Markdown files.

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
        siteTitle: "Tauri Starter Handbook",
        pageTitle: "Tauri Starter – The Handbook",
        pageDescription: "Learn the Tauri Starter template step by step: the project, the page, commands, events, plugins, the window, security, tests, building and releasing. Eleven short chapters for people who know some JavaScript and have not written Rust.",
        languageButton: "TR",
        languageHint: "Türkçe",

        // HEADER
        searchPlaceholder: "Search the handbook",
        searchPlaceholderShort: "Search", // on a phone (js/layout.js: Layout.searchPlaceholder)
        searchHint: "Press / to search",
        searchEmpty: "Nothing found for \"{query}\"",
        searchKeys: "↑ ↓ to move · Enter to open · Esc to close",
        menu: "Menu",
        closeMenu: "Close the menu",
        navSite: "OzdenUI for Tauri",
        navSiteHint: "The main page of the site",
        navGithub: "GitHub",

        // SIDEBAR GROUPS
        groups: {
            start: "Start here",
            basics: "The basics",
            rust: "Talking to Rust",
            app: "The app",
            shipping: "Shipping",
        },

        // ARTICLE
        onThisPage: "On this page",
        previous: "Previous",
        next: "Next",
        loading: "Loading the handbook…",
        loadError: "The handbook could not be loaded.",
        fileProtocol: "The chapters are read with fetch, which does not work when the page is opened as a file (file://). Open this folder with a web server, for example VS Code Live Server.",
        retry: "Try again",

        // CODE BLOCKS
        copy: "Copy",
        copied: "The code is copied.",
        copyFailed: "The code could not be copied.",

        // FOOTER
        footerText: "OzdenUI for Tauri is a community template, not an official Tauri project. It is open source (Apache 2.0). This page is made with basic.js and reads the handbook from its Markdown files; the same files are in the handbook folder of the template.",
    },

    tr: {
        htmlLang: "tr",
        siteTitle: "Tauri Starter El Kitabı",
        pageTitle: "Tauri Starter – El Kitabı",
        pageDescription: "Tauri Starter şablonunu adım adım öğrenin: proje, sayfa, komutlar, olaylar, eklentiler, pencere, güvenlik, testler, derleme ve yayınlama. Biraz JavaScript bilen ve Rust yazmamış olanlar için on bir kısa bölüm.",
        languageButton: "EN",
        languageHint: "English",

        // HEADER
        searchPlaceholder: "El kitabında ara",
        searchPlaceholderShort: "Ara",
        searchHint: "Aramak için / tuşuna basın",
        searchEmpty: "\"{query}\" için bir sonuç yok",
        searchKeys: "↑ ↓ ile gezin · Enter ile açın · Esc ile kapatın",
        menu: "Menü",
        closeMenu: "Menüyü kapat",
        navSite: "OzdenUI for Tauri",
        navSiteHint: "Sitenin ana sayfası",
        navGithub: "GitHub",

        // SIDEBAR GROUPS
        groups: {
            start: "Buradan başlayın",
            basics: "Temeller",
            rust: "Rust ile konuşmak",
            app: "Uygulama",
            shipping: "Yayınlama",
        },

        // ARTICLE
        onThisPage: "Bu sayfada",
        previous: "Önceki",
        next: "Sonraki",
        loading: "El kitabı yükleniyor…",
        loadError: "El kitabı yüklenemedi.",
        fileProtocol: "Bölümler fetch ile okunur; sayfa dosya olarak (file://) açıldığında bu çalışmaz. Bu klasörü bir web sunucusu ile açın, örneğin VS Code Live Server.",
        retry: "Tekrar dene",

        // CODE BLOCKS
        copy: "Kopyala",
        copied: "Kod kopyalandı.",
        copyFailed: "Kod kopyalanamadı.",

        // FOOTER
        footerText: "OzdenUI for Tauri bir topluluk şablonudur; Tauri'nin resmî bir projesi değildir. Açık kaynaktır (Apache 2.0). Bu sayfa basic.js ile yapıldı ve el kitabını Markdown dosyalarından okur; aynı dosyalar şablonun handbook klasöründedir.",
    },

};
