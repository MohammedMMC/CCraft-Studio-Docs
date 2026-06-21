---
sidebar_position: 1
---

# Getting Started

Welcome to the **CCraft Studio** documentation. CCraft Studio is a desktop studio app
for the [CC: Tweaked](https://tweaked.cc/) Minecraft mod that lets you build programs
**without writing Lua** — design GUIs by drag‑and‑drop, program behavior with visual
blocks, test in a built‑in emulator, and export straight into the game.

## Install & run

Download the latest build from the
[Releases page](https://github.com/MohammedMMC/CCraft-Studio/releases), or run it from
source:

```bash
npm install .
npm run dev
```

## The workflow

1. **Design** your interface on the canvas using [UI components](./reference/ui-components.md)
   (buttons, labels, panels, inputs, sliders, and more).
2. **Program** behavior with [visual blocks](./reference/blocks.md) — events, logic, and
   the full CC: Tweaked API — no Lua required.
3. **Test** instantly in the built‑in CraftOS‑PC preview.
4. **Export** to Lua files and drop them into a computer in‑game.

## What this documentation covers

This site focuses on the **files CCraft Studio generates** when you export a project,
and the runtime that powers them:

- **[Exported Project Templates](./project-templates/overview.md)** — the three export
  modes ([Full](./project-templates/full-export.md),
  [UI Only](./project-templates/ui-only-export.md), and
  [Logic Only](./project-templates/logic-only-export.md)), the export options, and a
  [reference for every generated file](./project-templates/file-reference.md).
- **[Reference](./reference/ui-components.md)** — the
  [UI components](./reference/ui-components.md), the
  [block language](./reference/blocks.md), and the
  [Lua runtime API](./reference/runtime-api.md) you can call from your own code.

New here? Start with the [Exported Project Templates overview](./project-templates/overview.md).
