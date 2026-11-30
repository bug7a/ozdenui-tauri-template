/* Bismillah */

/*

layout.js - Tauri Starter v0.1 (OzdenUI for Tauri)

THE HANDBOOK PAGE: its frame. The header (the logo of OzdenUI FOR TAURI, the search, the links,
the language), the chapter list on the left and the scrolling content box.
- The header links to the main page of the site (one folder up) and, when CONFIG.githubURL is given, to GitHub.
- On a narrow screen (under CONFIG.drawerBreakpoint) the chapter list is a drawer opened with the menu button.
- The search: comp/search-results.js, opened under the box of the header. "/" or Ctrl (Cmd) + K goes to the box.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const Layout = {

    header: null,
    sidebar: null,          // the outer box (it moves: the drawer)
    sidebarScroll: null,    // the scrolling box inside it
    backdrop: null,
    navItems: {},           // { chapterId: group }
    activeId: "",
    drawerOpen: 0,

    searchBox: null,
    inpSearch: null,
    results: null,

};

// *** BUILD:
Layout.build = function () {

    // BOX: The content (it scrolls). Made first: the drawer and the header stay over it.
    DocView.box = startBox(0, 0, 100, 100, { color: SITE.BG, scrollY: 1 });
    endBox();
    DocView.box.on("scroll", DocView.onScroll);
    SITE.addScrollBar(DocView.box);

    // BOX: The shade behind the open drawer
    Layout.backdrop = Box(0, 0, "100%", "100%", { color: "rgba(0, 0, 0, 0.28)", visible: 0 });
    Layout.backdrop.elem.style.zIndex = "15";
    Layout.backdrop.on("click", Layout.closeDrawer);

    Layout.createSidebar();
    Layout.createHeader();

    page.on("keydown", Layout.onKeyDown);

    Layout.relayout();

};

// *** HEADER:
Layout.createHeader = function () {

    const T = SITE.T;

    Layout.header = startBox(0, 0, "100%", CONFIG.headerHeight, { color: SITE.HEADER_BG });
    Layout.header.elem.style.borderBottom = "1px solid " + SITE.LINE;
    Layout.header.elem.style.backdropFilter = "blur(8px)";
    Layout.header.elem.style.zIndex = "30";
    Layout.header.clipContent = 0;

        Layout.headerRow = HGroup({ width: "100%", height: "100%", align: "left center", gap: 10, padding: [20, 0] });
        Layout.headerRow.clipContent = 0;

            // The menu (the drawer)
            Layout.btnMenu = SITE.button({ icon: "menu", kind: "plain", height: 38, hint: T.menu, onClick: Layout.toggleDrawer });

            // GROUP: The logo and the version
            Layout.logo = HGroup({ width: "auto", height: "auto", align: "left center", gap: 10 });
            Layout.logo.elem.style.cursor = "pointer";
            Layout.logo.elem.style.flexShrink = "0";

                // ICON: The logo of OzdenUI FOR TAURI (381 x 130; the drawing is taller than the words), its version for a light ground
                Layout.imgLogo = Icon({ width: 141, height: 48, color: "transparent" });
                that.load(CONFIG.logoFile);
                that.elem.title = CONFIG.brandName;

                // LABEL: The version of the template
                Layout.lblVersion = Label({ text: "v" + CONFIG.version, fontSize: 11, textColor: SITE.TEXT_SOFT, color: SITE.BG_SOFT, round: 100 });
                that.elem.style.padding = "3px 8px";
                that.elem.style.whiteSpace = "nowrap";
                that.elem.style.fontFamily = SITE.MONO;

            endGroup();

            Layout.logo.on("click", function () { SiteApp.openChapter(SiteApp.chapters[0].id); });

            Layout.headerSpacer = SITE.spacer();

            Layout.createSearch();

            // The main page of the site (the same tab: it is this site)
            Layout.btnSite = SITE.button({
                text: T.navSite,
                icon: "home",
                kind: "plain",
                hint: T.navSiteHint,
                onClick: function () { location.href = SiteApp.siteAddress(); },
            });

            // WHY hidden without an address: the repository of the template is not opened yet (_make-repo.sh writes it)
            Layout.btnGithub = SITE.button({
                icon: "github",
                kind: "plain",
                hint: T.navGithub,
                onClick: function () { window.open(CONFIG.githubURL, "_blank", "noopener"); },
            });

            // The language
            SITE.button({
                text: T.languageButton,
                kind: "ghost",
                height: 34,
                fontSize: 12,
                hint: T.languageHint,
                onClick: SiteApp.toggleLanguage,
            });

        endGroup();

    endBox();

};

// GROUP: The search box + SearchResults
Layout.createSearch = function () {

    const T = SITE.T;

    Layout.searchBox = HGroup({
        width: 300,
        height: 38,
        align: "left center",
        gap: 8,
        padding: [12, 0],
        color: SITE.CARD,
        round: 10,
        border: 1,
        borderColor: SITE.LINE_STRONG,
    });
    Layout.searchBox.elem.style.minWidth = "0";
    Layout.searchBox.setMotion("border-color 0.15s, box-shadow 0.15s");

        SITE.icon("search", SITE.TEXT_FAINT, 16);

        // INPUT: The searched text
        Layout.inpSearch = Input({
            width: 100,
            height: 34,
            color: "transparent",
            border: 0,
            round: 0,
            fontSize: 14,
            textColor: SITE.TEXT,
            placeholder: T.searchPlaceholder,
        });
        // WHY: basic.css gives an input a ground picture and an inner space; the box has its own border.
        const input = Layout.inpSearch.inputElement;
        input.style.backgroundImage = "none";
        input.style.backgroundColor = "transparent";
        input.style.border = "0px";
        input.style.padding = "0px 2px";
        input.style.outline = "none";
        input.setAttribute("aria-label", T.searchPlaceholder);
        input.setAttribute("autocomplete", "off");
        input.setAttribute("spellcheck", "false");
        input.title = T.searchHint;
        Layout.inpSearch.elem.style.flex = "1 1 0";
        Layout.inpSearch.elem.style.minWidth = "0";

        // LABEL: The "/" key
        Layout.lblSlash = Label({ text: "/", width: 20, height: 20, fontSize: 11, textColor: SITE.TEXT_FAINT, round: 5, border: 1, borderColor: SITE.LINE_STRONG });
        that.elem.style.display = "flex";
        that.elem.style.alignItems = "center";
        that.elem.style.justifyContent = "center";
        that.elem.style.flexShrink = "0";
        that.elem.style.fontFamily = SITE.MONO;

    endGroup();

    // SEARCH RESULTS: The list under the box
    Layout.results = SearchResults({
        anchor: Layout.searchBox,
        anchorAlign: "left",
        maxWidth: 480,
        emptyText: T.searchEmpty,
        hintText: T.searchKeys,
        onSelect: function (self, item) {
            Layout.inpSearch.blur();
            Layout.closeDrawer();
            Layout.openHash(item.hash);
        },
    });
    Layout.results.attachTo(input);

    Layout.inpSearch.on("input", function () {
        const query = Layout.inpSearch.value;
        Layout.results.setItems(SiteSearch.find(query), query);
    });

    Layout.inpSearch.on("focus", function () {
        Layout.searchBox.borderColor = SITE.INK;
        Layout.searchBox.elem.style.boxShadow = "0px 0px 0px 3px rgba(0, 0, 0, 0.06)";
        Layout.lblSlash.visible = 0;
    });

    Layout.inpSearch.on("blur", function () {
        Layout.searchBox.borderColor = SITE.LINE_STRONG;
        Layout.searchBox.elem.style.boxShadow = "none";
        Layout.lblSlash.visible = SITE.L.mobile ? 0 : 1;
    });

};

// Opens "#/chapter" or "#/chapter/heading" of a search result.
// WHY not only location.hash: the result of the address already open changed nothing (no hashchange), so a heading
//     the reader had scrolled away from was not shown again.
Layout.openHash = function (hash) {

    const parts = hash.replace(/^#\//, "").split("/");
    if (parts[1]) SiteApp.openSection(parts[0], parts[1]);
    else SiteApp.openChapter(parts[0]);

};

// *** SIDEBAR:
Layout.createSidebar = function () {

    const T = SITE.T;

    // BOX: The outer box (it moves as the drawer; the ScrollBar stays in it)
    Layout.sidebar = startBox(0, CONFIG.headerHeight, CONFIG.sidebarWidth, "calc(100% - " + CONFIG.headerHeight + "px)", { color: SITE.SIDEBAR });
    Layout.sidebar.elem.style.borderRight = "1px solid " + SITE.LINE;
    Layout.sidebar.elem.style.zIndex = "20";
    Layout.sidebar.setMotion("left 0.25s, box-shadow 0.25s");

        // BOX: The scrolling list
        Layout.sidebarScroll = startBox(0, 0, "100%", "100%", { color: "transparent", scrollY: 1 });

            VGroup({ width: "100%", height: "auto", align: "left top", gap: 2, padding: [14, 16] });

                let lastGroup = "";

                SiteApp.chapters.forEach(function (chapter) {

                    if (chapter.group !== lastGroup) {
                        lastGroup = chapter.group;

                        // LABEL: The title of a group
                        Label({ text: T.groups[chapter.group], fontSize: 11, textColor: SITE.TEXT_FAINT });
                        that.elem.style.fontFamily = SITE.BOLD;
                        that.elem.style.letterSpacing = "1.2px";
                        that.elem.style.textTransform = "uppercase";
                        that.elem.style.padding = "16px 12px 6px 12px";
                    }

                    Layout.createNavItem(chapter);

                });

                // The main page of the site, at the end of the list (the header shows it only on a wide screen)
                Layout.createSidebarLink(T.navSite, function () { location.href = SiteApp.siteAddress(); });

            endGroup();

        endBox();

        SITE.addScrollBar(Layout.sidebarScroll);

    endBox();

};

// GROUP: A chapter in the menu
Layout.createNavItem = function (chapter) {

    const item = HGroup({ width: "100%", height: "auto", align: "left center", gap: 8, padding: [12, 7], round: 8, color: "transparent" });
    item.elem.style.cursor = "pointer";
    item.elem.setAttribute("role", "link");
    item.elem.setAttribute("tabindex", "0");
    item.setMotion("background-color 0.12s");

        item.lblTitle = Label({ text: basic.escapeHtml(chapter.shortTitle), width: "100%", fontSize: 14, textColor: SITE.TEXT });
        item.lblTitle.elem.style.lineHeight = "1.4";

    endGroup();

    item.on("mouseenter", function () {
        if (Layout.activeId !== chapter.id) item.color = "rgba(0, 0, 0, 0.045)";
    });

    item.on("mouseleave", function () {
        if (Layout.activeId !== chapter.id) item.color = "transparent";
    });

    item.on("click", function () {
        Layout.closeDrawer();
        SiteApp.openChapter(chapter.id);
    });

    item.on("keydown", function (self, event) {
        if (event.key == "Enter") {
            Layout.closeDrawer();
            SiteApp.openChapter(chapter.id);
        }
    });

    Layout.navItems[chapter.id] = item;

    return item;

};

// GROUP: A link at the end of the menu (the main page of the site)
Layout.createSidebarLink = function (text, onClick) {

    const item = HGroup({ width: "100%", height: "auto", align: "left center", gap: 8, padding: [12, 7], round: 8, color: "transparent" });
    item.elem.style.cursor = "pointer";
    item.elem.style.marginTop = "18px";
    item.elem.setAttribute("role", "link");
    item.elem.setAttribute("tabindex", "0");
    item.setMotion("background-color 0.12s");

        SITE.icon("left", SITE.TEXT_FAINT, 14);
        Label({ text: basic.escapeHtml(text), fontSize: 13, textColor: SITE.TEXT_SOFT });

    endGroup();

    item.on("mouseenter", function () { item.color = "rgba(0, 0, 0, 0.045)"; });
    item.on("mouseleave", function () { item.color = "transparent"; });
    item.on("click", function () { onClick(); });
    item.on("keydown", function (self, event) {
        if (event.key == "Enter") onClick();
    });

    return item;

};

Layout.setActive = function (chapterId) {

    Layout.activeId = chapterId;

    for (let id in Layout.navItems) {
        const item = Layout.navItems[id];
        const active = (id === chapterId);
        item.color = active ? SITE.ACCENT_SOFT : "transparent";
        item.lblTitle.textColor = active ? SITE.ACCENT : SITE.TEXT;
        item.lblTitle.elem.style.fontFamily = active ? SITE.BOLD : "";
    }

    // The chosen chapter is kept in view.
    const active = Layout.navItems[chapterId];
    if (active) active.elem.scrollIntoView({ block: "nearest" });

};

// *** DRAWER:

Layout.toggleDrawer = function () {
    if (Layout.drawerOpen) Layout.closeDrawer();
    else Layout.openDrawer();
};

Layout.openDrawer = function () {
    if (!SITE.L.drawer) return;
    Layout.drawerOpen = 1;
    Layout.relayout();
};

Layout.closeDrawer = function () {
    if (!Layout.drawerOpen) return;
    Layout.drawerOpen = 0;
    Layout.relayout();
};

// *** KEYBOARD:
Layout.onKeyDown = function (self, event) {

    const target = event.target;
    const isTyping = target && (target.tagName == "INPUT" || target.tagName == "TEXTAREA" || target.isContentEditable);

    if ((event.key == "/" && !isTyping) || (event.key.toLowerCase() == "k" && (event.ctrlKey || event.metaKey))) {
        event.preventDefault();
        Layout.inpSearch.focus();
        Layout.inpSearch.select();
        return;
    }

    if (event.key == "Escape" && Layout.drawerOpen) Layout.closeDrawer();

};

// *** LAYOUT:

// The placeholder of the search box for the width of the screen.
// WHY: on a phone the logo and its chip leave a short box: a short word, and under 380 px (360: many phones) only the
//     icon of the box.
Layout.searchPlaceholder = function (L) {
    if (L.w < 380) return "";
    if (L.mobile) return SITE.T.searchPlaceholderShort;
    return SITE.T.searchPlaceholder;
};

Layout.relayout = function () {

    const L = SITE.L;
    const top = CONFIG.headerHeight;
    const contentLeft = L.drawer ? 0 : CONFIG.sidebarWidth;
    const logoHeight = L.mobile ? 38 : 48;

    if (!L.drawer) Layout.drawerOpen = 0;

    // The content
    DocView.box.left = contentLeft;
    DocView.box.top = top;
    DocView.box.width = "calc(100% - " + contentLeft + "px)";
    DocView.box.height = "calc(100% - " + top + "px)";

    // The chapter list
    Layout.sidebar.left = (!L.drawer || Layout.drawerOpen) ? 0 : -(CONFIG.sidebarWidth + 10);
    Layout.sidebar.elem.style.boxShadow = (L.drawer && Layout.drawerOpen) ? "8px 0px 30px rgba(0, 0, 0, 0.12)" : "none";
    Layout.backdrop.top = top;
    Layout.backdrop.height = "calc(100% - " + top + "px)";
    Layout.backdrop.visible = (L.drawer && Layout.drawerOpen) ? 1 : 0;

    // The header
    Layout.headerRow.padding = [L.mobile ? 10 : 20, 0];
    Layout.headerRow.gap = L.mobile ? 6 : 10;
    Layout.btnMenu.visible = L.drawer ? 1 : 0;
    Layout.logo.gap = L.mobile ? 6 : 10;
    Layout.imgLogo.height = logoHeight;
    Layout.imgLogo.width = Math.round(logoHeight * CONFIG.logoRatio);
    Layout.lblVersion.visible = (L.w >= 720) ? 1 : 0;
    Layout.headerSpacer.visible = L.mobile ? 0 : 1;
    Layout.searchBox.width = L.mobile ? "auto" : 300;
    Layout.searchBox.elem.style.flex = L.mobile ? "1 1 auto" : "0 1 300px";
    Layout.inpSearch.inputElement.placeholder = Layout.searchPlaceholder(L);
    Layout.lblSlash.visible = L.mobile ? 0 : 1;
    Layout.btnSite.visible = (L.w >= 760) ? 1 : 0;
    Layout.btnGithub.visible = (L.mobile || !CONFIG.githubURL) ? 0 : 1;

    if (Layout.results) Layout.results.refresh();

};
