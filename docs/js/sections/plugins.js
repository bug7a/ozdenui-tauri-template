/* Bismillah */

/*

OzdenUI for Tauri Website - Plugins - v26.11

An official plugin of Tauri with no Rust to write: the folder dialog of the "Open..." button, in three steps (the
command, the three places it wrote, the call of the page), then the names of the other official plugins.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const PluginsSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const columnWidth = L.stacked ? L.content : L.columns(2);
    const codes = [
        { title: "terminal", code: SAMPLES.pluginAdd, language: "text", copy: 1 },
        // WHY copy 0: three lines of three files, written by the command: nothing to paste
        { title: "3 files", code: SAMPLES.pluginWritten, language: "toml", copy: 0 },
        { title: "backend.js, app.js", code: SAMPLES.pluginUse, language: "js", copy: 1 },
    ];

    SITE.startSection({ key: "plugins" });

        SITE.sectionIntro(T.pluginsEyebrow, T.pluginsTitle, T.pluginsLead);

        // GROUP: The command and what it wrote on the left (1, 2), the code of the page on the right (3); one under
        //        the other in their order when narrow
        HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
        that.clipContent = 0;

            VGroup({ width: columnWidth, height: "auto", align: "left top", gap: L.gap });
            that.clipContent = 0;
                PluginsSection.step(1, T.pluginsSteps[0], codes[0], columnWidth);
                PluginsSection.step(2, T.pluginsSteps[1], codes[1], columnWidth);
            endGroup();

            VGroup({ width: columnWidth, height: "auto", align: "left top", gap: L.gap });
            that.clipContent = 0;
                PluginsSection.step(3, T.pluginsSteps[2], codes[2], columnWidth);
            endGroup();

        endGroup();

        PluginsSection.createOthers();

    SITE.endSection();

};

// GROUP: A step: its number, its title and its code
PluginsSection.step = function (number, title, code, width) {

    VGroup({ width: width, height: "auto", align: "left top", gap: 12 });
    that.clipContent = 0;

        HGroup({ width: "100%", height: "auto", align: "left center", gap: 10 });
            StartSection.number(number, 28);
            SITE.h3(title, 0, "auto");
        endGroup();

        SITE.codePanel({ title: code.title, code: code.code, language: code.language, width: width, copy: code.copy });

    endGroup();

};

// GROUP: The other official plugins (chips) and a link to all of them
PluginsSection.createOthers = function () {

    const L = SITE.L;
    const T = SITE.T;

    VGroup({ width: "100%", height: "auto", align: "center top", gap: 14 });
    that.elem.style.marginTop = (L.mobile ? 20 : 36) + "px";

        SITE.label(T.pluginsOthersTitle, { fontSize: 15, textColor: SITE.TEXT_SOFT });
        that.elem.style.whiteSpace = "normal";
        that.elem.style.textAlign = "center";

        HGroup({ width: "100%", height: "auto", align: "center center", gap: 8, wrap: 1 });
            T.pluginsOthers.forEach(function (name) {
                SITE.chip(name, { mono: 1, fontSize: 13, color: "rgba(0, 0, 0, 0.05)", textColor: SITE.TEXT });
            });
        endGroup();

        SITE.button({ text: T.pluginsMore, icon: "arrow", iconRight: 1, kind: "ghost", height: 42, fontSize: 14, onClick: function () { window.open(CONFIG.tauriPluginsURL, "_blank", "noopener"); } });

    endGroup();

};
