# Changelog

All notable changes to IHERK Hell Factory are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-11-28

First stable release: a live isometric pixel-art office that mirrors the AI coding
agents running on your machine. It is a monitor, not a controller — it never starts or
prompts an agent, and it binds to `127.0.0.1` only.

### Added

#### Telemetry and agents

- Fail-silent shell hooks for **Claude Code**, **Gemini CLI**, **Antigravity** and
  **Codex**, posting to `POST /api/events`. The scripts run quietly and time out after
  one second when Hell Factory is not listening.
- **Hermes Agent** support through its outbound webhooks (`POST /api/events/hermes`),
  covering chats, bots, cron runs and every subagent.
- Hook installers that back up settings files before touching them:
  `install-hooks`, `install-codex-hooks`, `install-hermes-hooks`, `install-mcp`,
  each with `--dry-run`.
- Antigravity transcript watcher, switchable with `HELL_FACTORY_WATCH_AGY=0`.
- Teams per project folder: every folder you work in gets its own roster, name and
  colour; subagents join as temps.
- A five-state employee FSM — `assigning`, `working`, `teamwork`, `meeting`,
  `reporting`, `resting` — driven by prompts, tool calls, subagent spawns and idle
  time, with tool bubbles and glowing monitors.
- Seating that survives state updates: agents keep their own desk and doze at it.

#### Office world

- Unbounded campus layout with square clockwise bay expansion, a top-corner Boss
  Office, department lots and a subagent co-working hub.
- Architectural interiors: double-height walls, seamless corner junctions, two-tile
  doorways, glazed wall junctions and per-project room variants.
- Open-floor sandbox: resize the floor, paint tiles, draw custom zones, relocate pods
  and move the Boss corner.
- Zone-local furniture validation, a GBA-style layer and tile-permission system, and a
  unified depth sorter.
- Tabletop surface placement, elevation editing and 1:1 prop scale.
- Wall and divider mounting for 200 items — artwork, signs, shelves and electronics —
  with pointer-follow previews, a Move tool, multiple items per face, and attachments
  that travel with their divider and persist in exported layouts.
- Layout export and import, plus layout transfer between offices.

#### Rendering and client

- Canvas 2D isometric renderer with camera, A* pathfinding and client-side simulation.
- In-game Decorate Mode with furniture catalog, catalog thumbnails, seat assignment,
  and undo/redo.
- HUD, minimap, 90° view rotation, 1–4× zoom, and three themes (Office, Night, Day).
- Demo Mode: a scripted four-project day, from the toolbar or `npm run dev -- --demo`.

#### Assets

- 7,594 library items across 87 asset families, plus starter assets and expansion
  props, with footprints fitted to their voxels.
- Animated voxel characters and a Pixcel atlas bridge serving sprite atlases from
  [`iherk-pixcel`](https://github.com/pakornpong/iherk-pixcel), resolved relative to
  the repo or via `IHERK_PIXCEL_ROOT`.
- Pixel Salvaje office theme and AI Org department zones.

#### Server, CLI and security

- One process and one port for dev and production: HTTP, WebSocket (`/ws`) and the
  client bundle are all served from `127.0.0.1:7140`.
- Atomic office store persisting to `data/office-state.json`.
- `hell-factory` CLI: `start`, `demo`, `mcp`, `build-assets` and the hook installers.
- Environment overrides: `HELL_FACTORY_PORT`, `HELL_FACTORY_ROOT`,
  `IHERK_PIXCEL_ROOT`, `HELL_FACTORY_WATCH_AGY`, `HELL_FACTORY_URL`.
- Gemini-only Office Architect MCP server (`get_office_state`,
  `list_furniture_catalog`, `place_furniture`, `move_furniture`, `remove_furniture`,
  `craft_furniture_asset`, `manage_bay`, `set_tile_permission`, `expand_floor`).
- A strict Architect auth boundary: layout changes go through `/api/architect/*` and
  require the token in `data/architect.token` (`x-architect-token`) or a local UI
  session. Telemetry hooks can only post events, so a Claude or Codex session cannot
  move your furniture.

#### Docs

- README in English and Thai, screenshots, architecture notes, design specs and
  implementation plans, and launch films in both languages.

[1.0.0]: https://github.com/pakornpong/iherk-hell-factory/releases/tag/v1.0.0
