# 74 — Savaş sektörleri
2026-11-30 · IN_PROGRESS · başlangıç 90a31a7caa8ebaa894246e0c25fcadcd8bb8ba99. AI THINKING CORE v1.0, MASTER, AGENTS.md ve mevcut kök web kaynakları esas. Unity, ayrı 3D hattı, nihai atlas, onay kapıları ve geçerli oyun davranışları korunur.

## İlk geçiş 01–16 — karar özeti
Mevcut veri ile kapsam hedeflerini ayır; önceki kararları ve kaynakları koru. İncelenen BattleAdapter, SoldierInstance, SectorManager, DeployScreen ve mevcut sabitler üzerinden küçük, geri alınabilir veri doğrulama ve test değişikliği seçildi. Yeni oyun kuralı, sanat veya yetkisiz mimari yok. Kullanıcı deneyimi hakkında ölçüm yapılmadı; doğal tarayıcı ve save entegrasyonu açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 74.01 | Sektör kimliği | Mevcut sektör kimlikleri korunur. |
| 74.02 | Sektör sayısı | Mevcut sayısal sınırlar tutarlı hale getirildi. |
| 74.03 | Merkez sektörü | Mevcut genel etiketler; yeni sektör türü yok. |
| 74.04 | Sağ sektör | Mevcut genel etiketler; yeni sektör türü yok. |
| 74.05 | Sol sektör | Mevcut genel etiketler; yeni sektör türü yok. |
| 74.06 | Sektörlerin fiziksel sınırları | Nihai fiziksel harita açık. |
| 74.07 | Sektörler arası mesafeler | Nihai fiziksel harita açık. |
| 74.08 | Sektörlerdeki asker dağılımı | Mevcut geçerli grup kayıtları korunur. |
| 74.09 | Sektörlerin savaş durumu | Mevcut durum modeli değişmedi. |
| 74.10 | Sektörler arası birlik aktarımı | Yeni aktarım davranışı yok. |
| 74.11 | Sektörler arası takviye | Yeni takviye davranışı yok. |
| 74.12 | Sektör sonuçları | Mevcut sonuç modeli değişmedi. |
| 74.13 | Sektörlerin genel savaş sonucuyla ilişkisi | Mevcut sonuç modeli değişmedi. |
| 74.14 | Sektör görüntüleme ve kamera geçişi | Mevcut görüntü geçişi değişmedi. |

## Uygulama ve kabul
SectorManager geçersiz toplam veya kesirli/geçersiz sektör sayısını reddeder; minAllowed mevcut üst sınırı aşmaz. Geçerli aralık ve öneri formülü korunur. DeployScreen ile sayısal tutarlılık testleri eklendi. Yeni sektör mekaniği, kamera veya görsel yok.

## İkinci geçiş / doğrulama sınırı
Kaynak ve test senaryoları karşılaştırıldı. Exact Web validation ve Chromium görülmeden teknik DONE yok; tasarım kapsamı onayı yerine geçmez. Rollback: bu paketin commit'ini revert.
