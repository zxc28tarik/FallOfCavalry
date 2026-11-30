# 68 — Zırhların mekanik özellikleri
2026-11-30 · BLOCKED · başlangıç 5881f333d777ec6669ff259c64f4377525ccf3a1. AI THINKING CORE v1.0, MASTER, PRIOR-STAGE-INDEX, AGENTS.md; kök web mevcut veri ve geçici görsel profilleri. Unity, ayrı 3D hattı, nihai atlas ve savaş davranışları değiştirilmez.

## İlk geçiş 01–16 — uygulama özeti
Amaç mevcut veri ile gerçek içerik ayrımını korumak. SoldierInstance, BattleAdapter, visualProfiles ve önceki ekipman kayıtları incelendi. Yeni katalog veya sanat yerine mevcut kayıt doğruluğu ve geçersiz profil kimliğinin reddi seçildi. G14 ve tarihsel kapsam kapıları korunur; kullanıcı deneyimi ve doğal oyun akışı ölçülmedi. Yalnız gerekli veri testi ve profil doğrulama değişikliği yapılır. Önceki kararları değiştiren öneri yok.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 68.01 | Zırh koruması | Mevcut oyun zırh kategorileri korunur; değişiklik yok. |
| 68.02 | Korunan vücut bölgesi | Bölgesel sicil ve entegrasyon doğrulanmadı. |
| 68.03 | Zırh ağırlığı | Ekipman bazında kapsamlı kayıt doğrulanmadı. |
| 68.04 | Zırh katmanları | Veri alanı, gerçek katman mekaniği kanıtı değil. |
| 68.05 | Hareket üzerindeki etkiler | Mevcut oyun davranışı korunur. |
| 68.06 | Hasar türlerine karşı koruma | Mevcut oyun kuralları değiştirilmedi. |
| 68.07 | Zırh uyumluluğu | 71 ekipman sicili ve onaylı katalog açık. |
| 68.08 | Asker sınıfı kısıtlamaları | Mevcut sınıf kayıtları korunur. |
| 68.09 | Zırh kalitesi | quality.armor veri alanı mevcut; yeni özellik yok. |
| 68.10 | Zırhın ekonomik değeri | Genel ticaret malı, bireysel ekipman fiyat sicili değildir. |
| 68.11 | Zırh üretimi | Üretim bağlantısı doğrulanmadı. |

## Uygulama ve kabul
Mevcut js/constants/battle.js ve js/systems/combat-rules.js ayrımı kaydedildi. Yeni mekanik, sayı, denge veya ekipman üretimi eklenmedi. 71 ve katalog önkoşulları açık.

## İkinci geçiş / doğrulama sınırı
Kaynak karşılaştırması ve yeni testler mevcut; exact Web validation ve Chromium sonucu görülmeden teknik DONE yok. Doğal görsel/kampanya kabulü, kapsamlı içerik ve açık onaylar tamamlanmadı. Rollback: bu paketin kaynak/test ve kayıt commit'ini revert.
