/* Bismillah */

/*

OzdenUI for Tauri Website - A real app - v26.12

Ozden DB, a desktop app built on the plan of the template: its picture, what it shares with the template, and
links to its website (with a live demo of its window) and its source.

Started Date: December 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const RealAppSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const columnWidth = L.stacked ? L.content : L.columns(2);

    SITE.startSection({ key: "realApp", color: SITE.BG_SOFT });

        HGroup({ width: "100%", height: "auto", align: "center center", gap: L.gap, wrap: 1 });
        that.clipContent = 0;

            // GROUP: The words, the points, the links
            VGroup({ width: columnWidth, height: "auto", align: "left top", gap: 16 });
            that.clipContent = 0;

                SITE.eyebrow(T.realAppEyebrow);
                SITE.h2(T.realAppTitle, 0, 0);
                SITE.lead(T.realAppLead, "100%");

                T.realAppPoints.forEach(function (point) {
                    RealAppSection.createPoint(point);
                });

                SITE.text(T.realAppLessons, "100%", 0, 14);

                RealAppSection.createLinks();

            endGroup();

            // GROUP: Its window
            SHOTS.window({ name: "ozden-db", title: "Ozden DB", alt: T.realAppShotAlt, width: columnWidth });

        endGroup();

    SITE.endSection();

};

RealAppSection.ICON_SIZE = 16;
RealAppSection.ICON_TOP = 5; // (a line of 15 px text is about 25 px high)

// GROUP: A point, with a check before it
RealAppSection.createPoint = function (point) {

    HGroup({ width: "100%", height: "auto", align: "left top", gap: 10 });

        SITE.icon("check", SITE.RUN, RealAppSection.ICON_SIZE, 2.6);
        that.css = { marginTop: RealAppSection.ICON_TOP + "px" }; // WHY: in the middle of the first line of the text

        SITE.text(point, "auto", 0, 15);
        that.css = { flex: "1 1 0", minWidth: "0" };

    endGroup();

};

// GROUP: Its website and its source, each in a new tab
RealAppSection.createLinks = function () {

    const T = SITE.T;

    HGroup({ width: "100%", height: "auto", align: "left center", gap: 10, wrap: 1 });
    that.css = { marginTop: "6px" };
    that.clipContent = 0;

        SITE.button({
            text: T.realAppSite,
            icon: "arrow",
            iconRight: 1,
            kind: "dark",
            height: 44,
            fontSize: 15,
            hint: T.realAppSiteHint,
            onClick: function () { window.open(CONFIG.realAppURL, "_blank", "noopener"); },
        });

        SITE.button({
            text: T.realAppSource,
            icon: "github",
            kind: "ghost",
            height: 44,
            fontSize: 15,
            onClick: function () { window.open(CONFIG.realAppSourceURL, "_blank", "noopener"); },
        });

    endGroup();

};
