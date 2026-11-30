# 34 — Karakter kimliği
2026-11-30 · IN_PROGRESS · başlangıç d064b9b935a6f17ffb16ba93fa91a0b46553e727. Kullanıcının dört aşamalı paket talebi. MASTER ve mevcut CityManager/EconomyManager/trade/contracts/world-ai/recruitment/SaveManager kaynakları incelendi. Kök web kapsamı, 3D/Unity ve final atlas değişmez.

## İlk geçiş 01–16
01 roster kimlik ve mevcut kayıt kaybı; 02 duplicate uid ve normalizasyon; 03 kişi sınıfları ayrı; 04 recruitment; 05 yeni kişi sicili yerine koru; 06 normalizasyon ek alanları siliyor, aynı uid tekrar giriyor; 07 mevcut roster verisi; 08 kullanıcı ölçümü yok; 09 tutarlı kimlik; 10 ret mesajı; 11 mevcut işe alım; 12 yeni kişi biyografisi yok; 13 küçük guard/spread; 14 reject before mutation; 15 fixture; 16 legacy missing id ve save kapsamı açık. Reflection ve tekrar actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 34.01 | Benzersiz karakter kimliği | Mevcut roster id, duplicate hire guard; evrensel kişi sicili değil. |
| 34.02 | Karakter adı | Mevcut roster name/template label. |
| 34.03 | Karakter yaşı | Yaş kaydı yok. |
| 34.04 | Karakter kökeni | Köken kaydı yok. |
| 34.05 | Karakter kültürü | Kültür kaydı yok. |
| 34.06 | Karakter dini | Din kaydı yok. |
| 34.07 | Karakter mezhebi | Mezhep kaydı yok. |
| 34.08 | Karakter geçmişi | Geçmiş kaydı yok; mevcut roster ek alanları korunur. |
| 34.09 | Karakter unvanı | Unvan sistemi yok. |
| 34.10 | Registered Person | Registered Person ayrı tasarım; gerçek registry yok. |
| 34.11 | Generated Person | Generated Person ayrı tasarım; recruit offer bunun yerine geçmez. |
| 34.12 | Named Character | Named Character ayrı tasarım; roster name kalıcı kişi değildir. |
| 34.13 | Karakter oluşturulması | Mevcut hireUnit, yeni kişi motoru yok. |
| 34.14 | Karakterin kalıcı hâle gelmesi | Roster id ve mevcut alanların korunması; save ayrı. |
| 34.15 | Karakter geçmişinin korunması | Mevcut roster normalizasyonunda ek kayıtlar korunur, save geçmişi yok. |
| 34.16 | Karakterin dünyadaki mevcut konumu | Party konumu mevcut, bireysel kişi konumu yok. |

## Uygulama
ensureRosterModel mevcut ek alanları spread ile korur, mevcut normalizasyon alanları değişmez. hireUnit aynı uid mevcutsa ve para yetersizse mutation öncesi ret. Teklif kimliği gerçek kişi sicili değildir; aynı seed teklifinin yeniden açılması, mevcut duplicate roster ve missing id repair, save alanları ayrıca açık. Yeni karakter, yaş, kültür/din veya geçmiş üretilmedi.

## İkinci geçiş / kabul
Exact 530eee38b12409debb960ef167ee8ab6fa292fa3: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46418286666), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46418286735) completed/success. Reflection ve 01–16 tekrar: mevcut teknik düzeltme ve test kanıtları kabul; doğal akışlar ve gerçek ekonomik ağ/kişi sicili doğrulanmadı. DONE yalnız mevcut teknik kapsam.
