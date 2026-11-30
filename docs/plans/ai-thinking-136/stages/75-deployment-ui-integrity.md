# 75 — Savaş öncesi konuşlandırma
2026-11-30 · IN_PROGRESS · başlangıç 95c993a04cddd24f1ac57df7202b665d33d6ebee. AI THINKING CORE v1.0, MASTER, AGENTS.md; kök web mevcut arayüz ve görsel kayıtları. Unity, ayrı 3D, yeni sanat ve oyun davranışları değişmez.

## İlk geçiş 01–16 — karar özeti
Amaç: mevcut arayüz ve animasyon kaydı bütünlüğünü koru. DeployScreen ve AnimationResolver kaynakları incelendi. Gerçek kusurlar: eksik veya geçersiz grup ataması onaylanabiliyor; tekrar onay callback çalışabiliyor; eksik görsel kayıt exception üretebiliyor. Küçük ve geri alınabilir doğrulama seçildi. Önceki görsel kapılar ve mevcut geçerli akış korunur. Yeni tasarım onayı verilmedi.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 75.01 | Birliklerin listelenmesi | Mevcut liste korunur. |
| 75.02 | Birlik seçimi | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 75.03 | Konuşlandırma bölgeleri | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 75.04 | Birlik konumu belirleme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 75.05 | Birlik yönü belirleme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 75.06 | Başlangıç formasyonu | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 75.07 | Birlikler arası mesafe | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 75.08 | Sektörlere asker yerleştirme | Mevcut kayıtların tamlığı ve sayısal doğruluğu denetlenir. |
| 75.09 | Yedek birlikler | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 75.10 | Konuşlandırma önizlemesi | Mevcut özet korunur. |
| 75.11 | Geçersiz konuşlandırma kontrolü | Eksik, yabancı, tekrar eden veya sınır dışı grup kayıtları reddedilir. |
| 75.12 | Konuşlandırmanın onaylanması | Onay callback tekrar çalıştırılmaz; hata halinde yeniden denemeye izin verilir. |
| 75.13 | Konuşlandırmadan aktif savaşa geçiş | Mevcut callback korunur; doğal geçiş doğrulanmadı. |

## Uygulama ve kabul
DeployScreen kayıt bütünlüğü ve yinelenen onay koruması; dört yeni regresyon testi. Yeni yerleştirme davranışı veya kurallar yok.

## İkinci geçiş / doğrulama sınırı
Kaynak düzeyinde kontrol: mevcut geçerli kayıtlar ve çağrı imzaları korunur, yeni tasarım davranışı yok. Exact Web validation ve Chromium görülmeden teknik DONE yok. Rollback: paket commit'ini revert. Doğal oyun akışı ve tam içerik kabulü açık.
