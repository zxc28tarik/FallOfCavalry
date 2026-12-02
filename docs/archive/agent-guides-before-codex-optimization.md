# Historical agent guides — before Codex optimization

Original root instructions at 4015d2dcf308e2d91e83b1ec533c53d092fed3df. Preserved for decision history, not automatically loaded instructions. Current user instructions and root AGENTS.md take precedence; dated CI, validation and roadmap statements below are historical.

## Original AGENTS.md

# FallOfCavalry Web — Agent Working Rules

This file applies to the **web game repository** `zxc28tarik/FallOfCavalry` only. The Unity desktop game is a separate repository and MUST NOT be edited or treated as the same project without explicit user authorization.

## Mandatory GitHub persistence for planning
- The user requires **every new or revised project plan, roadmap, progress tree, Markdown decision record, technical audit, QA checklist, work-order, and comparable planning artifact to be saved to this GitHub repository** during the same task as its creation.
- Use `docs/plans/` for versioned plans and update `docs/plans/README.md` when a plan is added or superseded. Use the relevant existing domain directory for active long-lived development logs.
- Commit source files (`.md`, `.csv`, `.json`, relevant scripts) rather than keeping the only copy in a chat, ZIP, or sandbox link. If an editable binary companion cannot be uploaded, commit its structured source and disclose the exception.
- A file is NOT considered GitHub-saved until a real commit is reachable from the repository, preferably the default branch after any PR merge. Always verify the result and provide a commit or PR URL.
- Do not say “saved to GitHub” if the document exists only locally, in a tool workspace, or on an unmerged branch. If GitHub is unavailable, say so explicitly and keep the local files for recovery.
- Keep an audit trail: source date, scope, status, decisions vs proposals, dependencies, acceptance criteria, and evidence. Do not silently overwrite an approved user decision. Review user-facing architecture decisions with the user before marking them approved.

## Visual work decisions
- Visual rebuild is **new 2D artwork from scratch** for terrain, environment, map objects, villages, cities, castles, battle backgrounds, UI and effects; no 3D workflow.
- **Soldier visuals are the final visual phase** and must not be started before the prerequisite visual gates and user approval.
- Existing gameplay data and saves should be preserved; old artwork may remain as temporary placeholders.
- User delivers/approves 2D art. Agents provide technical integration and QA in the web repository.
- Do not start bulk artwork generation or alter game architecture merely because a plan mentions it.

## Development discipline
- Check actual current `main` HEAD before changes. Use small focused branches/PRs when appropriate; do not touch Unity or unrelated repositories.
- Mark a task DONE only with reproducible code, test/evidence and recorded commit; otherwise distinguish PLANNED, IN PROGRESS and BLOCKED.
- Update the relevant plan/task table and commit that update with the implementation; keep documentation and implementation synchronized.

## Repository hygiene
- Never commit scratch artifacts under `output/`, `tmp/`, `screenshots/`, `.vite/`, Python caches or devserver logs.
- Keep executable validation scripts in `tools/` or `scripts/` rather than ignored scratch folders.
- When cleaning, classify each candidate by usage and source provenance, preserve unique user-provided material, and document exact removal/restore steps under `docs/plans/`.
- Do not delete shared/duplicate Git refs without exact SHA matching, PR/dependency checks, and clear authorization. Unity's canonical repository must remain untouched.

## Retired legacy renderer and external asset handling
- The retired `CanvasRenderer`/old `MapRenderer`/old `SpriteGenerator` lineage and vendor-derived `assets/settlements`, `assets/stronghold` and `homm3-map-art.json` must not be silently reintroduced.
- The browser game's current authoritative rendering entrypoint is `js/managers/RenderManager.js` (legacy-world fallback modules remain active). New 2D art should be original and integrated according to `docs/plans/2d-visual-rebuild-v1/`.
- When removing more modules/assets, first verify active runtime imports, test references, runtime string paths, source provenance and rollbacks; retain historical planning documents.

## Web CI test discipline
- On every new web PR and on main, verify the `Web validation` workflow. The workflow runs locked npm dependencies, source hygiene, lint, unit tests, full Vitest suite, and Vite production build.
- Do not claim PASS unless a successful workflow run for the exact SHA was inspected. Browser/Playwright smoke requires a separate explicit check.

## Lint warning gate
- `npm run lint` now treats any warning as a failure (`--max-warnings=0`). Do not disable a lint rule merely to hide unused code without a documented reason.
- The npm dependency vulnerability advisory count from CI must be triaged separately; do not apply breaking `npm audit fix --force` blindly.

## User-approved 2026-11-18 world-art deletion
- The user explicitly ordered the old asset-world BINs/manifest, source maps, ground bitmap, all six tree PNGs, legacy reference archive, and HoMM3 palette to be deleted **even if in use**. Do not restore them or regenerate the same art without user approval.
- Use procedural world generation only as a technical temporary boot path, not as replacement art. All final new environment and city art is original 2D; soldiers remain the final visual phase.
- Preserve the rest of gameplay and tests where possible. Record any broken old-save compatibility and browser visuals truthfully.

## Current authoritative execution roadmap — 2026-11-18
- Follow docs/plans/web-rebuild-v2/README.md and its master, task CSV, decisions, QA. The visual V1's 215 tasks and the general web V1's 72 tasks are historic/detail source; neither old source assumes deleted world-map BINs still exist.
- Update this V2 CSV at the same time as implementation PRs. Do not count its 131 coordinator rows as new independent tasks on top of V1's 215+72.
- No new official geography, map representation, save migration, Canvas/Phaser default choice, military/port gameplay activation or final art style without explicit user approval.
- Before any mass 2D art production: genuine Playwright/browser smoke, D00 approved world-data source, G02 style acceptance, G03 dummy PNG integration.
- **User decision (2026-11-18): NO initial world-data pilot.** Once D00 full scope is approved, D01 must build and validate the whole world dataset (geography, politics, settlements, roads, rivers, crossings) directly, without a limited region/demo phase. Multi-commit engineering work and representative QA checks are allowed, but final coverage QA must span the entire dataset. Visual art style/dummy pipeline pilots are different work and are not canceled by this world-data decision.


## Original CLAUDE.md

# Fall Of Cavalry - Proje Rehberi

## Proje Tanimi

16. yuzyil Avrupa temasinda, tarayici tabanli (Canvas 2D), offline grand strategy / RPG melez oyun.
Saf JavaScript (ES Modules), HTML5 Canvas, Tailwind CSS. Framework yok.
Dimetrik (izometrik benzeri) gorunum, HoMM3 esintili.
Arayuz buyuk olcude Turkce.

## Teknoloji

- **Dil:** Vanilla JavaScript (ES Modules)
- **Rendering:** HTML5 Canvas 2D, dimetrik gorunum (64x32 tile)
- **CSS:** Tailwind CSS
- **Sunucu:** Yok (offline, localStorage save)
- **Build:** Vite dev server

## Klasor Yapisi

```
js/
  main.js              # Ana giris noktasi, FallOfCavalry sinifi
  constants.js          # Re-export facade (constants/ altindan)
  constants/
    battle.js           # Savas sabitleri (hasar, moral, formasyon, flank, charge vb.)
    economy.js          # Ekonomi sabitleri (ticaret, erzak, kapasite, kontrat, muhasebe)
    systems.js          # Sistem sabitleri (faksiyonlar, diplomasi, olaylar, save, birimler)
    ui.js               # UI sabitleri (tutor, keybind, debug)
    world.js            # Dunya sabitleri (harita, biyom, yerlesim, hava, POI, AI)
  core/
    state.js            # Merkezi GameState sinifi (observer pattern)
    input.js            # Giris yonetimi
    game-loop.js        # Ana oyun dongusu
  managers/             # 18 manager sinifi (BattleManager, WorldManager, CityManager vb.)
  systems/              # Alt sistemler (trade, supplies, weather, contracts, diplomacy vb.)
  rendering/            # Canvas rendering (camera, animation, battle-fx, weather-layer)
  ui/                   # UI bilesenler (hud, modals, settings, camp-ui, codex vb.)
  world/                # Fog of war
docs/
  city-overhaul/        # Sehir sistemi tasarim belgeleri (asagida detay)
assets/
  city-scenes/          # Sehir sahne gorselleri (faction bazli)
css/
  styles.css
```

## Oyun Modlari

| Mod | Aciklama |
|-----|----------|
| `start` | Faction secimi + yeni oyun baslangici |
| `map` | Dunya haritasinda gezinme |
| `city` | Sehir ici: ticaret, asker toplama, kontrat alma |
| `battle` | Gercek zamanli taktik savas |
| `encounter` | Haritada rastgele karsilasma |

## Oynanabilir Faksiyonlar

Osmanli, Kutsal Roma, Ispanya, Polonya, Venedik (toplam 19 faction, 5 oynanabilir).

## Temel Sistemler

- **Ekonomi:** 6 ticaret mali, supply-demand fiyatlama, momentum, diplomasi etkisi
- **Savas:** Gercek zamanli taktik, counter sistemi, moral, charge, flank, formasyon
- **Diplomasi:** Iliski -100/+100, savas/baris, ticaret anlasmasi, iliski gelistirme
- **Erzak:** Gunluk tuketim, aclik penaltisi, kamp sistemi
- **Kontrat:** 6 gorev tipi (BANDIT, DELIVER, SCOUT, DEFEND, ESCORT, ASSASSINATE)
- **POI:** 6 ilgi noktasi tipi, ganimet/pusu/ipucu sonuclari
- **Hava Durumu:** Seed bazli deterministik, gunduz dongusu

## Sehir Sistemi Tasarim Belgeleri

**ONEMLI:** Sehir sistemi buyuk bir yeniden yapilanma surecinde.
Tasarim belgeleri `docs/city-overhaul/` altinda:

| Dosya | Icerik |
|-------|--------|
| `01-city-system-gdd.md` | Ana GDD: alan modeli, UI akisi, veri yapisi |
| `02-master-building-catalog.md` | Otorite bina listesi: alan havuzlari, servis eslesmeleri |
| `03-faction-art-bible.md` | Gorsel kurallar: perspektif, renk, siluet, asset naming |
| `04-implementation-master-plan.md` | Uygulama plani: fazlar, ilerleme, karar logu |
| `05-city-gameplay-mechanics.md` | **DETAYLI GAMEPLAY TASARIMI:** Alanlarin mekanikleri, organik baglantilar, oyuncu aksiyonlari, etki tablolari, on kosullar |

`05-city-gameplay-mechanics.md` en kapsamli belgedir. Her alanin:
- Oyun ici gorevi
- Oyuncunun yapabilecekleri (aksiyon listesi)
- Etki tablolari (hangi sistemi nasil etkiler)
- Diger alanlarla organik baglantilari
- On kosullari (hangi bina hangi baglantiyi gerektirir)
- Ornekler

### Sehir Alanlari (10 alan)

1. **Ic Kale / Yonetim Cekirdegi** - Kadilik, Medrese, Defterhane, Reisulkuttab, Bostancilar
2. **Ticaret Alani** - Pazar, Bedesten, Lonca, Gumruk
3. **Hanlar / Kervan Alani** - Han, Tuccar Hani, Kervansaray
4. **Konut Alani** - Fakir/Orta/Zengin mahalleler
5. **Askeri Alan** - Kisla, Talim, Cephanelik (beklemede)
6. **Saglik / Hamam** - Darussifa, Hamam, Eczane
7. **Uretim / Zanaat** - Demirci, Marangoz, Tabakhane, Dokuma, Boyahane, Sabunhane, Kagit, Mumhane, Tas Ustasi, Nalbant
8. **Gida / Ikmal** - Firin, Degirmen, Ambar, Kasaphane, Balikhane
9. **Meydan / Kultur** - At Meydani, Panayir, Anitsal Yapi
10. **Altyapi** - Su, yol, drenaj, kanalizasyon (Sehir Kethudasi yonetir)

### Organik Baglanti Felsefesi

Sehirde her alan birbirini etkiler. Oyuncu ticareti buyutmeden bazi uretim yapilarini
acamaz. Uretimi gelistirmeden kaliteli asker cikaramaz. Medreseyi gelistirmeden guclu
memur kadrosu kuramaz. Kadilik guclenmeden nufus ve tuccar cekimi surdurulemez.
Defterhane gelismeden sehir sorunlari net gorulemez.

## Kodlama Kurallari

- Turkce degisken/fonksiyon ismi kullanma, Ingilizce tut
- constants.js altindaki modullere yeni sabit ekle, dogrudan dosyaya yazma
- GameState uzerinden observer pattern (on/off/emit) kullan
- Manager siniflarini FallOfCavalry ana sinifina bagla
- Her manager kendi state parcasini yonetir
- Save/load uyumlulugu icin serialize/deserialize fonksiyonlarini guncelle

## Bilinen Tuzaklar

- **Aktif map renderer:** `js/managers/RenderManager.js`
  `js/rendering/map-renderer.js` runtime'da aktif degil; buraya yapilan
  gorsel degisiklikler oyunda gorunmez.

- **Worldgen uretim metodu:** `generateMapData()` (typed-array path)
  `WorldGenerator` icinde `generate()` metodu yoktur.

- **Settlement sprite cache:** logic degistiginde key'deki version string'i bump et.

- **Playwright:** Skill client dogrudan calismayabilir (`ERR_MODULE_NOT_FOUND`).
  Proje-yerel `tmp/` scriptlerini veya loader shim'i kullan.

- **Dev server:** `npm.cmd run dev` (Vite). `python http.server` kullanma.

- **Validation:** Her oturum sonunda `npm.cmd run validate` calistir.
  Gorsel dogrulama icin dev server ayaktayken `npm.cmd run validate:smoke` kullan.

## Bilinen Uyarilar

- Vite large chunk warning (~699KB main bundle)
- 3 lint warning mevcut ve biliniyor
- Tailwind CDN warning (production console)

## GitHub dokumantasyon kaydi — zorunlu
- Web oyunu icin olusturulan veya degistirilen plan, karar defteri, gorev agaci, kalite/hasar denetim raporu ve Markdown dokumanlari ayni calisma sirasinda `docs/plans/` altina GitHub commit'i olarak kaydedilmelidir.
- `docs/plans/README.md` yeni planlarda guncellenir. Salt sandbox dosyasi GitHub kaydi sayilmaz; commit/PR URL'si kullaniciya bildirilir.
- Bu kural sadece `FallOfCavalry` WEB reposu icindir; Unity deposuna dokunma.
- Tum gorsel sanat yeni 2D uretilecek; asker gorselleri en son fazda ve kullanici onayindan sonra.
- Ayrintilar: `AGENTS.md`.
