/* Bismillah */

/*

OzdenUI for Tauri Website - Why - v26.11

Four reasons, in cards, then the measures in a table.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const WhySection = function () {

    const L = SITE.L;
    const T = SITE.T;

    SITE.startSection({ key: "why", color: SITE.BG_SOFT });

        SITE.sectionIntro(T.whyEyebrow, T.whyTitle);

        SITE.startGrid();

            T.why.forEach(function (item) {
                SITE.startCard({ width: L.columns(4), gap: 14 });
                    SITE.iconBadge(item.icon);
                    SITE.h3(item.title);
                    SITE.text(TEXTS.fill(item.text), "100%", 0, 15);
                SITE.endCard();
            });

        SITE.endGrid();

        WhySection.createSpeed();

    SITE.endSection();

};

// GROUP: The measures: the words on the left, the table on the right (one under the other when narrow)
WhySection.createSpeed = function () {

    const L = SITE.L;
    const T = SITE.T;
    const textWidth = L.stacked ? L.content : Math.round(L.content * 0.36);
    const tableWidth = L.stacked ? L.content : L.content - textWidth - 48;

    HGroup({ width: "100%", height: "auto", align: "left center", gap: L.stacked ? 20 : 48, wrap: 1 });
    that.clipContent = 0;
    that.elem.style.marginTop = (L.mobile ? 36 : 64) + "px";

        VGroup({ width: textWidth, height: "auto", align: "left top", gap: 12 });
            SITE.eyebrow(T.speedEyebrow);
            SITE.h3(T.speedTitle);
            that.fontSize = L.mobile ? 22 : 28;
            SITE.text(T.speedLead, "100%", 0, 15);
            SITE.text(T.speedNote, "100%", 0, 14);
        endGroup();

        WhySection.createTable(tableWidth);

    endGroup();

};

// GROUP: A small table of the measures (a grid of labels: the first column on the left, the numbers on the right)
WhySection.createTable = function (width) {

    const L = SITE.L;
    const T = SITE.T;
    const ROW_HEIGHT = L.mobile ? 44 : 50;
    const FIRST_SHARE = 0.34; // the first column takes a third, the three numbers share the rest
    const firstWidth = Math.round((width - 2) * FIRST_SHARE);
    const numberWidth = Math.floor((width - 2 - firstWidth) / 3);
    const PAD = L.mobile ? 10 : 18;

    const table = VGroup({ width: width, height: "auto", align: "left top", gap: 0, color: SITE.CARD, round: 16, border: 1, borderColor: SITE.LINE });
    table.clipContent = 1;

        const addRow = function (cells, isTitle, isLast) {
            HGroup({ width: "100%", height: ROW_HEIGHT, align: "left center", gap: 0, color: isTitle ? "rgba(0, 0, 0, 0.03)" : "transparent" });
            if (!isLast) that.elem.style.borderBottom = "1px solid " + SITE.LINE;
                cells.forEach(function (text, index) {
                    const isFirst = (index === 0);
                    Label({ text: text, width: isFirst ? firstWidth : numberWidth, fontSize: isTitle ? 12 : (L.mobile ? 13 : 15), textColor: isTitle ? SITE.TEXT_SOFT : (isFirst ? SITE.INK : SITE.TEXT) });
                    that.elem.style.padding = "0px " + PAD + "px";
                    that.elem.style.boxSizing = "border-box";
                    that.elem.style.textAlign = isFirst ? "left" : "right";
                    // WHY normal for a title: on a phone a column is narrower than "On the screen" (two lines fit the row)
                    that.elem.style.whiteSpace = isTitle ? "normal" : "nowrap";
                    if (isTitle) that.elem.style.lineHeight = "1.25";
                    if (isTitle || isFirst) that.elem.style.fontFamily = SITE.BOLD;
                    if (!isFirst && !isTitle) that.elem.style.fontVariantNumeric = "tabular-nums";
                });
            endGroup();
        };

        addRow(T.speedColumns, 1, 0);
        T.speedRows.forEach(function (row, index) {
            addRow(row, 0, index == T.speedRows.length - 1);
        });

    endGroup();

    return table;

};
