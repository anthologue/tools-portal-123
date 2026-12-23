# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

The repository is nearly empty for now. Update this list as files are added.

- `CLAUDE.md`: this file, at the top level

## Key Requirements

1. Every page must be responsive and work on desktop, tablet and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.
3. Text must stay easy to read, with good contrast, in both the light and the dark theme.

## Feature Plan

A web portal where high school students try out small robotics tools.

### Portal structure

- **Homepage** (`index.html`): a short introduction and one card per tool.
- **Opening a tool:** clicking a card opens that tool's own page.
- **Getting back:** every tool page has a "Back to all tools" link at the top.
- **Adding a tool later:** create a folder for it under `tools/` (for example `tools/robot-arm/`), then add its card to the homepage.

### Phases

Finish one phase before starting the next, and ask before starting a new one.

**Phase 1: the portal and its first tool**
- Homepage, light/dark theme switch, and one tool: Robot Arm Reach.
- In: two arm lengths and two joint angles.
- Out: a live drawing of the arm, the position of its tip, and the math steps in plain language.

**Phase 2: a second tool** (not decided yet)
- Add one more robotics tool, following the same structure.

**Phase 3: grow the portal** (not decided yet)
- Add more tools, and group or search them once the homepage gets crowded.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- If something is unclear, ask rather than guess.
