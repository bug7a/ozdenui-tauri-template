/* Bismillah */

/*

OzdenUI for Tauri Website - Download - v26.11

The demo for each system (a card: the mark of the system, its files, the button), from the latest release of the
repository (CONFIG.releasesURL; the workflow build.yml of the template makes it).

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const DownloadSection = function () {

    const L = SITE.L;
    const T = SITE.T;

    SITE.startSection({ key: "download", color: SITE.BG_SOFT });

        SITE.sectionIntro(T.downloadEyebrow, T.downloadTitle, T.downloadLead);

        SITE.startGrid();
            T.systems.forEach(function (system) {
                DownloadSection.card(system);
            });
        SITE.endGrid();

        SITE.text(T.downloadNote, Math.min(760, L.content), 0, 14);
        that.elem.style.textAlign = "center";
        that.elem.style.alignSelf = "center";
        that.elem.style.marginTop = (L.mobile ? 4 : 10) + "px";

    SITE.endSection();

};

// GROUP: The card of a system
DownloadSection.card = function (system) {

    const L = SITE.L;
    const T = SITE.T;

    SITE.startCard({ width: L.columns(3), gap: 10, padding: L.mobile ? 22 : 28 });
    that.elem.style.alignItems = "center"; // WHY: the mark, the texts and the button in the middle of the card

        // GROUP: The mark of the system
        VGroup({ width: 64, height: 64, align: "center center", color: SITE.INK, round: 18 });
        that.elem.style.flexShrink = "0";
        that.elem.style.marginBottom = "6px";
            SITE.icon(system.icon, "#FFFFFF", 30, 1.8);
        endGroup();

        SITE.h3(system.name, 0, "auto");
        SITE.label(system.files, { fontSize: 13, textColor: SITE.TEXT_SOFT });
        that.elem.style.fontFamily = SITE.MONO;
        SITE.label(system.note, { fontSize: 13, textColor: SITE.TEXT_FAINT });

        const button = SITE.button({ text: T.downloadButton, icon: "download", kind: "dark", height: 44, fontSize: 15, onClick: function () { window.open(CONFIG.releasesURL, "_blank", "noopener"); } });
        button.elem.style.marginTop = "10px";

    SITE.endCard();

};
