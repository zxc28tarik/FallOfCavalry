# 35 — Karakter önem sınıfları
2026-11-30 · IN_PROGRESS · başlangıç 530eee38b12409debb960ef167ee8ab6fa292fa3. MASTER, AI THINKING CORE 1.0 (çalışma anayasası ve iki geçiş), recruitment.js, casualties.js, CityServicesUI, EconomyManager, BattleRosterManager, factions.js ve SaveManager mevcut kayıtları esas. Kök web; Unity/3D değişmez.

## İlk geçiş 01–16
01 önem sınıfı kapsamı; 02 sınıf/terfi/koruma ayrımı; 03 34 kimlik ve beceri ayrı; 04 mevcut roster metadata; 05 sınıf motoru yerine tasarım sınırı; 06 kaynakta A-D uygulaması bulunmadı; 07 hikâye koruması vs yaşam döngüsü; 08 oyuncu deneyimi ölçülmedi; 09 terfi anlamı tanımsız; 10 önem etiketi uydurulmaz; 11 yanlış stat yorumu yok; 12 yeni kurallar yok; 13 metadata ayrımı; 14 kayıt koruma fixture; 15 yanlış ölümsüzlük/terfi riski; 16 tasarım açık. Reflection actual sonuç/test sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 35.01 | A sınıfı karakterler | A sınıfı adı MASTER'da; ölçüt ve hikâye koruması doğrulanmış değil. |
| 35.02 | B sınıfı karakterler | B sınıfı adı MASTER'da; kesin rol ölçütü yok. |
| 35.03 | C sınıfı karakterler | C sınıfı adı MASTER'da; kesin rol ölçütü yok. |
| 35.04 | D sınıfı karakterler | D sınıfı adı MASTER'da; kesin rol ölçütü yok. |
| 35.05 | Karakter öneminin belirlenmesi | Tasarım ilkesi: önem ayrı metadata, beceri/HP/quality'den türetilmez; uygulama yok. |
| 35.06 | D sınıfından C sınıfına geçiş | Geçiş şartı tanımsız, otomatik terfi yok. |
| 35.07 | C sınıfından B sınıfına geçiş | Geçiş şartı tanımsız, otomatik terfi yok. |
| 35.08 | B sınıfından A sınıfına geçiş | Geçiş şartı tanımsız, otomatik terfi yok. |
| 35.09 | Terfi geçmişi | Terfi kaydı yok. |
| 35.10 | Önem sınıfına bağlı hikâye koruması | Hikâye koruması kuralları tanımsız; ölüm davranışı değiştirilmedi. |
| 35.11 | Önem sınıfı ile becerilerin birbirinden ayrılması | Roster normalizasyonu mevcut ek metadata'yı korur; importanceClass fixture ayrımı, gerçek importance sistemi yok. |

## Uygulama ve sınır
Tasarım değerlendirmesi ve metadata koruma regresyon testi. A–D tanımları, geçiş şartları, terfi geçmişi ve koruma politikası uygulanmadı; bu aşama gerçek sistem olarak kabul edilemez. Önerilen, henüz onaylanmamış sözleşme: önem ayrı kayıt, geçiş açık gerekçeye ve tarihe bağlı, beceri değişimi otomatik önem değişimi değildir. SaveManager ek metadata kalıcılığı bu tur değiştirilmedi.

## 30 Kasım — doğrulama
Exact 48fa08ac868a8427a472b0279caf32924021c638: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084394), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084324) completed/success. Kod paketinin başarısı bu tasarımı çalışır hale getirmez. Gerçek uygulama yok; BLOCKED, kişi sicili ve açık tasarım şartları bekliyor.
