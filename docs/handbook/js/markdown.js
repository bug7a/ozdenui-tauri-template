/* Bismillah */

/*

markdown.js - Tauri Starter v0.1 (OzdenUI for Tauri)

THE HANDBOOK PAGE: a small, dependency-free Markdown parser for the handbook files. It splits the text into blocks;
the blocks are drawn with basic.js objects (js/doc-view.js).

What it reads: # headings, paragraphs, - * + and 1. lists (nested), > quotes, ``` code blocks, ---, tables,
**bold**, *italic*, `code`, [links](address), bare https:// addresses.

BLOCKS:
{ type: "heading", level, html, text, id }
{ type: "p", html }
{ type: "list", html }
{ type: "quote", blocks }
{ type: "code", language, code }
{ type: "table", html }
{ type: "hr" }

USAGE:
Markdown.resolveFile = function (fileName) { return chapterId or null; }; // "04-commands.md" -> "commands"
Markdown.chapterId = "commands";    // the chapter being read: a link to "#a-heading" goes to a heading of it
const doc = Markdown.parse(text);   // { blocks, title }

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const Markdown = {};

// Given by the site: "04-commands.md" -> "commands" (null when it is not a chapter)
Markdown.resolveFile = function (fileName) { return null; };

// The id of the chapter being parsed (js/site.js sets it before Markdown.parse)
Markdown.chapterId = "";

// *** BLOCKS:

Markdown.parse = function (text) {

    const lines = String(text).replace(/\r\n?/g, "\n").split("\n");
    const usedIds = {};
    const blocks = Markdown.parseBlocks(lines, usedIds);
    const first = blocks.find(function (block) { return block.type == "heading" && block.level == 1; });

    return {
        blocks: blocks,
        title: first ? first.text : "",
    };

};

Markdown.RE = {
    fence: /^\s*```\s*([\w-]*)\s*$/,
    fenceEnd: /^\s*```\s*$/,
    heading: /^(#{1,6})\s+(.*?)\s*#*\s*$/,
    hr: /^\s*(?:\*\s*){3,}$|^\s*(?:-\s*){3,}$|^\s*(?:_\s*){3,}$/,
    quote: /^\s*>/,
    listItem: /^(\s*)([-*+]|\d+[.)])\s+(.*)$/,
    tableDivider: /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/,
};

Markdown.parseBlocks = function (lines, usedIds) {

    const RE = Markdown.RE;
    const blocks = [];
    let i = 0;

    const isBlockStart = function (line) {
        return RE.fence.test(line) || RE.heading.test(line) || RE.hr.test(line) || RE.quote.test(line) || RE.listItem.test(line);
    };

    while (i < lines.length) {

        const line = lines[i];

        // An empty line
        if (!line.trim()) {
            i++;
            continue;
        }

        // ``` a code block
        // WHY the indent of the fence is taken off its lines: a block inside a list item ("   ```js") has the indent of
        //     the item on every line; it is not a part of the code.
        let match = RE.fence.exec(line);
        if (match) {
            const code = [];
            const fenceIndent = new RegExp("^ {0," + /^ */.exec(line)[0].length + "}");
            i++;
            while (i < lines.length && !RE.fenceEnd.test(lines[i])) {
                code.push(lines[i].replace(fenceIndent, ""));
                i++;
            }
            i++; // the closing line
            blocks.push({ type: "code", language: (match[1] || "").toLowerCase(), code: code.join("\n") });
            continue;
        }

        // # A heading
        match = RE.heading.exec(line);
        if (match) {
            const raw = match[2];
            const text = Markdown.plain(raw);
            let id = Markdown.slug(text) || "section";
            if (usedIds[id]) {
                usedIds[id]++;
                id += "-" + usedIds[id];
            } else {
                usedIds[id] = 1;
            }
            blocks.push({ type: "heading", level: match[1].length, html: Markdown.inline(raw), text: text, id: id });
            i++;
            continue;
        }

        // ---
        if (RE.hr.test(line)) {
            blocks.push({ type: "hr" });
            i++;
            continue;
        }

        // > A quote
        if (RE.quote.test(line)) {
            const inner = [];
            while (i < lines.length && RE.quote.test(lines[i])) {
                inner.push(lines[i].replace(/^\s*>\s?/, ""));
                i++;
            }
            blocks.push({ type: "quote", blocks: Markdown.parseBlocks(inner, usedIds) });
            continue;
        }

        // - A list
        if (RE.listItem.test(line)) {
            const items = [];
            while (i < lines.length && lines[i].trim() && (RE.listItem.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
                items.push(lines[i]);
                i++;
            }
            blocks.push({ type: "list", html: Markdown.listHtml(items) });
            continue;
        }

        // | A table |
        if (line.indexOf("|") > -1 && i + 1 < lines.length && RE.tableDivider.test(lines[i + 1])) {
            const rows = [line];
            i += 2;
            while (i < lines.length && lines[i].indexOf("|") > -1 && lines[i].trim()) {
                rows.push(lines[i]);
                i++;
            }
            blocks.push({ type: "table", html: Markdown.tableHtml(rows) });
            continue;
        }

        // A paragraph
        const paragraph = [];
        while (i < lines.length && lines[i].trim() && !(paragraph.length && isBlockStart(lines[i]))) {
            paragraph.push(lines[i]);
            i++;
        }
        // WHY: a line that ends with two spaces is a line break (<br>).
        const html = paragraph.map(function (item, index) {
            const hardBreak = / {2,}$/.test(item) && index < paragraph.length - 1;
            return Markdown.inline(item.trim()) + (hardBreak ? "<br>" : "");
        }).join(" ").replace(/<br> /g, "<br>");
        blocks.push({ type: "p", html: html });

    }

    return blocks;

};

// A nested list (by its indent)
Markdown.listHtml = function (lines) {

    const items = [];

    lines.forEach(function (line) {
        const match = Markdown.RE.listItem.exec(line);
        if (match) {
            items.push({ indent: match[1].replace(/\t/g, "    ").length, ordered: /\d/.test(match[2]), number: parseInt(match[2], 10), text: match[3] });
        } else if (items.length) {
            items[items.length - 1].text += " " + line.trim();
        }
    });

    let position = 0;

    // WHY start: a code block between "3." and "4." ends the list; the next one goes on from 4, not from 1.
    const render = function (indent) {
        const first = items[position];
        const tag = first.ordered ? "ol" : "ul";
        const start = (first.ordered && first.number > 1) ? ' start="' + first.number + '"' : "";
        let html = "<" + tag + start + ">";
        while (position < items.length && items[position].indent === indent) {
            html += "<li>" + Markdown.inline(items[position].text);
            position++;
            if (position < items.length && items[position].indent > indent) {
                html += render(items[position].indent);
            }
            html += "</li>";
        }
        return html + "</" + tag + ">";
    };

    let out = "";
    while (position < items.length) out += render(items[position].indent);

    return out;

};

Markdown.tableHtml = function (rows) {

    const cells = function (row) {
        return row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (cell) { return cell.trim(); });
    };

    let html = "<table><thead><tr>";
    cells(rows[0]).forEach(function (cell) { html += "<th>" + Markdown.inline(cell) + "</th>"; });
    html += "</tr></thead><tbody>";

    rows.slice(1).forEach(function (row) {
        html += "<tr>";
        cells(row).forEach(function (cell) { html += "<td>" + Markdown.inline(cell) + "</td>"; });
        html += "</tr>";
    });

    return html + "</tbody></table>";

};

// *** INLINE:

Markdown.escape = function (text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
};

Markdown.inline = function (text) {

    // The `code` parts are taken out first: their insides are not read as Markdown.
    const codes = [];
    let html = String(text).replace(/`([^`]+)`/g, function (all, code) {
        codes.push(code);
        return "\u0000" + (codes.length - 1) + "\u0000";
    });

    html = Markdown.escape(html);

    // A bare address: https://...
    html = html.replace(/(^|\s)(https?:\/\/[^\s<]+[^\s<.,;:)!?])/g, function (all, before, url) {
        return before + Markdown.link(url, url);
    });

    // **bold**, __bold__, *italic*
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(^|[^\w])__(.+?)__(?!\w)/g, "$1<strong>$2</strong>");
    html = html.replace(/(^|[^*\w])\*(?![\s*])(.+?)\*(?!\*)/g, "$1<em>$2</em>");

    // [text](address)
    html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (all, label, url) {
        return Markdown.link(url.replace(/&amp;/g, "&"), label, 1);
    });

    // The code parts back in their places
    html = html.replace(/\u0000(\d+)\u0000/g, function (all, index) {
        return Markdown.codeSpan(codes[Number(index)]);
    });

    return html;

};

// <a>: the addresses of the handbook open in the same tab, the others in a new tab.
// WHY the #heading part: the chapters are written for GitHub too, where "05-events-and-state.md#a-heading" and
//     "#a-heading" go to a heading. Here a chapter is "#/id" and its heading "#/id/heading": a bare "#a-heading"
//     would open the first chapter. The slug of the page is used (GitHub keeps ç, ş... and double dashes: DocView
//     finds the heading without the dashes too).
Markdown.link = function (url, labelHtml, labelIsHtml = 0) {

    let href = url;
    const fileMatch = /^(?:\.\/)?((?:\d\d-[\w-]+|README)\.md)(?:#(.*))?$/.exec(url); // WHY README: the introduction of the handbook
    const headingMatch = /^#([^/].*)$/.exec(url);

    if (fileMatch) {
        const chapterId = Markdown.resolveFile(fileMatch[1]);
        if (chapterId) href = Markdown.chapterHash(chapterId, fileMatch[2]);
    } else if (headingMatch && Markdown.chapterId) {
        href = Markdown.chapterHash(Markdown.chapterId, headingMatch[1]);
    }

    const label = labelIsHtml ? labelHtml : Markdown.escape(labelHtml);
    const external = /^https?:/.test(href);

    return '<a href="' + Markdown.escape(href) + '"' + (external ? ' target="_blank" rel="noopener"' : "") + ">" + label + "</a>";

};

// "#/commands", or "#/commands/a-heading" with the part after # of a link
Markdown.chapterHash = function (chapterId, heading = "") {

    let hash = "#/" + chapterId;
    if (!heading) return hash;

    let decoded = heading;
    try {
        decoded = decodeURIComponent(heading);
    } catch (error) {
        decoded = heading;
    }

    const headingId = Markdown.slug(decoded);
    if (headingId) hash += "/" + headingId;

    return hash;

};

// The name of a chapter file, as `04-commands.md`, becomes a link to that chapter.
Markdown.codeSpan = function (code) {

    const html = "<code>" + Markdown.escape(code) + "</code>";

    if (/^(?:\d\d-[\w-]+|README)\.md$/.test(code)) {
        const chapterId = Markdown.resolveFile(code);
        if (chapterId) return '<a href="#/' + chapterId + '">' + html + "</a>";
    }

    return html;

};

// *** TEXT:

// The plain text without the Markdown marks (for the search and the titles).
Markdown.plain = function (text) {
    return String(text)
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/[`*]/g, "")
        .replace(/(^|\s)_+|_+(\s|$)/g, "$1$2")
        .replace(/\s+/g, " ")
        .trim();
};

Markdown.slug = function (text) {
    const map = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };
    return String(text)
        .toLocaleLowerCase("tr")
        .replace(/[çğıöşüâîû]/g, function (char) { return map[char]; })
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60);
};

// The plain text of a block (for the search index).
Markdown.blockText = function (block) {
    if (block.type == "p" || block.type == "list" || block.type == "table") {
        return block.html.replace(/<[^>]+>/g, " ").replace(/&quot;/g, "\"").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    }
    if (block.type == "quote") return block.blocks.map(Markdown.blockText).join(" ");
    if (block.type == "code") return block.code;
    return "";
};
