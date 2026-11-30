# 38 — Karakter ilişkileri
2026-11-30 · IN_PROGRESS · başlangıç 530eee38b12409debb960ef167ee8ab6fa292fa3. MASTER, AI THINKING CORE 1.0 (çalışma anayasası ve iki geçiş), recruitment.js, casualties.js, CityServicesUI, EconomyManager, BattleRosterManager, factions.js ve SaveManager mevcut kayıtları esas. Kök web; Unity/3D değişmez.

## İlk geçiş 01–16
01 kişi ilişkisi ile faction relation ayrımı; 02 kimlik/yön/geçmiş/etki; 03 34 kişi sicili bağımlılığı; 04 factions mevcut ama farklı kapsam; 05 yeni ilişki puanı uydurma yerine tasarım sözleşmesi; 06 kaynakta kişisel graph yok; 07 sadelik ve ifade gücü; 08 kullanıcı ölçümü yok; 09 kişisel kararlar gerçek kayıt gerektirir; 10 faction etiketleri kişisel değil; 11 bilinmeyen nötr değildir; 12 yeni kişisel mekanik yok; 13 önce kimlik; 14 yön ve olay kimliği; 15 silinen kişi ve çifte kayıt riski; 16 uygulama bloke. Reflection actual sonuç/test sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 38.01 | İki karakter arasındaki ilişkiler | Kişi-k kişi ilişkisi sicili yok. |
| 38.02 | Dostluk | Dostluk tanımı yok. |
| 38.03 | Düşmanlık | Düşmanlık kişisel kayıt yok; faction ilişkisi ayrı. |
| 38.04 | Güven | Güven ayrı kişisel stat yok. |
| 38.05 | Saygı | Saygı ayrı kişisel stat yok. |
| 38.06 | Kişisel anlaşmazlıklar | Kişisel anlaşmazlık yok. |
| 38.07 | Ticari ilişkiler | Ticari kişi ilişkisi yok. |
| 38.08 | Askerî ilişkiler | Kişi askerî ilişkisi yok. |
| 38.09 | Siyasi ilişkiler | Faction diplomacy kişi ilişkisi değildir. |
| 38.10 | Aile ilişkileri | Aile ilişkisi 40. |
| 38.11 | Oyuncuyla ilişkiler | Oyuncu-faction ilişki kaydı mevcut, kişisel ilişki yok. |
| 38.12 | İlişkilerin değişim nedenleri | Kişi olay kayıtları yok. |
| 38.13 | İlişkilerin diğer sistemlere etkileri | Kişisel sistem etkileri yok. |
| 38.14 | İlişki geçmişi | Kişisel ilişki geçmişi yok. |
| 38.15 | İlişkilerin görsel sunumu | Kişi ilişki arayüzü yok. |

## Uygulama ve sınır
Tasarım değerlendirmesi. Önerilen, henüz onaylanmamış temel: kişi kimlikleri, ilişkinin türü/yönü, kayıtlı neden ve zaman; faction ilişkisinden ayrı, bilinmeyen nötr sayılmaz. Puan aralıkları, simetri politikası, olay etkileri ve UI onaylanmadı. Mevcut factions.js değiştirilmedi; kişisel ilişki mekanizması uygulanmadı.

## 30 Kasım — doğrulama
Exact 48fa08ac868a8427a472b0279caf32924021c638: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084394), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46419084324) completed/success. Kod paketinin başarısı bu tasarımı çalışır hale getirmez. Gerçek uygulama yok; BLOCKED, kişi sicili ve açık tasarım şartları bekliyor.
