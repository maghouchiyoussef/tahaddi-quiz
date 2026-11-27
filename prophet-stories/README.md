# Prophet Stories Quiz (`com.devfoxmy.prophetstories`)

Offline quiz app: 19 prophet stories, 95 questions, 5 languages (en, ar, fr, id, tr).

## Build
GitHub Actions (`.github/workflows/prophet-stories.yml`) builds on every push to this branch that touches `prophet-stories/`.
Outputs go to the `prophet-builds` branch:
- `prophet-debug.apk`: for testing on a phone
- `prophet-unsigned.aab`
- `prophet-release-signed.aab`: for Google Play (signed only when the secrets below exist)

versionCode = 100 + build number, versionName = 1.1.<build number>.

## Signing secrets (repository secrets, never in the repo)
`PS_KEYSTORE_BASE64`, `PS_KEYSTORE_PASSWORD`, `PS_KEY_ALIAS`

## Content
- `www/js/content1-3.js`: stories and questions in English + Arabic
- `www/js/lang-fr.js`, `lang-id.js`, `lang-tr.js`: translations (same order)
- `www/js/game.js`: game logic, daily challenge, streak, Ramadan bonus, share
