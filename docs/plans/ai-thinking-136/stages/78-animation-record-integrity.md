# 78 — Asker hareketleri
2026-11-30 · IN_PROGRESS · başlangıç 95c993a04cddd24f1ac57df7202b665d33d6ebee. AI THINKING CORE v1.0, MASTER, AGENTS.md; kök web mevcut arayüz ve görsel kayıtları. Unity, ayrı 3D, yeni sanat ve oyun davranışları değişmez.

## İlk geçiş 01–16 — karar özeti
Amaç: mevcut arayüz ve animasyon kaydı bütünlüğünü koru. DeployScreen ve AnimationResolver kaynakları incelendi. Gerçek kusurlar: eksik veya geçersiz grup ataması onaylanabiliyor; tekrar onay callback çalışabiliyor; eksik görsel kayıt exception üretebiliyor. Küçük ve geri alınabilir doğrulama seçildi. Önceki görsel kapılar ve mevcut geçerli akış korunur. Yeni tasarım onayı verilmedi.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 78.01 | Yürüme | Mevcut walk animasyon çözümünde eksik kayıt koruması. |
| 78.02 | Koşma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.03 | Hızlanma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.04 | Yavaşlama | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.05 | Durma | Mevcut animasyon çözümleme korunur; yeni davranış yok. |
| 78.06 | Dönme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.07 | Yan hareket | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.08 | Geri hareket | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.09 | Hedefe yaklaşma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.10 | Engel aşma davranışı | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.11 | Diğer askerlerden kaçınma | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.12 | Askerler arasındaki mesafe | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.13 | Sıkışma durumları | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.14 | Eğimli arazide hareket | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.15 | Formasyon içindeki konumu takip etme | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.16 | Yaralı asker hareketi | Bu tur yeni işlev yok; kapsam ve kabul açık. |
| 78.17 | Kaçan asker hareketi | Bu tur yeni işlev yok; kapsam ve kabul açık. |

## Uygulama ve kabul
AnimationResolver eksik actor/visual wrapper kayıtlarında güvenli döner. İki yeni test; yeni hareket, yol bulma, hız veya animasyon içeriği yok.

## İkinci geçiş / doğrulama sınırı
Kaynak düzeyinde kontrol: mevcut geçerli kayıtlar ve çağrı imzaları korunur, yeni tasarım davranışı yok. Exact Web validation ve Chromium görülmeden teknik DONE yok. Rollback: paket commit'ini revert. Doğal oyun akışı ve tam içerik kabulü açık.
