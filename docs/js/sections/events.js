/* Bismillah */

/*

OzdenUI for Tauri Website - Events - v26.11

Rust sends events: the words, the window of the app after "Sizes", the code of Rust and of the page.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const EventsSection = function () {

    const L = SITE.L;
    const T = SITE.T;
    const columnWidth = L.stacked ? L.content : L.columns(2);

    SITE.startSection({ key: "events", dark: 1 });

        HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
        that.clipContent = 0;

            // GROUP: The words and the points
            VGroup({ width: columnWidth, height: "auto", align: "left top", gap: 16 });
            that.clipContent = 0;

                SITE.eyebrow(T.eventsEyebrow, 1);
                SITE.h2(T.eventsTitle, 1, 0);
                SITE.lead(T.eventsLead, "100%", 1, 0);

                T.eventsPoints.forEach(function (point) {
                    HGroup({ width: "100%", height: "auto", align: "left center", gap: 10 });
                        SITE.icon("check", SITE.ACCENT, 16, 2.6);
                        SITE.label(point, { fontSize: 15, textColor: SITE.ON_DARK_SOFT });
                        that.elem.style.whiteSpace = "normal";
                    endGroup();
                });

            endGroup();

            // GROUP: The app after "Sizes"
            VGroup({ width: columnWidth, height: "auto", align: "center top" });
            that.clipContent = 0;
                SHOTS.window({ name: "app-sizes", title: CONFIG.templateName, alt: T.eventsShotAlt, width: columnWidth });
            endGroup();

        endGroup();

        // GROUP: Rust sends, the page listens
        HGroup({ width: "100%", height: "auto", align: "center top", gap: L.gap, wrap: 1 });
        that.clipContent = 0;
        that.elem.style.marginTop = (L.mobile ? 12 : 24) + "px";

            SITE.codePanel({ title: "Rust", note: "emit", code: SAMPLES.emit, language: "rs", width: columnWidth });
            SITE.codePanel({ title: "JavaScript", note: "listen", code: SAMPLES.listen, language: "js", width: columnWidth });

        endGroup();

    SITE.endSection();

};
