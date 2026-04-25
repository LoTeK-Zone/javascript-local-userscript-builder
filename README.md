# Local Userscript Builder

![Language](https://img.shields.io/badge/language-HTML%20%2F%20JavaScript-F7DF1E?style=flat-square&logo=javascript)
![Version](https://img.shields.io/badge/version-v0.1.2-blue?style=flat-square&logo=github)
![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)
![Type](https://img.shields.io/badge/type-offline--tool-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square&logo=open-source-initiative)
![Platform](https://img.shields.io/badge/platform-browser--local-blue?style=flat-square)

<p align="center">
  <a href="./assets/img/Screenshot-LoTeK-Local-Userscript-Builder.png">
    <img src="./assets/img/Screenshot-LoTeK-Local-Userscript-Builder.png"
         alt="LoTeK-Local-Userscript-Builder-Screenshot"
         width="960">
  </a>
</p>

A local browser tool for building one final userscript manager userscript file from many smaller source files.

## Overview

Local Userscript Builder helps split large userscript manager userscripts into manageable project files while still producing the single-file output that userscript manager requires.

It is useful when a userscript grows from a few hundred lines into several thousand lines and becomes difficult to edit directly inside the browser extension editor.

The tool runs locally in the browser. No server, Node.js, Python, build chain, package manager, or framework is required.

## Description

Local Userscript Builder loads a project folder, reads `project.toml`, collects source files from `src/`, combines them in the defined order, inserts readable include markers, and produces a final `.txt` userscript build.

The generated output can be copied directly from the editor area or downloaded as a text file for manual insertion into userscript manager.

## Features

- local browser-only build tool
- no installation required
- no framework dependency
- folder loading
- file loading
- drag-and-drop loading
- recursive folder reading
- `project.toml` manifest support
- manifest-based build order
- generated manifest helper
- output editor with copy button
- `.txt` download output
- include markers for every source file
- missing-file warnings
- unlisted-file visibility
- default exclusion of `dist/`, `distribution/`, `docs/`, `doc/`, `changelog/`, and documentation files
- per-file remove button

## Technical Notes

### Build Model

The final output is controlled by `project.toml`.

The builder does not guess the final source order for normal builds. Files are included in the order listed in:

```toml
[build]
files = [
   "00-userscript-header.txt",
   "01-wrapper-start.js",
   "10-constants.js",
   "99-wrapper-end.js"
]
```

### File Model

Recommended project structure:

```text
Project-Build/
   project.toml
   src/
      00-userscript-header.txt
      01-wrapper-start.js
      10-constants.js
      20-route-detection.js
      30-storage.js
      40-ui.js
      90-utils.js
      99-wrapper-end.js
   dist/
   docs/
   changelog/
```

Only files listed in `project.toml` are included in the generated userscript.

### Output Rules

The builder creates a text output file, usually:

```text
project-name-v0.1.0.txt
```

The `.txt` format is intentional. It is safer for downloading, archiving, reviewing, and manually copying into userscript manager.

### Include Markers

Every included source file is wrapped in build markers:

```javascript
// ============================================================================
// BUILD_INCLUDE_START: src/30-storage.js
// ============================================================================

// source code

// ============================================================================
// BUILD_INCLUDE_END: src/30-storage.js
// ============================================================================
```

This makes the final generated userscript easier to inspect and debug.

### Manifest Generation

If no `project.toml` exists yet, the tool can generate a starter manifest from the currently loaded source files.

The generated manifest is a helper, not a replacement for review. For reliable builds, `project.toml` should be checked and committed with the project.

## Installation

### Requirements

- modern desktop browser
- local file access through file picker or drag-and-drop
- JavaScript enabled
- userscript manager only needed for using the generated userscript, not for running the builder

## Usage

1. Prepare a project folder with `project.toml` and `src/`.
2. Open Local Userscript Builder.
3. Load the project folder.
4. Check the file list and log output.
5. Click `Build Script`.
6. Copy the generated userscript or download it as `.txt`.
7. Paste the final output into userscript manager.

### Ignored project files and folders
Default ignored project paths:
  - `dist/`
  - `distribution/`
  - `changelog/`
  - `changelogs/`
  - `docs/`
  - `doc/`
Default ignored project files:
  - `project.toml`
  - `README*.md`
  - `README*.txt`
  - `AGENT.md`
  - `AGENTS.md`
  - `PROJECT-MAP*.md`
  - `PROJECT-MAP*.txt`

## Key Files

- `Local-Userscript-Builder-v0.1.2.txt` - main local builder tool
- `project.toml` - build manifest for a userscript project
- `src/` - source files used for the final userscript build
- `dist/` - optional generated output folder
- `docs/` - optional documentation folder
- `changelog/` - optional changelog folder
- `AGENTS.md` - project rules for AI agents and coding assistants

## Repository Structure

<details>
<summary>Show repository structure</summary>

```text
javascript-local-userscript-builder/                           # Repository root.
├── assets/                                                    # Static repository assets.
│   └── img/                                                   # README and documentation images.
│       └── Screenshot-LoTeK-Local-Userscript-Builder.png      # Main README screenshot.
├── examples/                                                  # Example projects for testing and screenshots.
│   └── example-userscript-project/                            # Neutral demo userscript project.
│       ├── docs/                                              # Documentation for the example project.
│       │   └── README-AI.txt                                  # Short AI note for the demo project.
│       ├── src/                                               # Source files used by project.toml.
│       │   ├── 00-userscript-header.txt                       # Example userscript metadata header.
│       │   ├── 01-wrapper-start.js                            # IIFE wrapper start and strict mode.
│       │   ├── 10-script-info.js                              # Demo script metadata constant.
│       │   ├── 20-demo-banner.js                              # Small neutral demo feature.
│       │   ├── 90-utils.js                                    # Minimal helper functions.
│       │   └── 99-wrapper-end.js                              # Final boot call and wrapper close.
│       ├── PROJECT-MAP.md                                     # AI/human overview of demo file roles.
│       └── project.toml                                       # Build manifest for the example project.
├── AGENTS.md                                                  # AI and coding-agent rules.
├── CHANGELOG.md                                               # Version history in Keep a Changelog format.
├── LICENSE                                                    # MIT license.
├── Local-Userscript-Builder.html                              # Main local HTML builder tool.
└── README.md                                                  # Public GitHub documentation.
```

</details>

## Safety Notice

This tool does not modify userscript manager userscripts directly.

It only generates text output. You manually copy the final build into userscript manager or download it as a `.txt` file.

Always test generated builds in a separate userscript manager test script before replacing a working production script.

## Development Note

This project was developed with the assistance of AI tools for research, coding support, and documentation.

## License

MIT License.
