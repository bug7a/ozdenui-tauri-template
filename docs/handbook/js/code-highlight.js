/* Bismillah */

/*

code-highlight.js - Tauri Starter v0.1 (OzdenUI for Tauri)

THE HANDBOOK PAGE: a small, dependency-free syntax highlighter for its code blocks. It is js/code-highlight.js of the
main page of the site (the same colors, the same class names and the same JavaScript, HTML, CSS and Rust), with the
languages of the chapters that page does not need: shell ("sh") and JSON ("json"), TOML and YAML each with its own
rules, and in Rust the char literals ('"'), the lifetimes ('a) and the primitive types (u32, bool, str).
WHY a copy and not the file of the main page: the handbook reads all eight languages of the chapters; the main page
shows a few short samples.

USAGE:
CodeHighlight.injectCss();
elem.innerHTML = CodeHighlight.highlight(text, "rs"); // "js", "html", "css", "rs", "json", "toml", "yaml", "sh", "text"

NOTE: it is not a full parser, only for colors. A wrong token changes the colors of that line at most.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const CodeHighlight = {};

// *** TOKEN COLORS: (the colors of GitHub on a dark ground)
CodeHighlight.COLORS = {
    c: "#8B949E",   // comment
    k: "#FF7B72",   // keyword
    s: "#A5D6FF",   // string
    r: "#A5D6FF",   // regex
    n: "#79C0FF",   // number
    l: "#79C0FF",   // literal (true, null...), CONSTANT, a variable of the shell
    t: "#FFA657",   // Type / Component (PascalCase), a [section] of TOML
    f: "#D2A8FF",   // function call, a macro of Rust, the command of a shell line
    b: "#7EE787",   // basic.js name (page, that, Box, Label...)
    tag: "#7EE787", // html tag
    at: "#79C0FF",  // html attribute, a key of JSON / TOML / YAML, a flag of a command (--locked)
    av: "#A5D6FF",  // html attribute value
    dt: "#8B949E",  // <!DOCTYPE>
    d: "#D2A8FF",   // an attribute of Rust (#[tauri::command])
};

CodeHighlight.escape = function (text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
};

CodeHighlight.span = function (type, text) {
    return '<span class="bjs-' + type + '">' + CodeHighlight.escape(text) + '</span>';
};

CodeHighlight.highlight = function (text, language) {
    if (language == "html") return CodeHighlight.html(text);
    if (language == "css") return CodeHighlight.css(text);
    if (language == "rs") return CodeHighlight.rs(text);
    if (language == "json") return CodeHighlight.json(text);
    if (language == "toml") return CodeHighlight.toml(text);
    if (language == "yaml") return CodeHighlight.yaml(text);
    if (language == "sh") return CodeHighlight.sh(text);
    if (language == "text") return CodeHighlight.escape(text); // the output of a command, a file tree: no colors
    return CodeHighlight.js(text);
};

// *** JAVASCRIPT:
CodeHighlight.JS_KEYWORDS = new Set(("break case catch class const continue debugger default delete do else export extends finally for "
    + "from function if import in instanceof let new of return static super switch this throw try typeof var void while with yield async await").split(" "));

CodeHighlight.JS_LITERALS = new Set("true false null undefined NaN Infinity".split(" "));

CodeHighlight.BASIC_NAMES = new Set(("page that prevThat basic Box Label Button Input Icon HGroup VGroup AutoLayout startBox endBox "
    + "startFlexBox endFlexBox endGroup startObject endObject startExtendedObject endExtendedObject mergeIntoIfMissing createIn "
    + "setDefaultContainerBox println Black White Alpha random waitAndRun setLoopTimer withPageZoom makeBasicObject").split(" "));

// WHY: after these marks (or these words) a "/" is not a division but a regular expression.
CodeHighlight.REGEX_BEFORE = new Set("( , = : [ ! & | ? { } ; + - * % < > ~ ^".split(" "));
CodeHighlight.REGEX_AFTER_WORDS = new Set("return typeof case else in of new delete void throw yield await".split(" "));

CodeHighlight.RE = {
    blockComment: /\/\*[\s\S]*?(?:\*\/|$)/y,
    lineComment: /\/\/[^\n]*/y,
    string: /"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?/y,
    regex: /\/(?![*\/])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^\/\\\n\[])+\/[dgimsuy]*/y,
    number: /(?:0[xX][\da-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)(?![\w$])/y,
    ident: /[A-Za-z_$][\w$]*/y,
    space: /\s+/y,
};

CodeHighlight.js = function (code) {

    const RE = CodeHighlight.RE;
    const span = CodeHighlight.span;
    const length = code.length;
    let out = "";
    let index = 0;
    let previous = ""; // the last token that means something (not a space or a comment)

    const readAt = function (regex) {
        regex.lastIndex = index;
        const match = regex.exec(code);
        return (match && match[0].length) ? match[0] : null;
    };

    // The first character after a word that is not a space.
    const nextChar = function (from) {
        let i = from;
        while (i < length && (code[i] == " " || code[i] == "\t")) i++;
        return code[i] || "";
    };

    const regexAllowed = function () {
        return previous === "" || CodeHighlight.REGEX_BEFORE.has(previous) || CodeHighlight.REGEX_AFTER_WORDS.has(previous);
    };

    while (index < length) {

        let token = null;
        const char = code[index];

        if (char == "/" && (token = readAt(RE.blockComment))) {
            out += span("c", token);
        } else if (char == "/" && (token = readAt(RE.lineComment))) {
            out += span("c", token);
        } else if ((char == '"' || char == "'" || char == "`") && (token = readAt(RE.string))) {
            out += span("s", token);
            previous = "str";
        } else if (char == "/" && regexAllowed() && (token = readAt(RE.regex))) {
            out += span("r", token);
            previous = "regex";
        } else if (char >= "0" && char <= "9" && (token = readAt(RE.number))) {
            out += span("n", token);
            previous = "num";
        } else if ((token = readAt(RE.ident))) {
            const after = nextChar(index + token.length);
            let type = "";
            if (previous == ".") type = (after == "(") ? "f" : "";
            else if (CodeHighlight.JS_KEYWORDS.has(token)) type = "k";
            else if (CodeHighlight.JS_LITERALS.has(token)) type = "l";
            else if (CodeHighlight.BASIC_NAMES.has(token)) type = "b";
            else if (/^[A-Z][A-Z0-9_]+$/.test(token)) type = "l";
            else if (/^[A-Z]/.test(token)) type = "t";
            else if (after == "(") type = "f";
            out += (type) ? span(type, token) : token;
            previous = token;
        } else if ((token = readAt(RE.space))) {
            out += token;
        } else {
            token = char;
            out += CodeHighlight.escape(token);
            previous = token;
        }

        index += token.length;

    }

    return out;

};

// *** HTML:
CodeHighlight.html = function (code) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    const length = code.length;
    let out = "";
    let index = 0;

    while (index < length) {

        const open = code.indexOf("<", index);

        if (open == -1) {
            out += escape(code.slice(index));
            break;
        }

        // The text
        out += escape(code.slice(index, open));
        index = open;

        // <!-- a comment -->
        if (code.startsWith("<!--", index)) {
            const end = code.indexOf("-->", index + 4);
            const stop = (end == -1) ? length : end + 3;
            out += span("c", code.slice(index, stop));
            index = stop;
            continue;
        }

        // <!DOCTYPE html>
        if (code.startsWith("<!", index)) {
            const end = code.indexOf(">", index);
            const stop = (end == -1) ? length : end + 1;
            out += span("dt", code.slice(index, stop));
            index = stop;
            continue;
        }

        // <tag ...> or </tag>
        const tagMatch = /^<\/?([A-Za-z][\w-]*)/.exec(code.slice(index, index + 64));
        if (!tagMatch) {
            out += escape("<");
            index++;
            continue;
        }

        const tagEnd = CodeHighlight.findTagEnd(code, index);
        const tagText = code.slice(index, tagEnd);
        out += CodeHighlight.htmlTag(tagText);
        index = tagEnd;

        // The content of <script> and <style>
        const tagName = tagMatch[1].toLowerCase();
        const isClosing = (tagText[1] == "/");
        if (!isClosing && (tagName == "script" || tagName == "style")) {
            const closeAt = code.toLowerCase().indexOf("</" + tagName, index);
            const stop = (closeAt == -1) ? length : closeAt;
            const inner = code.slice(index, stop);
            out += (tagName == "script") ? CodeHighlight.js(inner) : escape(inner);
            index = stop;
        }

    }

    return out;

};

// Where a tag ends, past the ">" marks inside quotes.
CodeHighlight.findTagEnd = function (code, from) {

    let quote = "";

    for (let i = from + 1; i < code.length; i++) {
        const char = code[i];
        if (quote) {
            if (char == quote) quote = "";
        } else if (char == '"' || char == "'") {
            quote = char;
        } else if (char == ">") {
            return i + 1;
        }
    }

    return code.length;

};

// Colors one tag: <script src="x.js" type="text/javascript">
CodeHighlight.htmlTag = function (tagText) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    const match = /^(<\/?)([A-Za-z][\w-]*)([\s\S]*?)(\/?>)?$/.exec(tagText);

    if (!match) return escape(tagText);

    let out = escape(match[1]) + span("tag", match[2]);

    const attrs = match[3] || "";
    const attrRegex = /([^\s=\/>]+)(\s*=\s*)?("[^"]*"?|'[^']*'?|[^\s>]+)?/g;
    let last = 0;
    let attr;

    while ((attr = attrRegex.exec(attrs))) {
        if (!attr[0].length) { attrRegex.lastIndex++; continue; }
        out += escape(attrs.slice(last, attr.index));
        out += span("at", attr[1]);
        if (attr[2]) out += escape(attr[2]);
        if (attr[3]) out += span("av", attr[3]);
        last = attr.index + attr[0].length;
    }

    out += escape(attrs.slice(last));
    out += escape(match[4] || "");

    return out;

};

// *** CSS:
// The selectors, the names of the properties, the numbers and the colors.
CodeHighlight.css = function (code) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    let out = "";
    let depth = 0;
    let index = 0;

    // A value: the numbers (px, %) and the #colors
    const value = function (text) {
        let html = "";
        let last = 0;
        const regex = /#[0-9a-fA-F]{3,8}\b|-?\d+(?:\.\d+)?(?:px|%|em|rem|vh|vw|s|ms)?\b|"[^"]*"|'[^']*'/g;
        let match;
        while ((match = regex.exec(text))) {
            html += escape(text.slice(last, match.index));
            html += span(/^["']/.test(match[0]) ? "s" : "n", match[0]);
            last = match.index + match[0].length;
        }
        return html + escape(text.slice(last));
    };

    while (index < code.length) {

        if (code.startsWith("/*", index)) {
            const end = code.indexOf("*/", index + 2);
            const stop = (end == -1) ? code.length : end + 2;
            out += span("c", code.slice(index, stop));
            index = stop;
            continue;
        }

        const char = code[index];

        if (char == "{") { depth++; out += "{"; index++; continue; }
        if (char == "}") { depth = Math.max(0, depth - 1); out += "}"; index++; continue; }

        // The part up to the next special mark
        let next = index;
        while (next < code.length && "{};".indexOf(code[next]) == -1 && !code.startsWith("/*", next)) next++;
        if (next < code.length && code[next] == ";") next++;
        const part = code.slice(index, next);

        if (depth == 0) {
            // A selector: .card h2
            out += part.replace(/^(\s*)([\s\S]*?)(\s*)$/, function (all, before, selector, after) {
                return before + (selector ? span("tag", selector) : "") + after;
            });
        } else {
            // A declaration: display: flex;
            const colon = part.indexOf(":");
            if (colon > -1) {
                const name = part.slice(0, colon);
                const nameMatch = /^(\s*)(.*?)(\s*)$/.exec(name);
                out += nameMatch[1] + span("at", nameMatch[2]) + nameMatch[3] + ":" + value(part.slice(colon + 1));
            } else {
                out += escape(part);
            }
        }

        index = next;

    }

    return out;

};

// *** RUST:
// The same scanner, the rules of Rust. A macro (generate_handler!) is a function call, an attribute (#[tauri::command])
// has its own color. A char literal ('"') is a string; a lifetime ('a, 'static) and a primitive type (u32, bool, str)
// have the color of a keyword, as on GitHub (String, Vec... are types: PascalCase).
CodeHighlight.RS_KEYWORDS = new Set(("as async await break const continue crate dyn else enum extern fn for if impl in let loop match "
    + "mod move mut pub ref return static struct super trait type unsafe use where while").split(" "));
CodeHighlight.RS_LITERALS = new Set("true false self Self Some None Ok Err".split(" "));
CodeHighlight.RS_PRIMITIVES = new Set("bool char str u8 u16 u32 u64 u128 usize i8 i16 i32 i64 i128 isize f32 f64".split(" "));
CodeHighlight.RS_RE = {
    blockComment: /\/\*[\s\S]*?(?:\*\/|$)/y,
    lineComment: /\/\/[^\n]*/y,
    attribute: /#!?\[[^\]\n]*\]/y,
    // WHY the backreference: a raw string r#"..."# ends only at a quote with the same number of #
    string: /b?r(#*)"[\s\S]*?"\1|b?"(?:\\[\s\S]|[^"\\])*"?/y,
    char: /b?'(?:\\(?:x[0-9a-fA-F]{2}|u\{[0-9a-fA-F]{1,6}\}|.)|[^'\\\n])'/y,
    lifetime: /'[A-Za-z_]\w*/y,
    number: /(?:0[xX][\da-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)(?:[iuf](?:8|16|32|64|128|size))?(?![\w])/y,
    ident: /[A-Za-z_]\w*/y,
    space: /\s+/y,
};

CodeHighlight.rs = function (code) {

    const RE = CodeHighlight.RS_RE;
    const span = CodeHighlight.span;
    const length = code.length;
    let out = "";
    let index = 0;
    let previous = ""; // the last token that means something (not a space or a comment)

    const readAt = function (regex) {
        regex.lastIndex = index;
        const match = regex.exec(code);
        return (match && match[0].length) ? match[0] : null;
    };

    const identType = function (token, end) {
        const after = code[end] || "";
        // WHY not before "!=": "count != 0" is a comparison, "println!(" a macro
        if (after == "!" && code[end + 1] != "=") return "f";
        if (previous == "fn") return "f";
        if (previous == "struct" || previous == "enum" || previous == "trait" || previous == "type") return "t";
        if (CodeHighlight.RS_KEYWORDS.has(token)) return "k";
        if (CodeHighlight.RS_LITERALS.has(token)) return "l";
        if (CodeHighlight.RS_PRIMITIVES.has(token)) return "k";
        if (/^[A-Z][A-Z0-9_]+$/.test(token)) return "l";
        if (/^[A-Z]/.test(token)) return "t";
        if (after == "(") return "f";
        return "";
    };

    while (index < length) {

        let token = null;
        const char = code[index];

        if (char == "/" && (token = readAt(RE.blockComment) || readAt(RE.lineComment))) {
            out += span("c", token);
        } else if (char == "#" && (token = readAt(RE.attribute))) {
            out += span("d", token);
        } else if ((char == '"' || char == "r" || char == "b") && (token = readAt(RE.string))) {
            out += span("s", token);
            previous = "str";
        } else if ((char == "'" || char == "b") && (token = readAt(RE.char))) {
            out += span("s", token);
            previous = "str";
        } else if (char == "'" && (token = readAt(RE.lifetime))) {
            out += span("k", token);
            previous = "lifetime";
        } else if (/[0-9]/.test(char) && (token = readAt(RE.number))) {
            out += span("n", token);
            previous = "num";
        } else if ((token = readAt(RE.ident))) {
            const type = identType(token, index + token.length);
            out += (type) ? span(type, token) : token;
            previous = token;
        } else if ((token = readAt(RE.space))) {
            out += token;
        } else {
            token = char;
            out += CodeHighlight.escape(token);
            previous = token;
        }

        index += token.length;

    }

    return out;

};

// *** JSON:
// A key (a string before ":") has the color of a key of TOML and YAML; a string, a number, true / false / null.
// The comments of JSON with comments are gray too.
CodeHighlight.json = function (code) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    const regex = /("(?:\\.|[^"\\\n])*"?)(\s*:)?|(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|\b(true|false|null)\b/g;
    let out = "";
    let last = 0;
    let match;

    while ((match = regex.exec(code))) {
        out += escape(code.slice(last, match.index));
        if (match[1] && match[2]) out += span("at", match[1]) + escape(match[2]);
        else if (match[1]) out += span("s", match[1]);
        else if (match[3]) out += span("c", match[3]);
        else if (match[4]) out += span("n", match[4]);
        else out += span("l", match[5]);
        last = match.index + match[0].length;
    }

    return out + escape(code.slice(last));

};

// *** TOML: (Cargo.toml) line by line: a comment, a [section], a key = a value.
CodeHighlight.toml = function (code) {
    return String(code).split("\n").map(CodeHighlight.tomlLine).join("\n");
};

CodeHighlight.tomlLine = function (line) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;

    const comment = /^(\s*)(#.*)$/.exec(line);
    if (comment) return comment[1] + span("c", comment[2]);

    const section = /^(\s*)(\[\[?[^\]]*\]\]?)(.*)$/.exec(line);
    if (section) return section[1] + span("t", section[2]) + CodeHighlight.tomlValue(section[3]);

    const pair = /^(\s*)("[^"]*"|'[^']*'|[\w.-]+)(\s*=)(.*)$/.exec(line);
    if (pair) return pair[1] + span("at", pair[2]) + escape(pair[3]) + CodeHighlight.tomlValue(pair[4]);

    return CodeHighlight.tomlValue(line); // a line of an array of more lines
};

// A value of TOML: strings, a comment after it, the keys of an inline table ({ version = "2" }), true / false,
// numbers and dates. WHY the strings first: a # inside a string is not a comment.
CodeHighlight.tomlValue = function (text) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    const regex = /("(?:\\.|[^"\\])*"?|'[^']*'?)|(#.*$)|([A-Za-z_][\w-]*)(\s*=)|\b(true|false)\b|([+-]?\b\d[\d_:.-]*(?:[eE][+-]?\d+)?\b)/g;
    let out = "";
    let last = 0;
    let match;

    while ((match = regex.exec(text))) {
        out += escape(text.slice(last, match.index));
        if (match[1]) out += span("s", match[1]);
        else if (match[2]) out += span("c", match[2]);
        else if (match[3]) out += span("at", match[3]) + escape(match[4]);
        else if (match[5]) out += span("l", match[5]);
        else out += span("n", match[6]);
        last = match.index + match[0].length;
    }

    return out + escape(text.slice(last));

};

// *** YAML: (the workflows of GitHub) line by line: a comment, a key: a value, a - list item.
// WHY a block (run: | and the lines under it, deeper): those lines are a text (the commands of a step), not YAML,
//     so they are left plain.
CodeHighlight.yaml = function (code) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    let blockIndent = -1; // the place of the key whose value is | or >: its deeper lines are a text

    return String(code).split("\n").map(function (line) {

        const indent = /^\s*/.exec(line)[0].length;

        if (blockIndent >= 0) {
            if (!line.trim() || indent > blockIndent) return escape(line);
            blockIndent = -1;
        }

        const comment = /^(\s*)(#.*)$/.exec(line);
        if (comment) return comment[1] + span("c", comment[2]);

        const pair = /^(\s*(?:-\s+)?)([\w.\/$-]+|"[^"]*"|'[^']*')(:)(?=\s|$)(.*)$/.exec(line);
        if (pair) {
            if (/^\s*[|>][-+0-9]*\s*(?:#.*)?$/.test(pair[4])) blockIndent = pair[1].length;
            return escape(pair[1]) + span("at", pair[2]) + pair[3] + CodeHighlight.yamlValue(pair[4]);
        }

        const item = /^(\s*-\s+)(.*)$/.exec(line);
        if (item) return escape(item[1]) + CodeHighlight.yamlValue(item[2]);

        return CodeHighlight.yamlValue(line);

    }).join("\n");

};

// A value of YAML: a comment after it, a quoted string, a value that is only a number or true / false / null.
// Other words stay plain (a plain text in YAML: ubuntu-24.04, a path, a command).
CodeHighlight.yamlValue = function (text) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    const commentAt = CodeHighlight.findYamlComment(text);
    const value = (commentAt < 0) ? text : text.slice(0, commentAt);
    const comment = (commentAt < 0) ? "" : span("c", text.slice(commentAt));

    const plain = /^(\s*)(.*?)(\s*)$/.exec(value);
    if (/^-?\d+(?:\.\d+)?$/.test(plain[2])) return plain[1] + span("n", plain[2]) + plain[3] + comment;
    if (/^(?:true|false|null|~)$/.test(plain[2])) return plain[1] + span("l", plain[2]) + plain[3] + comment;

    // A quoted string starts a value or a part of it: after a space, [ { , or :
    const regex = /(^|[\s\[{,:])("(?:\\.|[^"\\])*"?|'(?:[^']|'')*'?)/g;
    let out = "";
    let last = 0;
    let match;

    while ((match = regex.exec(value))) {
        out += escape(value.slice(last, match.index)) + escape(match[1]) + span("s", match[2]);
        last = match.index + match[0].length;
    }

    return out + escape(value.slice(last)) + comment;

};

// Where a comment of YAML starts: a # at the start or after a space, outside a quoted string (-1: none).
CodeHighlight.findYamlComment = function (text) {

    let quote = "";

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const before = (i == 0) ? " " : text[i - 1];
        if (quote) {
            if (char == "\\" && quote == '"') i++;
            else if (char == quote) quote = "";
            continue;
        }
        if ((char == '"' || char == "'") && /[\s\[{,:]/.test(before)) {
            quote = char;
            continue;
        }
        if (char == "#" && /\s/.test(before)) return i;
    }

    return -1;

};

// *** SHELL: (the commands of a terminal: sh, bash, zsh)
// The command of a line (the first word, and the first word after | && || ; or $( ) has the color of a function, a
// flag (--locked, -y) the color of a key, a $VARIABLE the color of a literal; strings and comments as everywhere.
CodeHighlight.SH_KEYWORDS = new Set("if then else elif fi for while until do done case esac in function select return export local".split(" "));
// After these words the next word is a command too (sudo apt install ...), or a NAME=value (export PATH=...)
CodeHighlight.SH_PREFIXES = new Set("sudo time exec then do else elif if while until export local".split(" "));

CodeHighlight.sh = function (code) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;
    // 1 a comment (only where a word starts), 2 a string, 3 a variable or $(, 4 a redirection (2>&1, >>), 5 a flag,
    // 6 a word, 7 an operator, 8 a space, 9 anything else
    const regex = /(#.*$)|("(?:\\.|[^"\\\n])*"?|'[^'\n]*'?)|(\$\{[^}\n]*\}?|\$\(|\$[\w@#?$!*-]?)|(\d*[<>]{1,2}&?\d*)|(--?[A-Za-z][\w-]*)|([^\s"'$|&;()<>`]+)|(\|\||&&|[|;&()])|(\s+)|([\s\S])/gm;
    let out = "";
    let isCommand = 1; // the next word is a command
    let lastToken = "";
    let match;

    while ((match = regex.exec(code))) {

        const token = match[0];

        if (match[1]) {
            out += span("c", token);
        } else if (match[2]) {
            out += span("s", token);
            isCommand = 0;
        } else if (match[3]) {
            // WHY "$" alone: the prompt of a line ($ cargo test), not a variable
            const isPrompt = (token == "$");
            const isSubshell = (token == "$(");
            out += (isPrompt || isSubshell) ? escape(token) : span("l", token);
            if (isSubshell) isCommand = 1;
            else if (!isPrompt) isCommand = 0;
        } else if (match[4]) {
            out += escape(token);
        } else if (match[5]) {
            out += span("at", token);
            isCommand = 0;
        } else if (match[6]) {
            out += CodeHighlight.shWord(token, isCommand);
            const assignment = isCommand && /^[A-Za-z_]\w*=/.test(token);
            isCommand = (assignment || CodeHighlight.SH_PREFIXES.has(token)) ? isCommand : 0;
        } else if (match[7]) {
            out += escape(token);
            if (token != ")") isCommand = 1;
        } else if (match[8]) {
            out += token;
            // WHY lastToken "\": a line that ends with \ goes on in the next line (the same command)
            if (token.indexOf("\n") > -1 && lastToken != "\\") isCommand = 1;
        } else {
            out += escape(token);
        }

        if (!match[8]) lastToken = token;

    }

    return out;

};

// A word of a shell line: a command, a keyword, NAME=value, or a plain word.
CodeHighlight.shWord = function (word, isCommand) {

    const span = CodeHighlight.span;
    const escape = CodeHighlight.escape;

    if (isCommand && CodeHighlight.SH_KEYWORDS.has(word)) return span("k", word);
    if (!isCommand && word == "in") return span("k", word);

    const assignment = /^([A-Za-z_]\w*)(=)(.*)$/.exec(word);
    if (isCommand && assignment) return span("l", assignment[1]) + assignment[2] + escape(assignment[3]);

    if (isCommand && word != "\\") return span("f", word);

    return escape(word);

};

// *** CSS OF THE COLORS:
// WHY: the colors could be inline styles too, but a class name is much shorter in thousands of lines.
CodeHighlight.injectCss = function () {

    if (document.getElementById("bjs-code-css")) return;

    let css = "";
    for (let type in CodeHighlight.COLORS) {
        css += ".bjs-" + type + "{color:" + CodeHighlight.COLORS[type] + ";}";
    }
    css += ".bjs-c{font-style:italic;}";

    const style = document.createElement("style");
    style.id = "bjs-code-css";
    style.textContent = css;
    document.head.appendChild(style);

};
