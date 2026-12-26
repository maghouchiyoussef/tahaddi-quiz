# YouTube channel brief: Islamic stories (English + Arabic)

Owner: Youssef (devfoxmy), Tangier. Public contact: devfoxmy@gmail.com.
Goal: an English YouTube channel (and the existing Arabic one) about the stories of the prophets, the Quran and the authentic Sunnah, that also sends viewers to the free app "Prophet Stories".

App on Google Play: https://play.google.com/store/apps/details?id=com.devfoxmy.prophetstories
App source: this repo, folder `prophet-stories/` (content in `www/js/content1-3.js`, format `CH.push({id, icon, name:[en,ar], story:[[en,ar]...], qs:[{q:[en,ar],o:[[en,ar]x4],c:0}]})`).

## How to talk to the owner
- Always answer in simple Moroccan Darija written in Arabic script. He writes Darija (Latin letters) or French.
- Work step by step and stop for him to test. Give short tables, direct links and ready-to-paste text.
- For Play Console, AdMob, YouTube Studio and GitHub web tasks, give him a ready Arabic prompt for his "Claude in Chrome" extension.

## Rules (from the owner, always in force)
1. No copied names, logos, characters, voices, music or interfaces from any existing game, channel or brand. All assets are original, and their source is written down.
2. Before any step that costs money or credits (ElevenLabs, subscriptions, payments) or publishes anything: ask him first and give the price. Use `estimate_only` first.
3. Real AdMob IDs are never written in chat.
4. Never press "Send for review", "Publish", "Start rollout" or YouTube "Publish". He does it himself.
5. No signing keys or passwords in repos.
6. No force-push and no git history rewrites without his permission. Push to `main` only with his permission.
7. He never clicks his own ads.
8. No fact without a source. Every story line shows its Quran reference (surah name + number:verse). Hadith only from Sahih al-Bukhari or Sahih Muslim, with the hadith number.
9. Darija and Arabic content must be reviewed by him. He must listen to every Quran verse or dua read by the voice before publishing.
10. His personal email must never appear anywhere public. Use devfoxmy@gmail.com.

## Religious content rules
- Stick to the Quran and authentic hadith. No fatwas, no sectarian or fiqh disputes.
- Never draw or show the faces of prophets or companions. Use emoji, objects, landscapes and text.
- Use ﷺ only for Prophet Muhammad. For other prophets write "peace be upon him" / عليه السلام.
- In English say "a huge fish" for al-hut (as the app and the first short do). Show the Arabic verse with full tashkeel and the English meaning under it.

## YouTube policy points (checked Dec 2026)
- YouTube's "inauthentic content" policy can remove channels that post mass-produced, template-based content from monetization (YPP). Vary formats, write real scripts with sources, and add the owner's own value. Sources: https://support.google.com/youtube/answer/1311392 , https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/
- vidIQ estimates the religion niche at about 2 to 5 USD RPM for US long-form views (a model estimate). Source: https://vidiq.com/youtube-niches/bible-study/
- Shorts links are not clickable. Use "Related video" on each Short to point to a long video whose description has the Play link.
- Set "Video language" correctly (English or Arabic) and "Not made for kids".
- Bigger English channels in the niche: MercifulServant, Islam Studio, Adam – Islamic Animation, Omar & Hana. Do not copy them.

## Content plan (proposed, waiting for his choices)
| Series | Content | Rhythm |
|---|---|---|
| Prophet stories | 25 prophets named in the Quran, one long video each (story + 3 quiz questions + app end card) | 1 long video per week |
| Quiz Shorts | 5 questions with timer, reveal and source | 3 Shorts per week |
| Verse + meaning | one short verse, its meaning, surah and number | Short |
| Authentic hadith | one short hadith with Bukhari/Muslim number | Short |

Channel name (chosen by the owner, Dec 2026): **Quran Tales & Quiz**. Web search found no channel, app or product with this exact name (closest: "Stories from the Quran", "Stories of the Qur'an" series, a quiz book). Handle: **@QuranTalesQuiz** (accepted in YouTube Studio). Arabic name (added language): قصص القرآن واختبار. Logo, banner and descriptions: `branding/`. Basic info filled by the owner's Chrome extension; owner presses Publier himself.

Open questions for the owner: voice (Ashraf or his own voice), next prophet (Nuh or Yusuf proposed).

## Voice (ElevenLabs MCP)
- Chosen voice: "Ashraf – Calm Documentary Narrator", voice_id `t8atLZaWuCcW6gENDwwa`, model `eleven_v4`, `generations_count: 1`. Speaks Modern Standard Arabic and English.
- Older voice (Darija app audio): Jawad `PmGnwGtnBs40iau7JfoF`.
- Cost is about 1 credit per character. Yunus Arabic (1,312 chars with tashkeel) = 723 credits. Yunus English (1,120 chars) = 1,119 credits. Always run `estimate_only` first and ask him.
- Never repeat a generation call to retry: it charges again.
- Audio chain (ffmpeg): `highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,loudnorm=I=-15:TP=-1.0:LRA=7,volume=1.6dB,alimiter=limit=0.89:level=false` then mono 44.1 kHz wav.
- Line start times: use the `words` timings from `creative_get_flow_run_status` when given; otherwise `ffmpeg -af silencedetect=noise=-38dB:d=0.25`, and line breaks match pauses of 0.5 s or more.

## Video pipeline (all original, no stock or copyrighted media)
- Frames: Playwright (Chromium is pre-installed) renders HTML/CSS frames; fonts IBM Plex Sans Arabic (OFL) from `prophet-stories/www/fonts/`, emoji from Noto Color Emoji, icon from the app. Colors: gold `#f6c453`, ink `#0b1e3a`.
- Audio: `tools/mix.py cues.json voice.wav out.wav` makes an original numpy pad plus tick, ding, whoosh and win sounds, and mixes the voice at `V0`.
- Encode: `ffmpeg -framerate 30 -i f/%05d.jpg -i mix.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`
- Long video: 1920x1080, story segments (emoji + text + source pill + progress bar), "Test yourself" card, 3 questions (timer 0.8–4.4 s, reveal at 4.6 s), end card with the app.
- Short: 1080x1920, hook 2.2 s, 5 questions of 6.2 s (reveal at 3.8 s), end card 4.5 s.
- Thumbnails: 1280x720 for long videos, 1080x1920 for Shorts.

## Image and video tools (owner has them, Dec 2026)
- Higgsfield (Pro plan, about 620 credits on 2026-12-06): AI images and short clips for story scenes. Only landscapes, objects, animals, sea, sky, the ark, ruins. Never prophets, companions or angels, and no human faces. Always `estimate_image_cost` / `estimate_video_cost` first and ask the owner.
- Canva (one brand kit exists, id `kAHDxeUCiTE`): thumbnails, banners, community posts. Ask before using paid elements.
- Pixabay (owner downloads clips himself): free under the Pixabay Content License, no credit required, but write the clip URL in the episode's `sources.txt`. No Pixabay music (Content ID claims). No clips with people's faces. Search words given to him in English.
- The Playwright pipeline stays the base (free) for text, quiz cards, sources and timers. AI clips are B-roll on top of it.

## Long-video pipeline v2 (Nuh)
- `episodes/02-nuh/`: `voice-en-ar*.txt` (voice text, under 5,000 chars per part) → ElevenLabs → `creative_transcribe_audio` on the generation node (0 credits) gives exact word timings → `audio/lines*.json` → `node render-en.js` (cards + quiz frames) → `python3 build.py` (clips + cards + audio) → `out/nuh-en.mp4`.
- Quran text uses Amiri Quran (apt `fonts-hosny-amiri`). Each chapter must last 10 s or more for YouTube chapters.

## Files here
- `episodes/01-yunus/`: `script-ar.txt`, `script-en.txt`, `render-ar.js`, `render-en.js` (timings inside), `thumb-ar.js`, `thumb-en.js`. Run from that folder: `node render-en.js` (or `node render-en.js 8,42` for preview stills).
- `shorts/quiz-1/`: the first quiz Short (Yunus, Nuh, hoopoe, Yusuf, Ayyub) in Arabic and English, with thumbnail scripts.
- `tools/mix.py`: audio mixer.
- `thumbnails/`: finished thumbnails.
- Finished MP4 and MP3 files are not in git (too large). They were sent to the owner in chat.

## Done so far
| Item | Status |
|---|---|
| Quiz Short 1, Arabic + English, with thumbnails | done; English Short PUBLISHED 2026-12-06 |
| Yunus long video, Arabic (Ashraf voice), 1:51 + thumbnail | done, sent, owner liked it |
| Yunus long video, English (Ashraf voice), 1:53 + thumbnail | PUBLISHED 2026-12-06 |
| Channel name, handle @QuranTalesQuiz, logo, banner, descriptions | done |
| Nuh long video, English + Arabic verses (Ashraf), 8:30, 16 chapters, 5-question quiz + thumbnail | PUBLISHED by the owner 2026-12-06 |
| Quiz Short 2 (Nuh), English, voiced by Ashraf, 57 s, clips background (`shorts/quiz-2-nuh/`) | done, sent (424 credits) |
| Yusuf long video EN + Arabic verses: voice done (6,562 credits), cards + quiz rendered, 8:16 | done (8:16), sent; 12:4 re-voiced ("ya abati", +201 credits); owner to add Pexels URLs in sources.txt |
| Yusuf Shorts: hope (31 s) + forgive (32 s), voice reused from the long video (0 credits, `shorts/story-short.js`); quiz 3 Yusuf (60 s, 457 credits) | done, sent |

Titles, descriptions and chapters for both Yunus videos were given to him in chat. English title: "Prophet Yunus (Jonah) and the Huge Fish 🐋 | Quran Story + Quiz".

## Next
- Musa (Moses) long video built 2026-12-12: episodes/04-musa/out/musa-en.mp4 (14:28), 3 voice parts (ElevenLabs flow k8YnpJGdRu59MC4wN6Xc), 19 Pexels clips from owner; M03 = M01 flipped, M15 = M05 flipped (owner said no to Higgsfield); M22 cut to 9 s (plane trail). Owner publishes. Pexels URLs still to add to sources.txt. 
- Musa Shorts done 2026-12-12: story Shorts musa-river, musa-sea, musa-dua (reused voice, 0 credits); quiz Shorts quiz-4-musa (61 s) and quiz-5-musa (59 s), voice 450 credits (owner approved). Thumbnail v2 for the long video: Higgsfield image (2 credits). M03/M15 clips from owner (Canva). Owner publishes all.
- "يَا أَبَتِ" rule (owner, 2026-12-22): the voice reads it wrong. NEVER use the generated one. ALWAYS replace it with the approved clip assets/voice/ya-abati-ashraf.wav (from Yusuf 12:4 take A, owner approved) using tools/splice_ya_abati.py (0 credits), BEFORE sending the voice to the owner. Used in Ibrahim 19:42 and 37:102.
- Titles rule (owner, 2026-12-15): in EVERY YouTube title AND description, write "peace be upon him" in English right after each prophet's name ("peace be upon her" for Maryam, "peace be upon them" for two). Keep titles under 100 characters. ﷺ only for Prophet Muhammad.
- Clips rule (owner, 2026-12-14): FIRST reuse the clips we already have (episodes/02-nuh, 03-yusuf, 04-musa clips/n) for every new episode, and ask the owner only for the clips that are really missing (short list + search words). Pexels API keys are paused. Pixabay API works (owner gives the key in chat when needed; never save it in a file; the CDN rate-limits, so download slowly).
- Isa and Maryam long video (episodes/05-isa, 10:43): voice 3 parts approved (4169 credits), cards + quiz rendered; clips: 6 from Pixabay API + 10 reused from Nuh/Yusuf/Musa. Built out/isa-en.mp4 (10:43), sent. Thumbnail: fully in Canva (editable design DAHds--fgg8, thumbnails/thumb-isa-EN-canva-1280x720.jpg); older version with our text: thumb-isa-EN-1280x720.jpg, thumbnails/thumb-isa-EN-1280x720.jpg. Owner publishes.
- Isa Shorts done 2026-12-15: story Shorts isa-palm, isa-cradle, isa-zakariya (reused voice, 0 credits); quiz Shorts quiz-6-isa (Maryam, 62 s) and quiz-7-isa (Isa, 61 s), voice 473 credits (owner approved). All with thumbnails, titles, descriptions, tags, hashtags. Owner publishes.
- Ibrahim long video built 2026-12-22: episodes/06-ibrahim/out/ibrahim-en.mp4 (9:27, over 8 min for mid-roll ads), voice 3634 credits, all clips reused (0 new), "ya abati" spliced from the approved clip. Thumbnail fully in Canva (design DAHefVcXY7g, thumbnails/thumb-ibrahim-EN-canva-1280x720.jpg). Owner publishes. Next: channel analysis (owner runs the Chrome-extension prompt) before new Shorts.
- Channel analysis 2026-12-22 (owner's extension report): 79% swipe away on Shorts, long videos get almost no impressions, quizzes hold best (63% viewed), duas bring subscribers. Shorts template v2 since then: big gold question visible from frame 0, brighter less blurred background, hook 2.5 s. Titles: hook/challenge first, then "<Prophet>, peace be upon him".
- Ibrahim Shorts done 2026-12-26 (template v2): ibrahim-fire, ibrahim-heart, ibrahim-hajar (0 credits); quiz-8-ibrahim (60 s) and quiz-9-ibrahim (59 s), voice 454 credits (owner approved).
