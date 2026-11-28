# Voyager website

Voyager's public website uses the WaterConsole page structure as a foundation, adapted to Voyager's black/navy/blue theme, gold accents, actual product screenshots and game/controller workflow. See [SOURCE.json](SOURCE.json) and [CREDITS.md](CREDITS.md) for attribution.

```sh
node scripts/serve-website.mjs
node scripts/check-website.mjs
node scripts/build-website.mjs
npm run typecheck
```

The preview serves `http://127.0.0.1:4173/voyager/`. The checker verifies Voyager's palette and key text contrast, assets and anchors, product copy, release metadata, Support us beside both download actions and the screenshot aspect-ratio rule. Preserve upstream notices; the recorded hashes describe the original source, not an exact-copy requirement.

GitHub Actions builds only this public directory into a content-versioned `.local/website-<hash>` artifact, then deploys it to `https://yogurtgen.github.io/voyager/`. None of the app's library or session data is uploaded. Updating HTML/CSS/JS/assets automatically changes their URL version, preventing stale cached styles.

Only Controller Lab is bundled in Voyager. The website's interactive phone/lab is an illustration, not a live PC connection. The screenshot pairing session is expired; visitors pair phones through their own Windows app.
