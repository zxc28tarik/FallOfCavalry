# 76 — Formasyonlar
2026-11-30 · BLOCKED · başlangıç 95c993a04cddd24f1ac57df7202b665d33d6ebee. AI THINKING CORE v1.0, MASTER, AGENTS.md; kök web mevcut arayüz ve görsel kayıtları. Unity, ayrı 3D, yeni sanat ve oyun davranışları değişmez.

## İlk geçiş 01–16 — karar özeti
Amaç: mevcut arayüz ve animasyon kaydı bütünlüğünü koru. DeployScreen ve AnimationResolver kaynakları incelendi. Gerçek kusurlar: eksik veya geçersiz grup ataması onaylanabiliyor; tekrar onay callback çalışabiliyor; eksik görsel kayıt exception üretebiliyor. Küçük ve geri alınabilir doğrulama seçildi. Önceki görsel kapılar ve mevcut geçerli akış korunur. Yeni tasarım onayı verilmedi.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 76.01 | Hat dizilişi | Mevcut görsel line slot düzeni var; değişmedi. |
| 76.02 | Çift hat | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.03 | Derin hat | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.04 | Kol dizilişi | Mevcut görsel column slot düzeni var; değişmedi. |
| 76.05 | Kama dizilişi | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.06 | Kare diziliş | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.07 | Sıkı diziliş | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.08 | Gevşek diziliş | Mevcut görsel loose slot düzeni var; değişmedi. |
| 76.09 | Dağınık diziliş | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.10 | Formasyon genişliği | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.11 | Formasyon derinliği | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.12 | Askerler arası boşluk | Mevcut görsel profil spacing alanı var; değişmedi. |
| 76.13 | Sıra düzeni | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.14 | Formasyon yönü | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.15 | Formasyon değiştirme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.16 | Formasyon dönüşü | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.17 | Hareket sırasında formasyonu koruma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.18 | Savaş sırasında formasyonu koruma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.19 | Bozulan formasyonu yeniden kurma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.20 | Ölen askerlerin oluşturduğu boşluklar | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.21 | Arazinin formasyona etkisi | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 76.22 | Formasyonun savaş üzerindeki etkisi | Bu tur yeni işlev yok; kapsam ve kabul açık. |

## Uygulama ve kabul
FormationController mevcut geçici görsel kapsamı incelendi. Yeni dizilim algoritması, hareket veya savaş etkisi eklenmedi. Nihai arazi ve görsel kararları açık.

## İkinci geçiş / doğrulama sınırı
Kaynak düzeyinde kontrol: mevcut geçerli kayıtlar ve çağrı imzaları korunur, yeni tasarım davranışı yok. Exact Web validation ve Chromium görülmeden teknik DONE yok. Rollback: paket commit'ini revert. Doğal oyun akışı ve tam içerik kabulü açık.
