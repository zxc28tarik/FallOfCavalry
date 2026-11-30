# 61 — Ordu lojistiği
2026-11-30 · IN_PROGRESS · başlangıç a6e54170b37710a8972b91a9e4dc9e1b2fb82f72. AI THINKING CORE 1.0 çalışma anayasası ve iki geçiş; MASTER, PRIOR-STAGE-INDEX, UnitGroup ve testi, supplies/capacity, EconomyManager, AccountingUI, SaveManager snapshot ve mevcut unit testleri esas. Kök web; Unity ve ayrı 3D dalı değişmez. Öneriler onaylanmış karar değildir.

## İlk geçiş 01–16
01 hesaplanan vs fiilî stok düşüşü; 02 düşük stok/raid ayrımı; 03 mevcut economy snapshot; 04 processDailyEconomy + AccountingUI; 05 mevcut hesapları değiştirmeden rapor düzeltmesi; 06 consumed hesaplanan değer; 07 kayıt doğruluğu ve oyun dengesi; 08 doğal kullanım açık; 09 gerçek değer; 10 iki farklı etiket; 11 mevcut panel; 12 yeni lojistik/kapasite/tüketim kuralları yok; 13 tek ek ölçüm; 14 finite/eksik değer; 15 düşük stok fixture; 16 gerçek lojistik sistemi değil.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 61.01 | Asker yiyecekleri | Mevcut supplies.food; gerçek stoktan düşen raporlanır. |
| 61.02 | Hayvan yemleri | Ayrı hayvan yemi kaydı yok. |
| 61.03 | Mühimmat | Mevcut oyun mühimmat kayıtları ayrı; değişmedi. |
| 61.04 | Yedek ekipmanlar | Ayrı yedek ekipman kaydı yok. |
| 61.05 | Taşıma kapasitesi | Mevcut capacity hesapları değişmedi. |
| 61.06 | Erzak tüketimi | Mevcut tüketim kuralı değişmedi; hesaplanan ve gerçekleşen stok düşüşü ayrıldı. |
| 61.07 | Erzak satın alma | Mevcut oyun ticaret yolu, değişmedi. |
| 61.08 | Şehirden orduya mal aktarımı | Mevcut stok aktarımı; yeni mekanizma yok. |
| 61.09 | Kervandan orduya mal aktarımı | Gerçek kervan yükü 33 açık. |
| 61.10 | Ordu stokları | Mevcut inventory ve supplies; ayrı ordu stok sicili yok. |
| 61.11 | Erzak eksikliği | Mevcut oyun durumu ve tüketim kuralları korunur. |
| 61.12 | Tedarik kaynakları | Yeni tedarik sistemi yok. |
| 61.13 | Tedarik kesintileri | Yeni tedarik kesintisi modeli yok. |
| 61.14 | Kamp kurma | Mevcut camp sistemi korunur. |
| 61.15 | Dinlenme | Mevcut dinlenme/iyileşme korunur. |
| 61.16 | Ordu bakım gereksinimleri | Gerçek bakım sicili yok. |
| 61.17 | Sefer lojistiği | Mevcut oyun kapsamı; yeni sefer mekanizması yok. |
| 61.18 | Lojistik raporları | Muhasebe kaydına tüketim sırasında gerçekleşen stok düşüşü eklendi. |

## Uygulama ve kabul
EconomyManager yalnız mevcut applyEndOfDay öncesi ve sonrası stok farkını actualFoodDebit olarak kaydeder. Sonraki olay etkileri bu farkta yoktur. consumed mevcut anlamıyla saklanır; UI iki değeri ayrı gösterir, eski snapshot eksik değer —/-. Mevcut oyun tüketimi, kapasite, hareket ve diğer mekanikler değişmez.

Rollback: ilgili kaynak ve test değişiklikleri revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact ff5decec2e38e3238afa66da6c4819e3ddf24a0a: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46433431739), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46433431766) completed/success. Reflection ve 01–16 yeniden tarama: mevcut veri/rapor düzeltmeleri kabul; doğal grup entegrasyonu ve özel UI/save roundtrip açık. Gerçek grup/lojistik/maaş sicili tamamlanmadı. DONE yalnız mevcut teknik kapsam.
