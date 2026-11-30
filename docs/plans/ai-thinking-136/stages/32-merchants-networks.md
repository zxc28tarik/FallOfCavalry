# 32 — Tüccarlar ve ticari ağlar
2026-11-30 · IN_PROGRESS · başlangıç d064b9b935a6f17ffb16ba93fa91a0b46553e727. Kullanıcının dört aşamalı paket talebi. MASTER ve mevcut CityManager/EconomyManager/trade/contracts/world-ai/recruitment/SaveManager kaynakları incelendi. Kök web kapsamı, 3D/Unity ve final atlas değişmez.

## İlk geçiş 01–16
01 bağlantı kayıt bütünlüğü; 02 id0/duplicate/invalid amount; 03 geçici ağ ayrımı; 04 EconomyManager; 05 yeni ağ yerine doğrulama; 06 truthy id ve NaN mutation; 07 kayıt vs gerçek ticaret; 08 deneyim ölçülmedi; 09 mevcut görev seçimi; 10 doğru kimlik; 11 mevcut UI; 12 yeni merchant simülasyonu yok; 13 küçük guard; 14 finite/positive; 15 fixture; 16 gerçek ağ değil. Reflection ve tekrar actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 32.01 | Küçük tüccarlar | Mevcut merchant world party; bireysel tüccar ayrımı yok. |
| 32.02 | Büyük tüccarlar | Büyük tüccar sınıfı yok. |
| 32.03 | Tüccar karakterlerinin servetleri | Kişisel servet yok. |
| 32.04 | Tüccarların mülkleri | Mülk sicili yok. |
| 32.05 | Tüccarların malları | Gerçek merchant inventory yok. |
| 32.06 | Tüccar bağlantıları | Geçici tradeRoutes sıralı şehir bağlantıları; ID ve sayı doğrulaması. |
| 32.07 | Tüccar güç çevreleri | Gerçek güç çevresi yok. |
| 32.08 | Ticari itibar | Ticari itibar yok. |
| 32.09 | Tüccarlar arası ilişkiler | Karakter ilişkileri 38. |
| 32.10 | Tüccarlar ile şehir yönetimi arasındaki ilişkiler | Gerçek yönetim ilişkisi yok. |
| 32.11 | Tüccarlar ile devlet arasındaki ilişkiler | Gerçek devlet bağlantısı yok. |
| 32.12 | Oyuncunun ticaret ağı | Mevcut geçici route kayıtları oyuncunun ağı değil. |
| 32.13 | Ticaret ağı genişlemesi | Mevcut quality/damage düzenleme; gerçek ağ büyümesi yok. |
| 32.14 | Ticaret ağının gerçek ekonomik gücü | Gerçek ekonomik akış yok. |

## Uygulama
ensureTradeRoutes yeni üretimde id0 dahil unique canonical keys; mevcut kayıt dizisi yeniden yazılmaz. improve/damage invalid amount ve nonfinite sonuç reddi, route_connected_to_target_city sayı/metin uyumu. Mevcut sıralı bağlantılar gerçek coğrafi ağ değildir.
