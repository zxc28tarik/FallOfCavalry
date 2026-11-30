# 25 — Mülkler ve mülkiyet
2026-11-30 · IN_PROGRESS · başlangıç 0028bbc11d1225f790df8524bdb53e8e803e74f6. 23/24 exact Web/Chromium PASS. Kök web kaynakları js/systems/city-state.js, faction-wars.js, trade.js, constants/trade-goods.js, EconomyManager ve Settlement legacy sınıfı incelendi. Unity/3D değiştirilmedi.

## İlk geçiş 01–16
01 gerçek kayıtlı sahiplik ile özel mülk ayrımı; 02 eksik/legacy/current/art kimlik; 03 24 mevcut yetki kararı; 04 ortak current owner reader; 05 yeni estate modeli yerine kaynak birliği; 06 current ownerFactionId, legacy owner, historical art fallback farklı; 07 yetki ve görünüm ayrımı; 08 insan deneyimi ölçülmedi; 09 mevcut karar verisine güven; 10 bilinmeyen sahipliği uydurma; 11 sade bilgi; 12 miras/tımar/estate sistemi yok; 13 küçük helper; 14 precedence ve null; 15 unit test; 16 gerçek mülk sicili tamamlanmadı. Reflection exact CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 25.01 | Kişisel mülkler | Kişisel mülk/estate kaydı doğrulanmadı; party inventory ayrı mal kaydıdır. |
| 25.02 | Hane mülkleri | Hane mülkiyeti 40/41 ile bağlı; doğrulanmadı. |
| 25.03 | Devlete ait mülkler | Şehir ownerFactionId/owner kayıtları mevcut; devlet taşınmaz sicili değildir. |
| 25.04 | Tarım arazileri | Bağımsız tarım arazi mülkiyeti yok; 27. |
| 25.05 | Maden mülkiyeti | Bağımsız maden mülkiyeti yok; 27. |
| 25.06 | Ticari mülkler | Şehir trade alanı ve pazar stokları mevcut; özel mülk kaydı yok. |
| 25.07 | Üretim mülkleri | Üretim bina havuzu mevcut; bağımsız mülkiyet yok. |
| 25.08 | Mülk yöneticileri | Mülk yönetici kaydı yok; 44. |
| 25.09 | Mülk gelirleri | Eski Settlement.calculateIncome gerçek estate geliri değildir. |
| 25.10 | Mülk giderleri | Mevcut inşa bedeli, mülk bakım gideri değildir. |
| 25.11 | Mülk devri | Mülk devri doğrulanmadı; owner helper yalnız şehir. |
| 25.12 | Miras yoluyla mülk aktarımı | Miras 40/41, doğrulanmadı. |
| 25.13 | Tımar ve dirlik ilişkileri | Tımar/dirlik ayrı tasarım, kişisel mülk gibi değerlendirilmez; açık. |
| 25.14 | Hizmete bağlı tahsisler | Hizmete bağlı tahsis doğrulanmadı; 44/46. |
| 25.15 | Fetih sonrası mülkiyet değişiklikleri | captureCity mevcut current ownerFactionId, art owner ayrı; helper current owner önceliğini korur. Savaş veya fetih mekanikleri değiştirilmedi. |

## 25A
getRecordedSettlementOwner current ownerFactionId önce, legacy owner sonra, eksik/geçersiz null. CityState currentOwnerFactionId ve yetki aynı reader; DiplomacyManager şehir bağlamı da aynı reader. Önceki tarihsel faction art belirleme aynen korunur. captureCity, mülk devri, fetih, save şeması değiştirilmedi. Yeni özel mülkiyet veya devlet mülk sicili yok. Unit source precedence; gerçek şehir yönetim akışları mevcut Chromium. 

## İkinci geçiş / kabul
Exact 0084dbe829e4bb910f8c0ab7cfbba9daab886edb: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46391763138), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46391763157) completed/success. Reflection ve 01–16 tekrar: kayıtlı sahiplik ve katalog guard kapsamı testle doğrulandı, gerçek estate, kalite, tam stok migration ve işlem atomikliği açık. DONE yalnız mevcut teknik kapsam.
