# 51 — Elçiler, ulaklar ve haberleşme
2026-11-30 · BLOCKED · başlangıç 99166dd1ddd155166a11535ca2dedfc50170ba7e. MASTER, önceki 16/30/34/44/50 aşamaları, encounter-defs, AccountingUI, EconomyManager, faction-wars, world-hud-model ve mevcut fixture kaynakları esas. Kök web; Unity/3D ve nihai coğrafya değişmez. Öneriler kullanıcı onayı veya gerçek uygulama değildir.

## İlk geçiş 01–16
01 karşılaşma ve haberleşme ayrımı; 02 kaynak/alıcı/mesaj/teslim; 03 34/44/50; 04 mevcut messenger encounter sadece sunum; 05 ayrı mesaj kaydı önerisi; 06 kalıcı mesaj ve görev yok; 07 gecikme ile bilgi doğruluğu ayrımı; 08 kullanıcı deneyimi açık; 09 gerçek teslim; 10 gün ve kaynak; 11 sade durum; 12 yeni mimari bağlanmaz; 13 tek mesaj kimliği; 14 duplicate/eksik alıcı; 15 eski save; 16 bloke.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 51.01 | Elçi seçimi | 34 gerçek kişi sicili gerekli; mevcut haberci encounter elçi seçimi değildir. |
| 51.02 | Elçi atama | 44 görev ataması gerekli. |
| 51.03 | Elçinin yetkileri | 44 açık yetki kapsamı; rol adı tek başına izin değildir. |
| 51.04 | Elçinin görevi | Öneri: kayıtlı görev ve hedef; onay bekler. |
| 51.05 | Mesaj oluşturma | Öneri: ayrı mesaj kimliği, içerik ve kaynak olay kaydı. |
| 51.06 | Mesajın kaynağı | Öneri: gerçek gönderici kimliği ve gönderilme zamanı. |
| 51.07 | Mesajın alıcısı | Öneri: gerçek alıcı kimliği ve hedef konum kaydı. |
| 51.08 | Mesajın gönderilmesi | Öneri: gönderim durum değişimi; henüz uygulanmadı. |
| 51.09 | Elçinin seyahati | Mevcut geçici world party hareketi kişisel elçi seyahati değildir. |
| 51.10 | Ulağın seyahati | Mevcut MESSENGER karşılaşması; kalıcı ulak görevi yok. |
| 51.11 | Mesajın ulaşması | Öneri: ulaşma olayı, gerçek oyun günü; anlık teslim varsayılmaz. |
| 51.12 | Mesajın teslim edilmesi | Öneri: teslim alan kişi ve kayıtlı mesaj durum değişimi. |
| 51.13 | Mesajlara cevap verilmesi | Öneri: yanıt ayrı mesaj, önceki mesaja referans. |
| 51.14 | Haberleşme gecikmesi | Öneri: gönderim ve teslim zamanı ayrımı; mevcut harita seyahati yeterli değil. |
| 51.15 | Görevin tamamlanması | Öneri: görev sonucuyla teslim kaydı ayrı, 44 görev kapama. |

## Uygulama ve kabul
Tasarım önerisi; gerçek kişi/görev sicili ve iletişim sözleşmesi gerekli. Mevcut MESSENGER encounter korunur. Kabul: mesaj oluşturma, teslim, yanıt, zaman ve save roundtrip; henüz kod veya gerçek test yok.

Gerçek uygulama ve test yok; ikinci geçiş açık.
