/* Bismillah */

/*

OzdenUI for Tauri Website - Checks - v26.11

The tests of the template (cargo test, the window check, the workflow tests.yml) next to the lines of the window
check, then its security (the security policy and the capabilities file) next to the two settings.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const ChecksSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const columnWidth = L.stacked ? L.content : L.columns(2);

    SITE.startSection({ key: "checks", dark: 1 });

        // GROUP: The tests: the words and the points on the left, the lines of the window check on the right
        HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
        that.clipContent = 0;

            VGroup({ width: columnWidth, height: "auto", align: "left top", gap: 16 });
            that.clipContent = 0;

                SITE.eyebrow(T.checksEyebrow, 1);
                SITE.h2(T.checksTitle, 1, 0);
                SITE.lead(T.checksLead, "100%", 1, 0);

                T.checksPoints.forEach(function (point) {
                    ChecksSection.point(TEXTS.fill(point));
                });

            endGroup();

            // WHY copy 0: the lines are what the check prints, not commands to paste
            SITE.codePanel({ title: "terminal", code: SAMPLES.checks, language: "text", width: columnWidth, copy: 0 });

        endGroup();

        ChecksSection.createSecurity(columnWidth);

    SITE.endSection();

};

// GROUP: Safe by default: the words and the points on the left, the security policy and the capabilities on the right
ChecksSection.createSecurity = function (columnWidth) {

    const L = SITE.L;
    const T = SITE.T;

    HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
    that.clipContent = 0;
    that.elem.style.marginTop = (L.mobile ? 36 : 64) + "px";

        VGroup({ width: columnWidth, height: "auto", align: "left top", gap: 16 });
        that.clipContent = 0;

            SITE.iconBadge("shield", 1);
            SITE.h3(T.securityTitle, 1);
            that.fontSize = L.mobile ? 22 : 28;
            SITE.text(T.securityText, "100%", 1, 15);

            T.securityPoints.forEach(function (point) {
                ChecksSection.point(point);
            });

            SITE.text(T.securityNote, "100%", 1, 14);

        endGroup();

        SITE.codePanel({ title: "tauri.conf.json, default.json", code: SAMPLES.security, language: "json", width: columnWidth });

    endGroup();

};

// GROUP: A point on the dark ground: a check and a text that may hold <code>
ChecksSection.point = function (text) {

    const ICON_SIZE = 16;
    const ICON_TOP = 5; // WHY: in the middle of the first line of the text (a line of 15 px text is about 25 px high)

    HGroup({ width: "100%", height: "auto", align: "left top", gap: 10 });
        SITE.icon("check", SITE.ACCENT, ICON_SIZE, 2.6);
        that.elem.style.marginTop = ICON_TOP + "px";
        SITE.text(text, "auto", 1, 15);
        that.elem.style.flex = "1 1 0";
        that.elem.style.minWidth = "0";
    endGroup();

};
