/* Bismillah */

/*

OzdenUI for Tauri Website - Start - v26.11

Four steps: make your copy ("Use this template" or npm), set up Rust once, run it, build the app.
On a wide screen the words of a step are on the left and its code on the right (as the site of basic.js).

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const StartSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const stacked = L.stacked;
    const textWidth = stacked ? L.content : Math.round(L.content * 0.36);
    const codeWidth = stacked ? L.content : L.content - textWidth - 48;
    const codes = StartSection.codes();

    SITE.startSection({ key: "start", gap: stacked ? 36 : 44 });

        SITE.sectionIntro(T.startEyebrow, T.startTitle);

        T.steps.forEach(function (step, index) {

            // GROUP: A step
            HGroup({ width: "100%", height: "auto", align: "left top", gap: stacked ? 18 : 48, wrap: stacked ? 1 : 0 });
            that.clipContent = 0;

                // GROUP: The words (and a link)
                VGroup({ width: textWidth, height: "auto", align: "left top", gap: 12 });
                that.clipContent = 0;
                    StartSection.number(index + 1);
                    SITE.h3(step.title);
                    SITE.text(TEXTS.fill(step.text), "100%", 0, 15);
                    StartSection.linkOf(index);
                endGroup();

                const code = codes[index];
                const panel = SITE.codePanel({ title: code.title, code: code.code, language: code.language, width: codeWidth });
                panel.elem.style.alignSelf = "center";

            endGroup();

        });

        SITE.text(TEXTS.fill(T.startNote), Math.min(760, L.content), 0, 14);
        that.elem.style.textAlign = "center";
        that.elem.style.alignSelf = "center";

    SITE.endSection();

};

// The code of each step: all in a terminal
StartSection.codes = function () {
    return [
        { title: "terminal", code: SAMPLES.create, language: "text" },
        { title: "terminal", code: SAMPLES.setup, language: "text" },
        { title: "terminal", code: SAMPLES.dev, language: "text" },
        { title: "terminal", code: SAMPLES.build, language: "text" },
    ];
};

// The first step has the button of GitHub, the second the list of Tauri
StartSection.linkOf = function (index) {

    const T = SITE.T;
    const open = function (url) { window.open(url, "_blank", "noopener"); };

    if (index === 0) {
        SITE.button({ text: T.startUseTemplate, icon: "github", kind: "ghost", height: 40, fontSize: 14, onClick: function () { open(CONFIG.useTemplateURL); } });
    }
    if (index === 1) {
        SITE.button({ text: T.startPrerequisites, icon: "arrow", iconRight: 1, kind: "ghost", height: 40, fontSize: 14, onClick: function () { open(CONFIG.tauriPrerequisitesURL); } });
    }

};

// LABEL: The number of a step in a circle
StartSection.number = function (number, size = 38) {

    Label({ text: String(number), width: size, height: size, fontSize: Math.round(size * 0.45), textColor: SITE.DARK, color: SITE.ACCENT, round: size / 2 });
    that.elem.style.fontFamily = SITE.BOLD;
    that.elem.style.display = "flex";
    that.elem.style.alignItems = "center";
    that.elem.style.justifyContent = "center";
    that.elem.style.flexShrink = "0";

    return that;

};
