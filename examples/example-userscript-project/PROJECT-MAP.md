# Project Map - Example Userscript Project

## Purpose

Small neutral demo project for Local Userscript Builder screenshots and testing.

## Build Order

1. `00-userscript-header.txt`
2. `01-wrapper-start.js`
3. `10-script-info.js`
4. `20-demo-banner.js`
5. `90-utils.js`
6. `99-wrapper-end.js`

## File Roles

### `00-userscript-header.txt`

Tampermonkey metadata header.

### `01-wrapper-start.js`

IIFE wrapper start and strict mode.

### `10-script-info.js`

Project metadata constant.

### `20-demo-banner.js`

Creates a small fixed demo banner on any page.

### `90-utils.js`

Small helper functions.

### `99-wrapper-end.js`

Final `boot();` call and wrapper end.
