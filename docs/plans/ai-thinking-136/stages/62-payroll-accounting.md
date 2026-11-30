# 62 — Askerî finans ve maaşlar
2026-11-30 · IN_PROGRESS · başlangıç a6e54170b37710a8972b91a9e4dc9e1b2fb82f72. AI THINKING CORE 1.0 çalışma anayasası ve iki geçiş; MASTER, PRIOR-STAGE-INDEX, UnitGroup ve testi, supplies/capacity, EconomyManager, AccountingUI, SaveManager snapshot ve mevcut unit testleri esas. Kök web; Unity ve ayrı 3D dalı değişmez. Öneriler onaylanmış karar değildir.

## İlk geçiş 01–16
01 maaş kesintisi ile ödenmiş ücret ayrımı; 02 geçerli/invalid bakiye ve yetersizlik; 03 mevcut negative gold politikası; 04 mevcut daily economy; 05 yeni borç sistemi yerine gerçek kayıt; 06 raporda ayrı wage yok ve invalid toplam; 07 mevcut kesinti ve moral politikası korunur; 08 doğal deneyim açık; 09 gerçek mali bilgi; 10 kesinti/altın açığı etiketleri; 11 mevcut panel; 12 yeni ödeme sözleşmesi yok; 13 iki alan; 14 finite/safe integer; 15 fixture; 16 ödeme teslimi veya borç defteri iddiası yok.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 62.01 | Asker maaşları | Mevcut günlük wagePerDay/wage; geçersiz toplam reddi, gerçek kesinti raporu. |
| 62.02 | Komutan ödemeleri | Ayrı komutan maaşı yok. |
| 62.03 | Paralı asker sözleşmeleri | Kiralama mevcut, bağımsız sözleşme yok. |
| 62.04 | Ödeme tarihleri | Mevcut day tick; tarihsel ödeme takvimi yok. |
| 62.05 | Ödeme kaynakları | Mevcut playerParty.gold. |
| 62.06 | Ödenen miktarlar | Gerçek oyun bakiyesi kesintisi wageDebit; ödeme teslimi değildir. |
| 62.07 | Ödenmemiş maaşlar | Kesinti anındaki altın açığı wageFundingGap; gerçek borç/ödenmemiş maaş sicili değil. |
| 62.08 | Birlik bakım giderleri | Ayrı bakım gideri yok. |
| 62.09 | Ekipman giderleri | Mevcut mal/ekipman gideri; ayrı hesap yok. |
| 62.10 | Sefer giderleri | Ayrı sefer bütçesi yok. |
| 62.11 | Ordu bütçesi | Mevcut oyuncu bakiyesi, ayrı ordu bütçesi değil. |
| 62.12 | Askerî finans kayıtları | Mevcut lastAccounting snapshot ve iki ek alan; tam mali defter yok. |

## Uygulama ve kabul
EconomyManager normal geçerli ücret toplamı ve negatif bakiye davranışını korur, geçersiz toplam veya bakiye için kesinti yapmaz ve not ekler. wageDebit hesaplanan ve bakiyeye işlenen kesinti, wageFundingGap kesinti anındaki altın açığı; gerçek maaş ödeme/borç sicili değildir. AccountingUI gösterir; mevcut lastAccounting save alanı korunur. Kayıt dışı geçmiş raporlar için değer bilinmiyor. Tam save roundtrip ve doğal UI testi açık.

Rollback: ilgili kaynak ve test değişiklikleri revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact ff5decec2e38e3238afa66da6c4819e3ddf24a0a: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46433431739), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46433431766) completed/success. Reflection ve 01–16 yeniden tarama: mevcut veri/rapor düzeltmeleri kabul; doğal grup entegrasyonu ve özel UI/save roundtrip açık. Gerçek grup/lojistik/maaş sicili tamamlanmadı. DONE yalnız mevcut teknik kapsam.
