/* Bismillah */

/*

OzdenUI for Tauri Website - Learn - v26.11

The handbook of the template: its chapters in cards (in their order, down the columns), the button of the handbook
page of the site; then the rules for an AI assistant (AGENTS.md) next to its parts.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const LearnSection = function () {

    const L = SITE.L;
    const T = SITE.T;

    SITE.startSection({ key: "learn", color: SITE.BG_SOFT });

        SITE.sectionIntro(T.learnEyebrow, T.learnTitle, TEXTS.fill(T.learnLead));

        LearnSection.createChapters();

        // GROUP: The button of the handbook page, and where the same chapters are in a copy
        VGroup({ width: "100%", height: "auto", align: "center top", gap: 14 });
        that.clipContent = 0;
        that.elem.style.marginTop = (L.mobile ? 8 : 16) + "px";

            SITE.button({ text: T.learnButton, icon: "book", kind: "dark", height: 44, fontSize: 15, onClick: function () { location.href = SiteApp.handbookAddress(); } });
            SITE.text(T.learnNote, Math.min(640, L.content), 0, 14);
            that.elem.style.textAlign = "center";

        endGroup();

        LearnSection.createAgents();

    SITE.endSection();

};

// GROUP: The chapters in cards: three columns on a wide screen, two on a tablet, one on a phone
LearnSection.createChapters = function () {

    const L = SITE.L;
    const T = SITE.T;
    const cardWidth = L.columns(3);
    let columnCount = 3;
    if (L.tablet) columnCount = 2;
    if (L.mobile) columnCount = 1;
    const perColumn = Math.ceil(T.chapters.length / columnCount);

    SITE.startGrid();
        for (let column = 0; column < columnCount; column++) {
            const first = column * perColumn;
            LearnSection.chapterCard(T.chapters.slice(first, first + perColumn), first + 1, cardWidth);
        }
    SITE.endGrid();

};

// GROUP: A card of chapters, one under the other: the number, the title and what it gives
LearnSection.chapterCard = function (chapters, firstNumber, width) {

    const L = SITE.L;
    const ROW_SPACE = L.mobile ? 14 : 16;

    SITE.startCard({ width: width, gap: 0, padding: [L.mobile ? 18 : 22, 6], hover: 0 });

        chapters.forEach(function (chapter, index) {

            HGroup({ width: "100%", height: "auto", align: "left top", gap: 12, padding: [0, ROW_SPACE] });
            if (index > 0) that.elem.style.borderTop = "1px solid " + SITE.LINE;

                StartSection.number(firstNumber + index, 28);

                VGroup({ width: "auto", height: "auto", align: "left top", gap: 2 });
                that.elem.style.flex = "1 1 0";
                that.elem.style.minWidth = "0";
                    SITE.h3(chapter.title);
                    that.fontSize = 16;
                    SITE.text(chapter.text, "100%", 0, 14);
                endGroup();

            endGroup();

        });

    SITE.endCard();

};

// GROUP: With an AI assistant: the words on the left, the parts of AGENTS.md on the right (as a step of Start)
LearnSection.createAgents = function () {

    const L = SITE.L;
    const T = SITE.T;
    const stacked = L.stacked;
    const textWidth = stacked ? L.content : Math.round(L.content * 0.36);
    const codeWidth = stacked ? L.content : L.content - textWidth - 48;

    HGroup({ width: "100%", height: "auto", align: "left top", gap: stacked ? 18 : 48, wrap: stacked ? 1 : 0 });
    that.clipContent = 0;
    that.elem.style.marginTop = (stacked ? 28 : 56) + "px";

        VGroup({ width: textWidth, height: "auto", align: "left top", gap: 12 });
        that.clipContent = 0;

            SITE.iconBadge("chat");
            SITE.h3(T.agentsTitle);
            SITE.text(T.agentsText, "100%", 0, 15);
            SITE.text(T.agentsKeep, "100%", 0, 15);

            // WHY only on the published site: _make-repo.sh --with-site writes llms.txt there
            if (CONFIG.siteURL) {
                SITE.button({ text: CONFIG.llmsFile, icon: "arrow", iconRight: 1, kind: "ghost", height: 40, fontSize: 14, onClick: function () { window.open(SITE.rootUrl(CONFIG.llmsFile), "_blank", "noopener"); } });
            }

        endGroup();

        // WHY copy 0: a few lines of each part of the file, not the file
        const panel = SITE.codePanel({ title: "AGENTS.md", code: SAMPLES.agents, language: "text", width: codeWidth, copy: 0 });
        panel.elem.style.alignSelf = "center";

    endGroup();

};
