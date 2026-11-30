/* Bismillah */

/*

theme.js - Tauri Starter v0.1 (OzdenUI for Tauri)

THE HANDBOOK PAGE: the colors, the metrics, the icons and the small UI pieces the page repeats.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const SITE = {

    // *** COLORS:
    // WHY the colors of the main page of the site (js/theme.js one folder up): the site and its handbook are one place.
    //     The grounds are its warm light grounds (the text one a step lighter, for long reading); the accent is a
    //     text here (links, the chosen chapter): the copper of the logo as a text on a light ground (6.1 : 1 on this ground).
    INK: "#141414",
    BG: "#FBFAF7",              // the ground of the text
    SIDEBAR: "#F6F4EF",         // the ground of the main page
    BG_SOFT: "#EDEAE2",
    CARD: "#FFFFFF",
    LINE: "rgba(0, 0, 0, 0.09)",
    LINE_STRONG: "rgba(0, 0, 0, 0.16)",
    TEXT: "rgba(0, 0, 0, 0.82)",
    TEXT_SOFT: "rgba(0, 0, 0, 0.58)",
    TEXT_FAINT: "rgba(0, 0, 0, 0.4)",
    ACCENT: "#A3410A",
    ACCENT_SOFT: "#FCE6D2",
    LINK_LINE: "rgba(163, 65, 10, 0.45)",
    FLASH: "rgba(250, 138, 24, 0.24)",      // a heading that a link brought into view
    SELECTION: "rgba(250, 138, 24, 0.32)",  // the orange of the main page
    NOTE_BG: "#FCF0E4",
    ERROR: "#D64545",
    HEADER_BG: "rgba(251, 250, 247, 0.94)", // BG, a little transparent: the text is blurred under it

    // The code blocks (dark)
    CODE_BG: "#15171C",
    CODE_BAR: "#1C1F26",
    CODE_LINE: "rgba(255, 255, 255, 0.08)",
    CODE_TEXT: "#D6DAE0",
    CODE_SOFT: "rgba(255, 255, 255, 0.5)",
    RUN: "#2EA043",

    BOLD: "opensans-bold",
    MONO: "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace",

    // *** STATE: (js/site.js fills it)
    L: null,    // the metrics
    T: null,    // the texts
    lang: "en",

};

// *** METRICS:
SITE.createMetrics = function () {

    const w = page.width;
    const drawer = (w < CONFIG.drawerBreakpoint) ? 1 : 0;
    const toc = (w >= CONFIG.tocBreakpoint) ? 1 : 0;
    const mobile = (w < 640) ? 1 : 0;

    const contentWidth = drawer ? w : w - CONFIG.sidebarWidth;
    const pad = mobile ? 18 : 40;
    const tocSpace = toc ? CONFIG.tocWidth + 48 : 0;
    const article = Math.max(260, Math.min(CONFIG.articleMaxWidth, contentWidth - (pad * 2) - tocSpace));

    return {
        w: w,
        h: page.height,
        mobile: mobile,
        drawer: drawer,
        toc: toc,
        pad: pad,
        contentWidth: contentWidth,
        article: article,

        h1: mobile ? 30 : 38,
        h2: mobile ? 22 : 25,
        h3: mobile ? 17 : 19,
        body: mobile ? 15 : 16,
        small: 13,
    };

};

// *** ICONS: (inline SVG, no image file)
SITE.ICON_PATHS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    reset: '<path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 3v6h6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
};

SITE.svg = function (name, color = "currentColor", size = 18, strokeWidth = 2) {
    const paths = SITE.ICON_PATHS[name].replace(/currentColor/g, color);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + color
        + '" stroke-width="' + strokeWidth + '" stroke-linecap="round" stroke-linejoin="round" style="display:block">' + paths + '</svg>';
};

// LABEL: An icon
SITE.icon = function (name, color, size = 18, strokeWidth = 2) {

    Label({ text: SITE.svg(name, color, size, strokeWidth), width: size, height: size });
    that.elem.style.flexShrink = "0";

    return that;

};

// *** TEXT PIECES:

// LABEL: One line, as wide as its text.
SITE.label = function (text, params = {}) {

    mergeIntoIfMissing(params, {
        fontSize: 15,
        textColor: SITE.TEXT,
        bold: 0,
        width: "auto",
    });

    Label({
        text: text,
        width: params.width,
        fontSize: params.fontSize,
        textColor: params.textColor,
    });
    if (params.bold) that.elem.style.fontFamily = SITE.BOLD;
    if (params.width == "auto") that.elem.style.whiteSpace = "nowrap";

    return that;

};

// *** BUTTONS:

// GROUP: A button with an icon and / or a text.
// kind: "ghost" (with a border), "plain" (no ground), "code" (on a dark ground), "run" (green)
// NOTE: a group, not a Button: a Button can not hold other objects.
SITE.button = function (params = {}) {

    mergeIntoIfMissing(params, {
        text: "",
        icon: "",
        kind: "ghost",
        height: 36,
        fontSize: 13,
        hint: "",
        onClick: function (self) { },
    });

    const colors = {
        ghost: { base: SITE.CARD, hover: SITE.SIDEBAR, text: SITE.TEXT, border: SITE.LINE_STRONG },
        plain: { base: "transparent", hover: "rgba(0, 0, 0, 0.05)", text: SITE.TEXT, border: "" },
        code: { base: "transparent", hover: "rgba(255, 255, 255, 0.08)", text: SITE.CODE_TEXT, border: "rgba(255, 255, 255, 0.14)" },
        run: { base: SITE.RUN, hover: "#35B24C", text: "#FFFFFF", border: "" },
    }[params.kind];

    const btn = HGroup({
        width: "auto",
        height: params.height,
        align: "center center",
        gap: 7,
        padding: [params.text ? 12 : 0, 0],
        color: colors.base,
        round: 8,
    });
    btn.elem.style.flexShrink = "0";
    if (!params.text) btn.width = params.height;
    if (colors.border) {
        btn.border = 1;
        btn.borderColor = colors.border;
    }

        if (params.icon) {
            btn.lblIcon = SITE.icon(params.icon, colors.text, (params.icon == "play") ? 13 : 16);
        }

        if (params.text) {
            btn.lblText = Label({ text: params.text, fontSize: params.fontSize, textColor: colors.text });
            btn.lblText.elem.style.fontFamily = SITE.BOLD;
            btn.lblText.elem.style.whiteSpace = "nowrap";
        }

    endGroup();

    btn.elem.style.cursor = "pointer";
    btn.elem.setAttribute("role", "button");
    btn.elem.setAttribute("tabindex", "0");
    if (params.hint) {
        btn.elem.title = params.hint;
        btn.elem.setAttribute("aria-label", params.hint);
    }

    btn.setMotion("background-color 0.15s, transform 0.12s");
    btn.on("mouseenter", function () { btn.color = colors.hover; });
    btn.on("mouseleave", function () { btn.color = colors.base; btn.elem.style.transform = "scale(1)"; });
    btn.on("mousedown", function () { btn.elem.style.transform = "scale(0.96)"; });
    btn.on("mouseup", function () { btn.elem.style.transform = "scale(1)"; });
    btn.on("click", function () { params.onClick(btn); });
    btn.on("keydown", function (self, event) {
        if (event.key == "Enter" || event.key == " ") {
            event.preventDefault();
            params.onClick(btn);
        }
    });

    btn.setText = function (text) {
        if (btn.lblText) btn.lblText.text = text;
    };

    return btn;

};

// *** SMALL PIECES:

// BOX: A flexible space (fills the room left in the group)
SITE.spacer = function () {

    Box(0, 0, 1, 1, { color: "transparent" });
    that.elem.style.flex = "1 1 0";
    that.elem.style.minWidth = "0";

    return that;

};

// Adds a scroll bar to a box (nothing when scroll-bar.js is not loaded).
SITE.addScrollBar = function (scrollableBox, params = {}) {

    if (typeof ScrollBar !== "function") return null;

    params.scrollableBox = scrollableBox;
    return ScrollBar(params);

};

// *** DOCUMENT CSS:
// WHY: the inline HTML of the Markdown (<code>, <a>, <ul>, <table>) is inside a Label. The look of these tags can not
//      be given with an inline style; a small style sheet, only inside .hb-text, gives it.
SITE.injectCss = function () {

    if (document.getElementById("hb-site-css")) return;

    const css = ""
        // WHY overflow-wrap: a long address or path is one word: without it, it is cut at the edge of a phone
        + ".hb-text { overflow-wrap: break-word; }"
        + ".hb-text strong, .hb-text b { font-family: opensans-bold; font-weight: normal; color: " + SITE.INK + "; }"
        + ".hb-text em { font-style: italic; }"
        + ".hb-text code { font-family: " + SITE.MONO + "; font-size: 0.86em; background: rgba(0, 0, 0, 0.055);"
        + "  border-radius: 5px; padding: 1px 5px; color: #1F2328; white-space: break-spaces; }"
        + ".hb-text a { color: " + SITE.ACCENT + "; text-decoration: none; border-bottom: 1px solid " + SITE.LINK_LINE + "; }"
        + ".hb-text a:hover { border-bottom-color: " + SITE.ACCENT + "; }"
        + ".hb-text a code { color: inherit; background: " + SITE.ACCENT_SOFT + "; }"
        + ".hb-text ul, .hb-text ol { margin: 0px; padding-left: 24px; }"
        + ".hb-text li { margin: 6px 0px; padding-left: 2px; }"
        + ".hb-text li::marker { color: " + SITE.TEXT_FAINT + "; }"
        // WHY display: block: a table of code wider than a phone scrolls sideways; as a table it left the article
        + ".hb-text table { border-collapse: collapse; width: 100%; font-size: 0.94em; display: block; overflow-x: auto; max-width: 100%; }"
        + ".hb-text th, .hb-text td { border: 1px solid " + SITE.LINE + "; padding: 8px 10px; text-align: left; vertical-align: top; }"
        + ".hb-text th { background: " + SITE.SIDEBAR + "; font-family: opensans-bold; font-weight: normal; }"
        + ".hb-heading code { font-size: 0.82em; }"
        + ".hb-flash { animation: hbFlash 1.4s ease-out; }"
        + "@keyframes hbFlash { 0% { background: " + SITE.FLASH + "; } 100% { background: transparent; } }"
        + "::selection { background: " + SITE.SELECTION + "; }";

    const style = document.createElement("style");
    style.id = "hb-site-css";
    style.textContent = css;
    document.head.appendChild(style);

};
