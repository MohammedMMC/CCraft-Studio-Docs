---
sidebar_position: 2
---

# Using CCraft Studio

This guide walks through the CCraft Studio app: building a UI, programming with blocks,
adding mod plugins, testing on different screen sizes, running your project live in
CraftOS‑PC, and sharing it through the cloud.

## Creating a project

From the welcome screen, choose **New Project**, give it a name, an optional author and
description, and create it. You can change these later in **Settings → Project
Settings**.

![Screenshot: the New Project window](/img/usage/new-project.png)

The editor opens with two modes you switch between in the toolbar:

- **UI Editor** — design what's on screen.
- **Blocks** — program how it behaves.

![Screenshot: the editor with the UI / Blocks toggle](/img/usage/editor-modes.png)

## Designing the UI

In **UI Editor** mode, drag [components](../reference/ui-components.md) from the
elements panel onto the canvas. The available components are:

| Component                                                    | Use it for                           |
| ------------------------------------------------------------ | ------------------------------------ |
| [**Label**](../reference/ui-components.md#label)             | Display static text                  |
| [**Button**](../reference/ui-components.md#button)           | Clickable button                     |
| [**Container**](../reference/ui-components.md#container)     | Group elements with flex/grid layout |
| [**Panel**](../reference/ui-components.md#panel)             | A titled Container with border       |
| [**ProgressBar**](../reference/ui-components.md#progressbar) | Show progress                        |
| [**Slider**](../reference/ui-components.md#slider)           | Controll value                       |
| [**CheckBox**](../reference/ui-components.md#checkbox)       | Toggle option                        |
| [**Input**](../reference/ui-components.md#input)             | Text field                           |

### Editing properties

Select an element to show its **Properties** panel. From there you set its text,
colors, size, alignment, layout, and more. Sizes can be fixed (`px`), a percentage
(`%`) of the parent, or `fill` to take the remaining space, and Containers/Panels
arrange their children automatically with flex or grid rules.

See [UI Components](../reference/ui-components.md) for every property each element
supports.

![Screenshot: the Properties panel](/img/usage/properties-panel.png)

### Screen sizes for testing and responsive design

A CC: Tweaked program looks different on a pocket computer than on a 5×4 wall of
monitors. Use the **screen‑size selector** in the toolbar to preview your
layout at different display dimensions:

- **Devices** — Advanced Computer (51×19), Advanced Pocket Computer (26×20), Advanced
  Turtle (39×13).
- **Monitors** — every monitor block size, with its real character
  dimensions.
- **Custom Monitors** — choose **Create Monitor** to define your own block size; it's
  saved with the project.

Because layouts can use `%`/`fill` units, switching sizes shows how your responsive
design adapts.

![Screenshot: the screen-size selector](/img/usage/screen-sizes.png)

## Programming with blocks

Switch to **Blocks** mode to add behavior — no Lua required. Each screen has its own
block workspace. Drag blocks from the categories on the left and snap them together.

![Screenshot: the blocks workspace](/img/usage/blocks-editor.png)

Most logic starts with an **Event** block with your actions nested inside.
Interface blocks let you read and change element properties and move between screens.

See [Blocks](../reference/blocks.md) for all the block categories.

## Plugins (mod support)

If your world uses mods, enable their blocks in **Settings → Project Settings →
Plugins**. Supported plugins:

- **Create Mod**
- **Mekanism**
- **Advanced Peripherals**

Each enabled plugin adds a category of blocks for that mod's peripherals (reactors,
motors, detectors, and so on), which export just like any other block.

![Screenshot: selecting plugins in project settings](/img/usage/plugins.png)

## Testing in CraftOS‑PC

CCraft Studio can run your project live in a built‑in
[CraftOS‑PC](https://www.craftos-pc.cc/) preview so you can click and type against the
real runtime without leaving the app.

### Activate it

1. Open **Settings → Application Settings**.
2. Enable **Use CraftOS‑PC app** option.
   > **Note:** The CraftOS-PC application must be installed on your system
   > with `Console Option` enabled when installing!
3. Save. A **CraftOS‑PC** toggle now appears in the toolbar that opens the
   live preview panel.

![Screenshot: enabling CraftOS-PC in settings](/img/usage/settings-craftospc.png)

### Use it

In the preview panel you have options that can:

- **Reload** — export the current project and run it in the session.
- **Open folder** — open the session's project folder on disk.
- **Remote** — switch to a remote session and get a `wget run …` command you can run on
  a real in‑game computer.

If you see **“CraftOS‑PC not detected,”** CCraft Studio couldn't find a CraftOS‑PC
installation to launch.

![Screenshot: the CraftOS-PC preview panel](/img/usage/craftospc-panel.png)

## Cloud upload

Cloud features let you upload a temporary build of your project and get a one‑line
command to run it in‑game.

### Activate it

1. Open **Settings → Application Settings**.
2. Enable **Cloud Features** option.
3. Paste your **token** into the field.
   > Get your token by logging into [ccraft.studio](https://ccraft.studio) and copying it from your **dashboard**.
4. Save.

### Upload a project

With cloud enabled, an **Upload Temp** button appears in the toolbar. Click it to
package your project and upload it. When it finishes you get a command like:

```text
wget run https://…
```

Run that command on a computer in CC: Tweaked to download and launch your program — handy for
quickly testing a build in your actual world or sharing it with friends.

## Exporting

When you're happy with the project, use **Export** button from the toolbar to write the Lua files to a folder.

> This is covered in [Exported Project Templates](../project-templates/overview.md).
