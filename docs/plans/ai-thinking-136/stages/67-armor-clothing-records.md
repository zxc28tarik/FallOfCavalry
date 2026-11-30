# 67 — Zırh ve kıyafet türleri
2026-11-30 · IN_PROGRESS · başlangıç 5881f333d777ec6669ff259c64f4377525ccf3a1. AI THINKING CORE v1.0, MASTER, PRIOR-STAGE-INDEX, AGENTS.md; kök web mevcut veri ve geçici görsel profilleri. Unity, ayrı 3D hattı, nihai atlas ve savaş davranışları değiştirilmez.

## İlk geçiş 01–16 — uygulama özeti
Amaç mevcut veri ile gerçek içerik ayrımını korumak. SoldierInstance, BattleAdapter, visualProfiles ve önceki ekipman kayıtları incelendi. Yeni katalog veya sanat yerine mevcut kayıt doğruluğu ve geçersiz profil kimliğinin reddi seçildi. G14 ve tarihsel kapsam kapıları korunur; kullanıcı deneyimi ve doğal oyun akışı ölçülmedi. Yalnız gerekli veri testi ve profil doğrulama değişikliği yapılır. Önceki kararları değiştiren öneri yok.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 67.01 | İç kıyafet katmanı | underArmor alanı mevcut; bağımsız kıyafet kataloğu yok. |
| 67.02 | Kumaş zırhlar | Kumaş türü ayrı katalog olarak doğrulanmadı. |
| 67.03 | Deri zırhlar | Deri türü ayrı katalog olarak doğrulanmadı. |
| 67.04 | Zincir zırhlar | Zincir türü ayrı katalog olarak doğrulanmadı. |
| 67.05 | Plakalı zırhlar | Plaka türü ayrı katalog olarak doğrulanmadı. |
| 67.06 | Gövde zırhları | bodyArmor alanı mevcut; kapsamlı içerik değil. |
| 67.07 | Ek zırh katmanları | addonArmor alanı mevcut; gerçek katman entegrasyonu açık. |
| 67.08 | Omuz korumaları | Omuz için bağımsız sicil doğrulanmadı. |
| 67.09 | Kol korumaları | limbArmor genel alanı var; kol ayrımı doğrulanmadı. |
| 67.10 | Bacak korumaları | limbArmor genel alanı var; bacak ayrımı doğrulanmadı. |
| 67.11 | Miğferler | helmet alanı mevcut; yeni içerik yok. |
| 67.12 | Başlıklar | Bağımsız başlık sicili doğrulanmadı. |
| 67.13 | Eldivenler | Bağımsız eldiven sicili doğrulanmadı. |
| 67.14 | Ayakkabılar | Bağımsız ayakkabı sicili doğrulanmadı. |
| 67.15 | Çizmeler | Bağımsız çizme sicili doğrulanmadı. |
| 67.16 | Kemerler | Bağımsız kemer sicili doğrulanmadı. |
| 67.17 | Kaftanlar | Bağımsız kaftan sicili doğrulanmadı. |
| 67.18 | Pelerinler | Bağımsız pelerin sicili doğrulanmadı. |
| 67.19 | At zırhları | horseArmor boş varsayılan alanı mevcut; içerik onayı değil. |
| 67.20 | Kültürel kıyafet farklılıkları | D00/D01 ve G14 onayları açık; yeni kültürel katalog yok. |

## Uygulama ve kabul
Mevcut SoldierInstance alanlarının birbirinden bağımsız varsayılan kayıtları test kapsamına alındı. Yeni kıyafet, zırh, sprite, katalog veya save şeması yok. G14 sanat kapısı ve ayrı 3D sabit archetype kararı korunur. Asıl katalog hâlâ açık.

## İkinci geçiş / doğrulama sınırı
Kaynak karşılaştırması ve yeni testler mevcut; exact Web validation ve Chromium sonucu görülmeden teknik DONE yok. Doğal görsel/kampanya kabulü, kapsamlı içerik ve açık onaylar tamamlanmadı. Rollback: bu paketin kaynak/test ve kayıt commit'ini revert.
