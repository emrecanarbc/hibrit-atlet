# Hibrit Atlet: iPhone ana ekran uygulaması

Bu klasör yayına hazır uygulamadır. İçindeki her şey (sayfa, yazı tipleri, simgeler, `sw.js`) birlikte bir web adresine konur. İlk açılıştan sonra internet olmadan çalışır. Kayıtlar yalnız telefonunda durur, sunucuya hiçbir şey gitmez.

## 1. Kayıtlarını yedekle (Claude'daki sürümden)
1. Claude'da Hibrit Atlet'i aç, Bugün ekranının en altındaki **Verilerini yedekle ya da taşı** düğmesine dokun.
2. **Yedek dosyası al** de. iPhone'da paylaşım ekranı açılırsa **Dosyalar'a Kaydet**'i seç.
3. Dosya inmezse **Metin olarak göster** → **Kopyala** ile metni Notlar'a yapıştır.

## 2. Klasörü bir adrese koy (bir kez)
Seçeneklerden birini seç:
- **GitHub Pages (ücretsiz):** depo herkese açık olur. Kod görünür, kayıtların görünmez.
- **GitHub Pages, gizli depo:** GitHub Pro gerekir (ücretli).
- **Cloudflare Pages ya da Netlify (ücretsiz hesap):** bu klasörü sürükleyip bırakırsın, kod bir depoda durmaz. Adres yine internete açıktır ama içinde kişisel veri yoktur.

## 3. iPhone'a kur
1. Adresi **Safari**'de aç (Chrome'da çalışmaz).
2. Paylaş düğmesi → **Ana Ekrana Ekle** → **Ekle**.
3. Ana ekrandaki Hibrit Atlet simgesinden aç. Tam ekran açılır.

## 4. Kayıtlarını içeri al
1. Uygulama ilk açılışta başlangıç ekranını gösterir. Altındaki **Başka cihazdan mı geliyorsun?** kartında **Yedek dosyası seç** de ve Dosyalar'daki yedeği seç (ya da **Metni yapıştır**).
2. Özeti kontrol edip **Yedeği yükle** de.

## Bilmen gerekenler
- Ana ekran uygulamasının hafızası Safari'den ayrıdır. Uygulamayı ana ekrandan silersen kayıtlar da silinir. Ara ara **Yedek dosyası al** ile yedek almanı öneririm.
- Uygulamayı güncellediğimde yeni dosyaları aynı adrese koyman yeter. Uygulamayı açtıktan sonra kapatıp yeniden açınca yeni sürüm gelir, kayıtların kalır.

## Yeniden üretmek
`python3 araclar/pwa_build.py index.html pwa` ana `index.html`'den bu klasördeki `index.html`, `sw.js` ve `manifest.webmanifest` dosyalarını yeniden yazar.
