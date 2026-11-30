# 63 — Moral, disiplin ve yorgunluk
2026-11-30 · IN_PROGRESS · başlangıç ff5decec2e38e3238afa66da6c4819e3ddf24a0a. AI THINKING CORE v1.0 çalışma anayasası, MASTER, PRIOR-STAGE-INDEX ve PRIOR-247-CROSSWALK; AGENTS.md, 2D asset sözleşmesi, FOC-Visual-Sandbox/README_CURRENT, mevcut EconomyManager/AccountingUI ve testler esas. Kök web; Unity/ayrı 3D dalı ve nihai atlas değişmez. Kullanıcı onaylanmamış kapsam maddeleri nihai karar değildir.

## İlk geçiş 01–16
01 gerçek moral değişimi ve hesaplanan ceza ayrımı; 02 günlük aşamalar ve eksik değer; 03 mevcut ekonomi ve KISS 08/16/19; 04 mevcut rapor snapshot; 05 yeni davranış yerine gözlenen fark; 06 sınırlama nedeniyle teorik ve gerçek fark ayrışabiliyor; 07 oyun dengesi ve kayıt doğruluğu; 08 doğal kullanıcı ölçümü yok; 09 gerçek neden bilgisi; 10 kısa kayıt satırı; 11 mevcut muhasebe ekranı; 12 yeni savaş mekaniği yok; 13 mevcut gözlemler; 14 finite ve null; 15 unit fixture; 16 raporla sınırlı.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 63.01 | Ordu morali | Mevcut party moral kaydı; rapor kaynak ayrımı. |
| 63.02 | Birlik morali | Mevcut ayrı oyun birlik kayıtları; bu tur değiştirilmedi. |
| 63.03 | Bireysel moral değerlendirmesi | Mevcut bireysel oyun moral kaydı; bu tur değiştirilmedi. |
| 63.04 | Moral değişim nedenleri | Günlük muhasebede gerçekleşen maaş, erzak, kamp ve negatif bakiye değişimleri ayrı kaydedilir. |
| 63.05 | Kampanya morali | Mevcut kampanya moral değerleri ve katsayılar korunur. |
| 63.06 | Savaş morali | Mevcut savaş sistemi değişmez; ayrı 3D kayıtları korunur. |
| 63.07 | Askerî disiplin | Kalıcı disiplin sicili yok. |
| 63.08 | Emirlere uyum | Mevcut oyun davranışı değiştirilmedi. |
| 63.09 | Formasyon disiplininin korunması | Mevcut oyun davranışı değiştirilmedi. |
| 63.10 | Fiziksel yorgunluk | Kalıcı kişisel yorgunluk sicili doğrulanmadı. |
| 63.11 | Seyahat yorgunluğu | Mevcut kampanya hareketi değişmedi. |
| 63.12 | Savaş yorgunluğu | Mevcut oyun yorgunluk davranışı değiştirilmedi. |
| 63.13 | Dinlenme ile toparlanma | Mevcut kamp ve iyileşme korunur; gözlenen kamp moral farkı raporlanır. |
| 63.14 | Muharebeye hazır olma | Ayrı hazır olma sicili yok. |
| 63.15 | Moral bozulması | Mevcut oyun davranışı korunur. |
| 63.16 | Birliğin dağılması | Mevcut oyun davranışı korunur. |
| 63.17 | Yeniden toparlanma | Mevcut oyun davranışı korunur. |

## Uygulama ve kabul
EconomyManager mevcut günlük aşamaların öncesi/sonrası gerçek moral farkını moraleChanges içine kaydeder; AccountingUI kaydedilen farkları gösterir, eski kayıtlar için detay uydurmaz. Toplam gün farkı tüm nedenlerin eksiksiz ayrıştırılması olarak sunulmaz. Mevcut moral kuralları ve oyun davranışları değişmedi. Mevcut düşük moralde ücret koşulundaki alt sınırın yukarı doğru değişim yapabildiği gözlendi; bu tur denge değiştirilmedi, kayıtta gerçek fark gösterilir. SaveManager mevcut lastAccounting snapshot korunur, ayrı save roundtrip ve doğal arayüz QA açık.

Rollback: ilgili EconomyManager/AccountingUI ve unit test değişiklikleri revert. Reflection exact CI sonrası.

## Takip düzeltmesi
5881f333d777ec6669ff259c64f4377525ccf3a1: maaş ve erzak bildirimleri gözlenen moral farkını kullanır; sonlu fark kontrolü ve düşük moral regresyonu eklendi. Mevcut kural değişmedi; exact CI doğrulanmadı.
