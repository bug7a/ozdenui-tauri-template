/* Bismillah */

/*

OzdenUI for Tauri Website - Inside - v26.11

The files of the template as a tree (a line and what it is), next to the steps that make it your own.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const InsideSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const columnWidth = L.stacked ? L.content : L.columns(2);

    SITE.startSection({ key: "inside" });

        SITE.sectionIntro(T.insideEyebrow, T.insideTitle, T.insideLead);

        HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
        that.clipContent = 0;

            InsideSection.createTree(columnWidth);
            InsideSection.createOwnSteps(columnWidth);

        endGroup();

    SITE.endSection();

};

// GROUP: The tree in a dark panel: the line of a file, and what it is in a soft color
InsideSection.createTree = function (width) {

    const L = SITE.L;
    const T = SITE.T;
    const fontSize = L.mobile ? 12 : 13;

    const panel = VGroup({ width: width, height: "auto", align: "left top", gap: 0, color: SITE.CODE_BG, round: 14 });
    panel.elem.style.flexShrink = "0";

        SITE.codeBar("my-app", "", "");

        VGroup({ width: "100%", height: "auto", align: "left top", gap: 0, padding: [18, 16] });

            SAMPLES.tree.forEach(function (item) {
                const note = item[1] ? T.tree[item[1].split(".")[1]] : "";
                HGroup({ width: "100%", height: "auto", align: "left center", gap: 12 });
                that.elem.style.minHeight = Math.round(fontSize * 1.9) + "px";
                    SITE.label(basic.escapeHtml(item[0]), { fontSize: fontSize, textColor: item[0].endsWith("/") ? "#79C0FF" : SITE.CODE_TEXT });
                    that.elem.style.fontFamily = SITE.MONO;
                    that.elem.style.whiteSpace = "pre";
                    if (note && !L.mobile) {
                        SITE.label(note, { fontSize: fontSize, textColor: SITE.CODE_SOFT });
                        that.elem.style.whiteSpace = "normal";
                    }
                endGroup();
            });

        endGroup();

    endGroup();

    return panel;

};

// GROUP: "Make it your own": numbered steps in a white card
InsideSection.createOwnSteps = function (width) {

    const T = SITE.T;

    SITE.startCard({ width: width, gap: 16, hover: 0 });

        SITE.h3(T.ownTitle);

        T.ownSteps.forEach(function (text, index) {
            HGroup({ width: "100%", height: "auto", align: "left top", gap: 12 });
                StartSection.number(index + 1, 26);
                SITE.text(text, "auto", 0, 15);
                that.elem.style.flex = "1 1 0";
                that.elem.style.minWidth = "0";
            endGroup();
        });

    SITE.endCard();

};
