# 77 — Savaş emirleri
2026-11-30 · BLOCKED · başlangıç 95c993a04cddd24f1ac57df7202b665d33d6ebee. AI THINKING CORE v1.0, MASTER, AGENTS.md; kök web mevcut arayüz ve görsel kayıtları. Unity, ayrı 3D, yeni sanat ve oyun davranışları değişmez.

## İlk geçiş 01–16 — karar özeti
Amaç: mevcut arayüz ve animasyon kaydı bütünlüğünü koru. DeployScreen ve AnimationResolver kaynakları incelendi. Gerçek kusurlar: eksik veya geçersiz grup ataması onaylanabiliyor; tekrar onay callback çalışabiliyor; eksik görsel kayıt exception üretebiliyor. Küçük ve geri alınabilir doğrulama seçildi. Önceki görsel kapılar ve mevcut geçerli akış korunur. Yeni tasarım onayı verilmedi.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 77.01 | Belirlenen noktaya hareket | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.02 | İlerleme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.03 | Durma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.04 | Konumu koruma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.05 | Saldırma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.06 | Belirli hedefe saldırma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.07 | Geri çekilme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.08 | Yeniden toplanma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.09 | Hücum | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.10 | Savunmaya geçme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.11 | Formasyonu koruma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.12 | Formasyon değiştirme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.13 | Yön değiştirme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.14 | Ateş serbest | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.15 | Ateşi durdurma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.16 | Uygun birliklerle atış yapıp geri çekilme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.17 | Komutanı takip etme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.18 | Birden fazla birliğe ortak emir | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.19 | Emirlerin iptal edilmesi | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.20 | Çakışan emirler | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.21 | Emrin tamamlanması | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 77.22 | Emrin gerçekleştirilememesi | Bu tur yeni işlev yok; kapsam ve kabul açık. |

## Uygulama ve kabul
Mevcut oyun emirleri değiştirilmedi; yeni emir veya davranış eklenmedi. Gerçek uygulama ve kapsam kabulü açık.

## İkinci geçiş / doğrulama sınırı
Kaynak düzeyinde kontrol: mevcut geçerli kayıtlar ve çağrı imzaları korunur, yeni tasarım davranışı yok. Exact Web validation ve Chromium görülmeden teknik DONE yok. Rollback: paket commit'ini revert. Doğal oyun akışı ve tam içerik kabulü açık.
