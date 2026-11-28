# Development roadmap

| Increment | Scope | Status |
|---|---|---|
| L1 | Reproduce upstream build; read-only CI; checkpoint | Merged; Verify #1 passed |
| L2 | Optional image fit-to-frame at initial render | Merged; Verify #3 and #4 passed; runtime pending |
| L3 | Reset, resize and fullscreen; preserve deliberate zoom/pan | Merged; Verify #5 passed |
| L4 | Regression tests and verification | Merged; Verify #7 passed; 14 mocked-boundary tests |
| L5a | Local build and installation procedure | Merged; Windows build passed |
| L5b.1 | XML parser and compatible security updates | Merged; Verify #11 passed; 5 audit findings remain |
| L5b.2 | Remaining build-tool vulnerabilities | Merged; Verify #13 passed; local audit zero |
| L5c | Obsidian runtime acceptance | Metraith 12/12 passed; broader compatibility pending |
| L6 | Consumer-vault marker integration (separate private project) | Planned |
| L7 | Evaluate upstream contribution and licensing | Planned |

## Design contract
Proposed parameters autoFit (default false), fitPadding, fitOnResize. Names and defaults subject to implementation review. Use Leaflet fitBounds on actual active image bounds after a nonzero viewport exists, account for min/max zoom and zoom snapping. Preserve coordinate system and marker positions; never infer distance scale. Real-world maps and maps without opt-in unchanged. Define precedence with explicit zoom/feature/marker settings and layer switches. Reset returns to current fitted overview, not a guessed fixed zoom. Resize/fullscreen refit overview only, preserve intentional detail view. Avoid observer loops and dispose listeners.

## Acceptance
Landscape and portrait synthetic images, narrow and wide panes, initially hidden panes, reset after user pan/zoom, fullscreen enter/exit, image layer switches, marker anchoring and link navigation, opt-out compatibility, real-world maps unchanged. Build verification is not runtime verification. No private assets in this public repository. No automatic public release until license and distribution requirements reviewed.

## Workflow
Branch from current main, preserve upstream attribution and minimize diffs. Update DEVELOPMENT-STATUS.md with verified baseline, exact source scope, blockers and next action. PR review, exact-head Verify, merge only after approval. Build artifacts retained locally or explicitly requested for testing, no routine CI artifact upload. Use original plugin ID only in a controlled backed-up installation; avoid installing both variants simultaneously.

## L6a runtime acceptance
PR #9 merged at ab3f623e8a5a401495d17753531667109b191e4d; Verify #17 passed (46100880932). Initial local test used outdated build; corrected by updating main, rebuilding and reinstalling. GM subsequently reported 12/12 passed: native landscape proportions, width breakout, unchanged text width, undistorted fit, Reading View, Live Preview, pane resizing, detail preservation, reset, fullscreen, existing portrait map and all markers unchanged, no unexpected Leaflet console errors. Scope is tested local installation and theme, not all Obsidian layouts. Hidden panes, layer switches, geographic and nested layout compatibility still outstanding; licensing review remains open. No private assets or binaries.

## L6b — Atlas viewport layout acceptance (2026-11-28)
PR #12 merged at 37e2e034f4f9435c6258ccd9d3e8b754efad2b05; Verify #22 passed (46153067756). Consumer MERP atlas CSS and configuration PR #37 merged at fe95cd6dfa2d4b6b38d0c3bbce87f81a73c60fe4; Verify #89 passed. GM installed local build and confirmed autoHeight true, then reported 14/14 runtime checks passed: full width in Reading View and Live Preview, controls, horizontal and vertical resize, sidebar, ordinary notes retain readable line length, overview refit, deliberate detail preserved, reset/fullscreen, five regional pins, Metraith and all 43 pins unchanged, no unexpected console errors. Root cause of previous clipping was readable line length plus Live Preview paint containment; scoped consumer CSS accepted with global readable line length enabled. Automatic height is opt-in, 76px pane allowance, 120px minimum and 500px fallback. Native aspect layout retained. Existing open PR #11 is an earlier clipping candidate, not the accepted solution; disposition pending review. Broader layer-switch, hidden/nested pane, geographic map, theme and licensing compatibility remain open; no public distribution authorized. Next consumer work WA3.

## Marker icon resilience — MERP WA5a.2a
MERP PR #44 accepted seven regional pins, 32px scoped CSS halo, shadow and interactive filter legend (9/9 visual checks, Verify #106/#107). Invalid Font Awesome 5 icon `signpost` had prevented plugin startup; consumer fixed to `map-signs`. Add resolver fallback to bundled map-marker for unknown/missing glyphs, preserve saved icon names and valid glyphs, warn once per type/name per load; invalid default mask also falls back. Tests use installed Font Awesome package. Runtime fault-injection acceptance pending; does not address malformed whole configuration or broken image URLs.
