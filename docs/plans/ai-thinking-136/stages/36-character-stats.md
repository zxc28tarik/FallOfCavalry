# 36 — Karakter statları ve kişisel durumları
2026-11-30 · IN_PROGRESS · başlangıç 530eee38b12409debb960ef167ee8ab6fa292fa3. MASTER, AI THINKING CORE 1.0 (çalışma anayasası ve iki geçiş), recruitment.js, casualties.js, CityServicesUI, EconomyManager, BattleRosterManager, factions.js ve SaveManager mevcut kayıtları esas. Kök web; Unity/3D değişmez.

## İlk geçiş 01–16
01 mevcut kayıt HP ve maliyet doğruluğu; 02 finite/overmax/invalid cost; 03 stat vs önem; 04 recruitment; 05 mevcut normalization; 06 hp max aşımı/NaN ve negatif bedel; 07 doğru kayıt, mevcut normal değerler; 08 doğal deneyim yok; 09 geçerli kiralama; 10 mevcut mesaj; 11 sade davranış; 12 yeni XP/beceri yok; 13 küçük guard; 14 hp/max/cost; 15 unit; 16 kişi stat motoru değil. Reflection actual sonuç/test sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 36.01 | Temel karakter statları | Mevcut roster HP/maxHp/atk/def/wage vb; tam kişi statları değil. |
| 36.02 | Stat sınırları | HP sonlu ve maxHp sınırı; diğer mevcut değerler korunur. |
| 36.03 | Statların geliştirilmesi | Gerçek karakter stat gelişimi yok. |
| 36.04 | Karakter deneyimi | Karakter XP doğrulanmadı. |
| 36.05 | Karakter becerileri | Kişi beceri ağacı yok. |
| 36.06 | Temel sadakat | Kişisel temel sadakat yok. |
| 36.07 | Güncel sadakat | Kişisel güncel sadakat yok. |
| 36.08 | Memnuniyet | Kişisel memnuniyet yok. |
| 36.09 | Temel itibar | Kişisel itibar yok. |
| 36.10 | Güncel sosyal konum | Sosyal konum yok. |
| 36.11 | Kişisel servet | Party gold kişisel servet değildir. |
| 36.12 | Karakterin görev yapabilirliği | Wounded/healthy statüsü mevcut; görev yapabilirliği modeli yok. |
| 36.13 | Statların oyun sistemlerine etkileri | Mevcut oyun roster davranışı; yeni stat katsayısı yok. |
| 36.14 | Statların oyuncuya sunulması | Mevcut sağlık ekranı ve kimlik; tam karakter paneli yok. |

## Uygulama ve sınır
ensureRosterModel sonlu HP/maxHp, HP max ile sınırlandı. canHire finite gold/positive safe integer cost. Mevcut geçerli roster ve ücretler korunur; yeni stat gelişim sistemi yok. Diğer stat alanlarının kapsamlı malformed save doğrulaması açık.

## 30 Kasım — doğrulama
Exact 48fa08ac868a8427a472b0279caf32924021c638: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084394), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084324) completed/success. Mevcut roster/tedavi teknik kapsamı kabul; Reflection ve 01–16 yeniden taramada gerçek kişi sistemi, doğal UI tedavisi ve kalıcı yaşam döngüsü açık bırakıldı.
