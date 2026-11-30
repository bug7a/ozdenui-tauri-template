/* Bismillah */

/*

OzdenUI for Tauri Website - Ship it - v26.11

The workflow build.yml of the template: a tag builds the installers of every system into a draft release.
The words and the tag commands on the left, the workflow on the right.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const ShipSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const columnWidth = L.stacked ? L.content : L.columns(2);

    SITE.startSection({ key: "ship", dark: 1 });

        HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
        that.clipContent = 0;

            // GROUP: The words, the points, the tag
            VGroup({ width: columnWidth, height: "auto", align: "left top", gap: 16 });
            that.clipContent = 0;

                SITE.eyebrow(T.shipEyebrow, 1);
                SITE.h2(T.shipTitle, 1, 0);
                SITE.lead(T.shipLead, "100%", 1, 0);

                T.shipPoints.forEach(function (point) {
                    HGroup({ width: "100%", height: "auto", align: "left center", gap: 10 });
                        SITE.icon("check", SITE.ACCENT, 16, 2.6);
                        SITE.label(point, { fontSize: 15, textColor: SITE.ON_DARK_SOFT });
                        that.elem.style.whiteSpace = "normal";
                    endGroup();
                });

                SITE.codePanel({ title: "terminal", code: SAMPLES.tag, language: "text", width: columnWidth });

                ShipSection.createSystems();

            endGroup();

            SITE.codePanel({ title: "build.yml", code: SAMPLES.workflow, language: "yaml", width: columnWidth });

        endGroup();

    SITE.endSection();

};

// GROUP: The marks of the three systems in a row
ShipSection.createSystems = function () {

    const T = SITE.T;

    HGroup({ width: "auto", height: "auto", align: "left center", gap: 10, wrap: 1 });
        T.systems.forEach(function (system) {
            HGroup({ width: "auto", height: 36, align: "left center", gap: 8, padding: [12, 0], round: 18, border: 1, borderColor: SITE.ON_DARK_LINE });
                SITE.icon(system.icon, SITE.ON_DARK, 16, 1.8);
                SITE.label(system.name, { fontSize: 14, textColor: SITE.ON_DARK });
            endGroup();
        });
    endGroup();

};
