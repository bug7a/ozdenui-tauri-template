/* Bismillah */

/*

OzdenUI for Tauri Website - Questions - v26.11

Short questions and answers, in two columns of cards (one on a phone).

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const FaqSection = function () {

    const L = SITE.L;
    const T = SITE.T;

    SITE.startSection({ key: "faq", color: SITE.BG_SOFT });

        SITE.sectionIntro(T.faqEyebrow, T.faqTitle);

        SITE.startGrid();
            T.faq.forEach(function (item) {
                SITE.startCard({ width: L.columns(2), gap: 10, hover: 0 });
                    HGroup({ width: "100%", height: "auto", align: "left top", gap: 12 });
                        SITE.icon("help", SITE.ACCENT_TEXT, 20, 2);
                        that.elem.style.marginTop = "2px";
                        SITE.h3(item.q, 0, "auto");
                        that.elem.style.flex = "1 1 0";
                    endGroup();
                    SITE.text(TEXTS.fill(item.a), "100%", 0, 15);
                SITE.endCard();
            });
        SITE.endGrid();

    SITE.endSection();

};
