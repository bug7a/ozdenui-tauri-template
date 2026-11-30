/* Bismillah */

/*

OzdenUI for Tauri Website - How it works - v26.11

The page asks, Rust answers: the command of Rust next to the call of the page, and three points under them.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const HowSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const columnWidth = L.stacked ? L.content : L.columns(2);

    SITE.startSection({ key: "how" });

        SITE.sectionIntro(T.howEyebrow, T.howTitle, T.howLead);

        // GROUP: Rust and JavaScript (one under the other on a phone and a tablet)
        HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
        that.clipContent = 0;

            SITE.codePanel({ title: "Rust", note: "src-tauri/src/", code: SAMPLES.command, language: "rs", width: columnWidth });
            SITE.codePanel({ title: "JavaScript", note: "ui/", code: SAMPLES.invoke, language: "js", width: columnWidth });

        endGroup();

        // GROUP: The points
        SITE.startGrid();
        that.elem.style.marginTop = (L.mobile ? 12 : 24) + "px";
            T.howPoints.forEach(function (point) {
                HowSection.point(point.title, point.text, L.columns(3));
            });
        SITE.endGrid();

    SITE.endSection();

};

// GROUP: A point: a check, its title and its text
HowSection.point = function (title, text, width, dark = 0) {

    HGroup({ width: width, height: "auto", align: "left top", gap: 12 });

        SITE.icon("check", SITE.RUN, 18, 2.6);

        VGroup({ width: width - 30, height: "auto", align: "left top", gap: 4 });
            SITE.h3(title, dark);
            that.fontSize = 17;
            SITE.text(text, "100%", dark, 15);
        endGroup();

    endGroup();

};
