# Voyager website

Updated 28 November 2026. Live URL: `https://yogurtgen.github.io/voyager/`.

The WaterConsole page structure remains the foundation, with Voyager's own identity and product content. This follows the owner's clarification to adapt the theme and content rather than keep an exact clone. The earlier spacecraft hero and disc carousel remain removed.

## Source

- Repository: `https://github.com/YogurtGen/WaterConsole`
- Revision: `e54bfefdc8e16f2b2987f3a7b1941d2f77755968`
- Preview tabs, input handling, PC/phone composition and base layout derive from WaterConsole.
- The palette follows `src/renderer/voyager-theme.css`: `#05070D` space, `#10192A` panels, `#F4F7FF` text, `#A7B5D1` secondary text, `#72A7FF` signal blue, `#275FC9` actions and `#E8C77A` gold. Phone controls, Lab illustrations, borders and surfaces have been adapted too.
- Gold identifies the upgrade label; blue identifies actions and selection. The centered hero and screenshots remain the focal points. Text explains actual features rather than repeating WaterConsole's promotional copy.
- Content covers the 3D disc collection, game lobby media, per-game layouts, Controller Lab, source launcher and validated Codex/Claude Code workflow. The public package includes Controller Lab only; current release links go to Voyager.
- MIT and Inter notices are retained. `website/SOURCE.json` records upstream hashes and the adaptation, not a requirement that current files remain identical.

The Controller Studio screenshot is 1920 × 1080. WaterConsole's original `.studio-release > img` rule uses `width: 100%; height: auto`, so it preserves that ratio. The previous custom layout incorrectly left the HTML height fixed while scaling width; that layout is removed.

## Verification

`node scripts/check-website.mjs` checks brand tokens, key text contrast, Voyager-specific copy, asset/anchor references, both download/support groups, current package metadata and the natural image-ratio rule. `node scripts/build-website.mjs` creates the public artifact and checks versioned references. Application typecheck remains required; application source and library data are unchanged.

The copied page's layout and input interactions are retained where useful, with typography, palette, diagrams and content adapted to Voyager. Browser/deployment checks for this revision are recorded in the task result; native gameplay is outside website validation.

28 November checks: palette/content/asset checks, build and typecheck passed. Browser checks covered Collection/Pair phones/Lab tabs, keyboard Home, two/four-view selection, A/B, all eight FAQs, correct release/support destinations, and proportional Studio screenshots. At widths 360, 390, 768, 1024 and 1366 px there was no horizontal overflow. The 390 px hero download/support buttons measured 320 × 46 px. No browser console errors or warnings were recorded. Physical phone testing and native gameplay were not performed for this website update.

Design gate: PASS for Voyager-specific palette/content and retained attribution; PASS for the tested responsive layouts, image ratios, action destinations and preview interactions. The underlying WaterConsole structure is retained deliberately; current styling and copy are adaptations. No user counts, testimonials or performance claims were added.

Previous layout checks, retained as historical evidence rather than a claim of retesting this revision:

- Source identity, asset/anchor checks, build and application typecheck passed.
- Browser preview: Home/Pair phones/Controller Lab tabs, keyboard Home, two/four-view selection, A jump and B reset worked; no console errors or warnings were recorded.
- The Studio image loaded at 1920 × 1080 and rendered at 1160 × 653 px including its border, preserving its proportions.
- At viewport widths 360, 390, 768 and 1366 px there was no document overflow; the Studio image preserved its natural ratio at each width.
