# 37 — Karakter yaşam döngüsü
2026-11-30 · IN_PROGRESS · başlangıç 530eee38b12409debb960ef167ee8ab6fa292fa3. MASTER, AI THINKING CORE 1.0 (çalışma anayasası ve iki geçiş), recruitment.js, casualties.js, CityServicesUI, EconomyManager, BattleRosterManager, factions.js ve SaveManager mevcut kayıtları esas. Kök web; Unity/3D değişmez.

## İlk geçiş 01–16
01 yanlış kişi tedavisi; 02 UI roster ve getWoundedUnits ölçütü; 03 mevcut wounded; 04 mevcut sağlık callback; 05 index yerine kimlik; 06 HP eksik listesi wounded listesinden farklı; 07 doğru kişi ve mevcut maliyet; 08 doğal deneyim ölçülmedi; 09 gerçek hedef; 10 mevcut kişi adı; 11 yanlış index yok; 12 yeni yaralanma/esaret/ölüm kuralları yok; 13 ortak status ölçütü; 14 invalid ID/HP/gold/heal progress; 15 fixture; 16 gerçek kişi yaşam döngüsü açık. Reflection actual sonuç/test sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 37.01 | Hayatta olma durumu | Mevcut roster healthy/wounded/dead. |
| 37.02 | Hafif yaralanma | Tek wounded sınıfı; hafif ayrımı yok. |
| 37.03 | Ağır yaralanma | Ağır ayrımı yok. |
| 37.04 | Kalıcı yaralanma | Kalıcı yaralanma yok. |
| 37.05 | Görev yapamaz hâle gelme | Gerçek görev yapabilirlik sistemi yok. |
| 37.06 | Esir alınma | Kişisel esaret yok. |
| 37.07 | Esaret konumu | Esaret konumu yok. |
| 37.08 | Esaretten kurtulma | Esaret kurtulma yok. |
| 37.09 | İyileşme | Mevcut tickHealing ve şehir tedavisi; kimliğe bağlandı. |
| 37.10 | Yaşlanma | Yaşlanma yok. |
| 37.11 | Ölüm | Mevcut dead kayıt roster'dan çıkarılır; değiştirilmedi. |
| 37.12 | Karakterin ölümünün görevlerine etkisi | Görev etkisi yok. |
| 37.13 | Karakterin ölümünün mülklerine etkisi | Mülk etkisi yok. |
| 37.14 | Karakterin ölümünün ilişkilerine etkisi | İlişki etkisi yok. |
| 37.15 | Ölen karakterin geçmiş kayıtları | Ölüm arşivi yok. |

## Uygulama ve sınır
CityServicesUI yalnız kayıtlı wounded, valid HP ve ID gösterir; CityManager onHeal identity, EconomyManager healCurrentUnit(id) gerçek wounded listesi içinde arar, legacy cursor çağrısı korunur. tickHealing invalid gain engellenir, malformed progress güvenli sıfır. Mevcut tedavi fiyatı/iyileşme eşiği korunur. Gerçek DOM tedavi ve ölüm/yaşlanma/kalıcı kişi kaydı açık.

## 30 Kasım — doğrulama
Exact 48fa08ac868a8427a472b0279caf32924021c638: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084394), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084324) completed/success. Mevcut roster/tedavi teknik kapsamı kabul; Reflection ve 01–16 yeniden taramada gerçek kişi sistemi, doğal UI tedavisi ve kalıcı yaşam döngüsü açık bırakıldı.
