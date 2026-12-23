/* Bismillah */

/*

OzdenUI for Tauri Website - Samples - v26.11

The code of the page (shown, not run). Every sample is the code of the template (04-templates/tauri-starter), only
shorter: a cut is a line of "...", nothing is added but the name of the file on the first line. When a file of the
template changes, its sample here changes with it:
SAMPLES.command: src-tauri/src/files.rs and main.rs · SAMPLES.invoke: ui/backend.js and ui/app.js
SAMPLES.emit: src-tauri/src/sizes.rs · SAMPLES.listen: ui/sizes.js and ui/backend.js
SAMPLES.plugin*: the plugin of the "Open..." button · SAMPLES.checks, SAMPLES.security: checks/window-check.js,
tauri.conf.json, capabilities/default.json · SAMPLES.workflow: .github/workflows/build.yml · SAMPLES.agents: AGENTS.md
SAMPLES.tree: the tree of the files of README.md.

Started Date: November 2026
Webpage: https://bug7a.github.io/ozdenui-tauri-template/

Copyright 2020-2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const SAMPLES = {};

// *** THE PAGE ASKS, RUST ANSWERS

SAMPLES.command = [
    '// src-tauri/src/files.rs',
    '#[tauri::command(async)]',
    'pub fn list_folder(',
    '    app: tauri::AppHandle,',
    '    path: String,',
    '    show_hidden: bool,',
    ') -> Result<Folder, String> {',
    '    let folder = if path.is_empty() {',
    '        app.path().home_dir().map_err(|error| error.to_string())?',
    '    } else {',
    '        PathBuf::from(path)',
    '    };',
    '    read_folder(&folder, show_hidden)',
    '}',
    '',
    '// src-tauri/src/main.rs',
    'let builder = tauri::Builder::default()',
    '    ...',
    '    // The commands the page can call. A new one: write it with #[tauri::command], then add it here.',
    '    .invoke_handler(tauri::generate_handler![',
    '        files::list_folder,',
    '        sizes::measure_folder,',
    '        sizes::stop_measure',
    '    ]);',
].join("\n");

SAMPLES.invoke = [
    '// ui/backend.js',
    'Backend.listFolder = function (path, showHidden) {',
    '    if (!Backend.isInApp()) return Backend.listSampleFolder(path, showHidden);',
    '    return window.__TAURI__.core.invoke("list_folder", { path: path, showHidden: showHidden });',
    '};',
    '',
    '// ui/app.js',
    'Backend.listFolder(path, showHidden)',
    '    .then(function (folder) {',
    '        if (isLatest()) showFolder(folder);',
    '    })',
    '    .catch(function (error) {',
    '        if (isLatest()) showError(error);',
    '    });',
    '...',
    'const showError = function (error) {',
    '    Toast.error(String(error), { titleText: "The folder could not be opened" });',
    '};',
].join("\n");

// *** RUST SENDS EVENTS

SAMPLES.emit = [
    '// src-tauri/src/sizes.rs',
    '#[tauri::command]',
    'pub fn measure_folder(app: AppHandle, measure: State<Measure>, path: String, job: u32) {',
    '    let stop = Arc::new(AtomicBool::new(false));',
    '    ...',
    '    std::thread::spawn(move || run_job(&app, job, &PathBuf::from(path), &stop));',
    '}',
    '',
    'fn run_job(app: &AppHandle, job: u32, folder: &Path, stop: &AtomicBool) {',
    '    ...',
    '    let send_folder = |path: &Path, inside: &Total| {',
    '        let folder_size = FolderSize {',
    '            job,',
    '            path: path.display().to_string(),',
    '            files: inside.files,',
    '            bytes: inside.bytes,',
    '            skipped: inside.skipped,',
    '        };',
    '        let _ = app.emit("measure-folder", folder_size);',
    '    };',
    '    let result = measure_inside(folder, &mut total, stop, &mut report, send_folder);',
    '    ...',
    '}',
].join("\n");

SAMPLES.listen = [
    '// ui/sizes.js',
    '// The events of Rust: listened to once, when the page starts',
    'Sizes.listen = function () {',
    '    Backend.listen("measure-progress", Sizes.showProgress);',
    '    Backend.listen("measure-folder", Sizes.showFolderSize);',
    '    Backend.listen("measure-done", Sizes.showDone);',
    '};',
    '...',
    '// { job, path, files, bytes, skipped }: a folder inside is measured',
    'Sizes.showFolderSize = function (folderSize) {',
    '    if (folderSize.job != Sizes.job) return;',
    '    ...',
    '    setRowSize(path, Sizes.sizeOf(path));',
    '};',
    '',
    '// ui/backend.js',
    'Backend.listen = function (eventName, handler) {',
    '    ...',
    '    window.__TAURI__.event.listen(eventName, function (event) {',
    '        handler(event.payload);',
    '    });',
    '};',
].join("\n");

// *** PLUGINS: the folder dialog of the "Open..." button (tauri-plugin-dialog)

SAMPLES.pluginAdd = 'cargo tauri add dialog';

// The three places the command wrote (the captions are of this page: the lines are of the template)
SAMPLES.pluginWritten = [
    '# src-tauri/Cargo.toml',
    'tauri-plugin-dialog = "2"',
    '',
    '# src-tauri/src/main.rs',
    '.plugin(tauri_plugin_dialog::init())',
    '',
    '# src-tauri/capabilities/default.json',
    '"permissions": ["core:default", "dialog:default"]',
    '# then made narrower in the template: the page only opens folders',
    '"permissions": ["core:default", "dialog:allow-open"]',
].join("\n");

SAMPLES.pluginUse = [
    '// ui/backend.js',
    'Backend.chooseFolder = function (startPath) {',
    '    if (!Backend.isInApp()) return Promise.resolve(Backend.SAMPLE_CHOSEN_FOLDER);',
    '    return window.__TAURI__.dialog.open({ directory: true, defaultPath: startPath });',
    '};',
    '',
    '// ui/app.js',
    'SmartButton({ labelText: "Open...", iconFile: ICONS.open, onClick: chooseFolder });',
    '...',
    'const chooseFolder = function () {',
    '    const startPath = currentFolder ? currentFolder.path : "";',
    '    Backend.chooseFolder(startPath)',
    '        .then(function (path) {',
    '            // WHY: null is the answer of a dialog closed with Cancel',
    '            if (path) openFolder(path);',
    '        })',
    '        .catch(showError);',
    '};',
].join("\n");

// *** TESTS AND SECURITY

SAMPLES.checks = [
    '$ cd src-tauri',
    '$ cargo test',
    '...',
    '$ cargo run --features window-check',
    '...',
    'PASS the page runs in the app (window.__TAURI__)',
    'PASS the home folder is listed by Rust',
    'PASS the security policy is on (a text does not run as code)',
    '...',
    'PASS Hidden files: the hidden file is listed too',
    '...',
    'PASS a name with a tag in it does not become HTML (the table, the path, a toast)',
    'PASS Sizes: the events give the folder inside its size (3 bytes): 3',
    '...',
    'PASS the dialog plugin is in the page (window.__TAURI__.dialog.open)',
    'PASS Up opens the folder above',
    'PASS no error in the page',
    'WINDOW CHECK: ALL PASS',
].join("\n");

SAMPLES.security = [
    '// src-tauri/tauri.conf.json',
    '"security": {',
    '  "csp": "default-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'self\' data:; connect-src \'self\' ipc: http://ipc.localhost"',
    '}',
    '',
    '// src-tauri/capabilities/default.json',
    '"windows": ["main"],',
    '"permissions": ["core:default", "dialog:allow-open"]',
].join("\n");

// *** SHIP IT: the build of every system

SAMPLES.workflow = [
    '# .github/workflows/build.yml',
    'on:',
    '  push:',
    '    tags: ["v*"]',
    '  workflow_dispatch:',
    '...',
    'jobs:',
    '  build:',
    '    name: ${{ matrix.name }}',
    '    runs-on: ${{ matrix.os }}',
    '    ...',
    '    strategy:',
    '      fail-fast: false',
    '      matrix:',
    '        include:',
    '          - { name: macOS (Apple Silicon), os: macos-latest, target: aarch64-apple-darwin }',
    '          - { name: macOS (Intel), os: macos-latest, target: x86_64-apple-darwin }',
    '          ...',
    '          - { name: Linux, os: ubuntu-24.04, target: x86_64-unknown-linux-gnu }',
    '          - { name: Windows, os: windows-latest, target: x86_64-pc-windows-msvc }',
    '    steps:',
    '      - uses: actions/checkout@v7',
    '',
    '      - name: The tag is the version of Cargo.toml',
    '        ...',
    '      ...',
    '      - uses: tauri-apps/tauri-action@v1',
    '        ...',
    '        with:',
    '          ...',
    '          releaseDraft: true',
    '          ...',
    '          args: --target ${{ matrix.target }}',
    '          ...',
].join("\n");

SAMPLES.tag = [
    'git tag v0.1.0',
    'git push origin v0.1.0',
].join("\n");

// *** START

SAMPLES.create = 'npm create basicjs@latest my-app -- --template tauri';

SAMPLES.setup = [
    '# Rust (macOS, Linux; Windows: rustup-init.exe of rustup.rs)',
    "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh",
    '',
    '# the tools of the system (macOS; Windows, Linux: the README)',
    'xcode-select --install',
    '',
    '# the Tauri CLI (it compiles for some minutes)',
    'cargo install tauri-cli --version "^2" --locked',
].join("\n");

SAMPLES.dev = [
    'cd my-app',
    'cargo tauri dev',
].join("\n");

SAMPLES.build = 'cargo tauri build';

// *** WITH AN AI ASSISTANT: the parts of AGENTS.md (the text of each part is cut; WHY two spaces before a
//     comment: the file aligns them in a column that a phone wraps)

SAMPLES.agents = [
    '# Tauri Starter: rules for an AI assistant',
    '...',
    '## Where the truth is',
    '...',
    '## The files',
    '...',
    '## The three patterns',
    '...',
    '## The page (basic.js)',
    '...',
    '## Mistakes to avoid',
    '...',
    '9. Saying the app works without running the checks below.',
    '',
    '## Running and checking',
    '...',
    'cargo test  # the Rust tests and the project tests',
    'cargo run --features window-check  # the page in its real window: PASS / FAIL lines',
].join("\n");

// *** THE FILES OF THE TEMPLATE: [the line, what it is] (shown as a tree)
SAMPLES.tree = [
    ["my-app/", ""],
    ["├── ui/", "tree.ui"],
    ["│   ├── index.html", "tree.index"],
    ["│   ├── backend.js", "tree.backend"],
    ["│   ├── app.js", "tree.app"],
    ["│   ├── sizes.js", "tree.sizes"],
    ["│   ├── theme.js", "tree.theme"],
    ["│   ├── basic/", "tree.basic"],
    ["│   └── comp/", "tree.comp"],
    ["├── src-tauri/", "tree.srcTauri"],
    ["│   ├── Cargo.toml", "tree.cargo"],
    ["│   ├── tauri.conf.json", "tree.conf"],
    ["│   ├── capabilities/", "tree.capabilities"],
    ["│   ├── src/main.rs", "tree.main"],
    ["│   ├── src/files.rs", "tree.files"],
    ["│   ├── src/sizes.rs", "tree.sizesRs"],
    ["│   ├── src/theme.rs", "tree.themeRs"],
    ["│   ├── src/check.rs", "tree.check"],
    ["│   └── tests/project.rs", "tree.projectTests"],
    ["├── checks/window-check.js", "tree.windowCheck"],
    ["├── .github/workflows/", "tree.workflows"],
    ["│   ├── tests.yml", "tree.testsYml"],
    ["│   └── build.yml", "tree.buildYml"],
    ["├── handbook/", "tree.handbook"],
    ["├── README.md", "tree.readme"],
    ["├── AGENTS.md, CLAUDE.md", "tree.agents"],
    ["└── LICENSE, NOTICE", "tree.license"],
];
