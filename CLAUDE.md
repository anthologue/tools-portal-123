# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

Update this list as files are added.

- `CLAUDE.md`: this file, at the top level
- `index.html`: the homepage
- `css/style.css`: the visual design shared by every page, including both themes' colors
- `fonts/`: the Lexend font and its license
- `js/theme.js`: the light/dark theme switch, shared by every page
- `tools/robot-arm/`: the Robot Arm Reach tool (its page, styles and script)

### Version numbers

Pages load style and script files with a version number, such as `style.css?v=2`, so browsers don't keep using an old saved copy. Whenever a `.css` or `.js` file changes, raise the number on every link in every page. Use the same number everywhere, including on new pages.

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

### Visual design

"Robot kit": big shapes, rounded corners and bold headings in the Lexend font, with a yellow band at the top of every page and blue for links and buttons. Use the named colors in `css/style.css` instead of adding new ones.

### Phases

Finish one phase before starting the next, and ask before starting a new one.

**Phase 1: the portal and its first tool**
- [x] Portal: homepage, light/dark theme switch, and tool cards that open and close.
- [x] First tool: Robot Arm Reach.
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
