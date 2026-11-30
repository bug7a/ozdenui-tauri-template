/* Bismillah */

/*

OzdenUI for Tauri Website - Hero - v26.11

The title, three buttons (start, the demo, the handbook), the npm line, short facts and the picture of the window of
the app.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const HeroSection = function (params = {}) {

    mergeIntoIfMissing(params, { onNavClick: function (key) { } });

    const L = SITE.L;
    const T = SITE.T;
    const SHOT_WIDTH = Math.min(980, L.content);

    const strip = SITE.startSection({ key: "top", dark: 1, align: "center top", gap: L.mobile ? 18 : 24 });
    strip.elem.style.paddingTop = (L.headerH + (L.mobile ? 44 : 90)) + "px";
    strip.elem.style.paddingBottom = (L.mobile ? 60 : 100) + "px";
    // A light behind the title: the orange of the flower and the green of its leaves, faint
    strip.elem.style.backgroundImage = "radial-gradient(ellipse 45% 40% at 35% 0%, rgba(250, 138, 24, 0.2), rgba(250, 138, 24, 0) 70%), "
        + "radial-gradient(ellipse 45% 40% at 65% 0%, rgba(126, 160, 84, 0.16), rgba(126, 160, 84, 0) 70%)";

        // GROUP: The pill of the version
        HGroup({ width: "auto", height: "auto", align: "left center", gap: 8, padding: [14, 7], color: "rgba(250, 138, 24, 0.12)", round: 100 });
        that.border = 1;
        that.borderColor = "rgba(250, 138, 24, 0.3)";

            Box({ width: 7, height: 7, round: 4, color: SITE.ACCENT });
            SITE.label(TEXTS.fill(T.heroEyebrow), { fontSize: 13, textColor: SITE.ACCENT });

        endGroup();

        // LABEL: The title
        SITE.h1(T.heroTitle, 1, Math.min(900, L.content));
        that.elem.style.textAlign = "center";

        // LABEL: The lead
        SITE.lead(T.heroLead, Math.min(720, L.content), 1, 1);

        // GROUP: The buttons
        HGroup({ width: "auto", height: "auto", align: "center center", gap: 12, wrap: 1 });
        that.elem.style.marginTop = "8px";

            SITE.button({ text: T.heroPrimary, icon: "arrow", iconRight: 1, kind: "primary", onClick: function () { params.onNavClick("start"); } });
            SITE.button({ text: T.heroSecondary, icon: "download", kind: "ghost-dark", onClick: function () { params.onNavClick("download"); } });
            SITE.button({ text: T.learnButton, icon: "book", kind: "ghost-dark", onClick: function () { location.href = SiteApp.handbookAddress(); } });

        endGroup();

        HeroSection.createCommandLine();

        // GROUP: The facts
        HGroup({ width: "100%", height: "auto", align: "center center", gap: L.mobile ? 12 : 22, wrap: 1 });

            T.heroFacts.forEach(function (fact) {
                HGroup({ width: "auto", height: "auto", align: "left center", gap: 6 });
                    SITE.icon("check", SITE.ACCENT, 15, 2.6);
                    SITE.label(TEXTS.fill(fact), { fontSize: 14, textColor: SITE.ON_DARK_SOFT });
                endGroup();
            });

        endGroup();

        // GROUP: The app
        const shot = SHOTS.window({ name: "app-home", title: CONFIG.templateName, alt: T.heroShotAlt, width: SHOT_WIDTH });
        shot.elem.style.marginTop = (L.mobile ? 20 : 36) + "px";
        shot.elem.style.boxShadow = "0px 30px 80px rgba(0, 0, 0, 0.5), 0px 0px 0px 1px rgba(255, 255, 255, 0.08)";

    SITE.endSection();

};

// GROUP: "npm create basicjs@latest my-app -- --template tauri" with a copy button
HeroSection.createCommandLine = function () {

    const T = SITE.T;
    const L = SITE.L;

    const line = HGroup({ width: "auto", height: "auto", align: "left center", gap: 12, padding: [16, 8], color: "rgba(255, 255, 255, 0.06)", round: 10 });
    line.border = 1;
    line.borderColor = SITE.ON_DARK_LINE;
    line.elem.style.maxWidth = "100%";

        SITE.label("$", { fontSize: L.mobile ? 12 : 15, textColor: SITE.ON_DARK_FAINT });
        that.elem.style.fontFamily = SITE.MONO;
        SITE.label(SAMPLES.create, { fontSize: L.mobile ? 12 : 15, textColor: SITE.ON_DARK });
        that.elem.style.fontFamily = SITE.MONO;
        that.elem.style.whiteSpace = "normal"; // WHY: on a phone the line is wider than the screen
        that.elem.style.minWidth = "0";
        SITE.button({ icon: "copy", kind: "code", height: 30, fontSize: 13, hint: T.copy, onClick: function () { SITE.copy(SAMPLES.create); } });

    endGroup();

    return line;

};
