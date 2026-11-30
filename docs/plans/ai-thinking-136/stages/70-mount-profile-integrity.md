# 70 — Atlar ve binekler
2026-11-30 · IN_PROGRESS · başlangıç 5881f333d777ec6669ff259c64f4377525ccf3a1. AI THINKING CORE v1.0, MASTER, PRIOR-STAGE-INDEX, AGENTS.md; kök web mevcut veri ve geçici görsel profilleri. Unity, ayrı 3D hattı, nihai atlas ve savaş davranışları değiştirilmez.

## İlk geçiş 01–16 — uygulama özeti
Amaç mevcut veri ile gerçek içerik ayrımını korumak. SoldierInstance, BattleAdapter, visualProfiles ve önceki ekipman kayıtları incelendi. Yeni katalog veya sanat yerine mevcut kayıt doğruluğu ve geçersiz profil kimliğinin reddi seçildi. G14 ve tarihsel kapsam kapıları korunur; kullanıcı deneyimi ve doğal oyun akışı ölçülmedi. Yalnız gerekli veri testi ve profil doğrulama değişikliği yapılır. Önceki kararları değiştiren öneri yok.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 70.01 | At kimliği | mountType tür etiketi; bireysel at ID sicili değil. |
| 70.02 | At türleri | Mevcut horse etiketi; kapsamlı tür kataloğu yok. |
| 70.03 | At boyutu | Geçici profil görsel ölçeği nihai at boyutu değil. |
| 70.04 | At hızı | Mevcut oyun davranışı değişmedi. |
| 70.05 | At ivmelenmesi | Mevcut oyun davranışı değişmedi. |
| 70.06 | At dayanıklılığı | Bağımsız at sicili doğrulanmadı. |
| 70.07 | At sağlığı | Bağımsız at sağlık sicili doğrulanmadı. |
| 70.08 | At hareket kabiliyeti | Mevcut oyun davranışı değişmedi. |
| 70.09 | Atın dönüş davranışı | Mevcut oyun davranışı değişmedi. |
| 70.10 | Atın durması | Mevcut oyun davranışı değişmedi. |
| 70.11 | Atın yeniden hızlanması | Mevcut oyun davranışı değişmedi. |
| 70.12 | At yaralanması | Bağımsız at sicili doğrulanmadı. |
| 70.13 | At ölümü | Bağımsız at sicili doğrulanmadı. |
| 70.14 | Süvarinin attan düşmesi | Mevcut oyun davranışı değişmedi. |
| 70.15 | At ile süvari arasındaki bağlantı | bodyType ve mountType mevcut; kalıcı at-sürücü ilişkisi doğrulanmadı. |
| 70.16 | At ekipmanları | Bağımsız at ekipmanı sicili yok. |
| 70.17 | Eyer | G14 görsel ve ekipman onayı açık. |
| 70.18 | Dizgin | G14 görsel ve ekipman onayı açık. |
| 70.19 | Üzengi | G14 görsel ve ekipman onayı açık. |
| 70.20 | At örtüleri | G14 görsel ve ekipman onayı açık. |
| 70.21 | At zırhı | horseArmor alanı mevcut; içerik onayı değil. |
| 70.22 | Atların ekonomik değeri | Bireysel at ekonomik sicili doğrulanmadı. |

## Uygulama ve kabul
getVisualProfile yalnız kendi tanımlı string anahtarlarını döndürür; bilinmeyen ve prototipten miras anahtarlar null. Mevcut profil referansı ve mounted_knight_placeholder geçici niteliği korunur. Binek etiketi ile ayrı at varlığı karıştırılmaz. Yeni binek, sanat, hareket veya mekanik yok.

## İkinci geçiş / doğrulama sınırı
Kaynak karşılaştırması ve yeni testler mevcut; exact Web validation ve Chromium sonucu görülmeden teknik DONE yok. Doğal görsel/kampanya kabulü, kapsamlı içerik ve açık onaylar tamamlanmadı. Rollback: bu paketin kaynak/test ve kayıt commit'ini revert.
