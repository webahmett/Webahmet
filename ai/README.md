# NOVA — ücretsiz kişisel asistan

Bu sürümde ücretli API, abonelik veya kredi kartı gerektiren bir servis kullanılmaz.

## Ücretsiz özellikler
- Mobil ve masaüstüne uyumlu arayüz ve PWA
- Kullanıcı başlattığında Türkçe ses tanıma (tarayıcı desteğine bağlı)
- Cihazda bulunan Türkçe metin-okuma sesleri; uygun sesler arayüzden seçilebilir
- Yerel yapay zekâ bağlantısı: Ollama üzerinden, model bilgisayarda çalışır
- Mesaj taslağı oluşturma; otomatik gönderim yapmaz

## İlk kurulum
1. Bilgisayara Node.js 20 veya üzeri ve Ollama kur.
2. Ollama üzerinden ücretsiz bir model indir. Örnek: `ollama run llama3.2:3b` (model boyutu bilgisayarın belleğine göre seçilmelidir).
3. `ai` klasöründe `npm start` komutunu çalıştır.
4. Terminalde gösterilen yerel adresi aç. İlk açılışta modelin indirilmesi internet ve disk alanı gerektirir; model indikten sonra yerel kullanım mümkündür.

## Dürüst sınırlar
- GitHub Pages tek başına yapay zekâ modeli çalıştırmaz. Sohbet için bilgisayarda Ollama ve NOVA sunucusu açık olmalıdır.
- Bu web sürümünde sürekli arka plan uyandırma garantisi yoktur. Mikrofon yalnızca kullanıcı başlatınca açılır; tarayıcı ve işletim sistemi dinlemeyi durdurabilir.
- Tarayıcıdaki sesler cihazdan cihaza değişir; özel Jarvis sesi garantisi yoktur.
- Web araması mevcut sunucu sürümünde ek bir arama API anahtarı gerektirdiğinden sıfır maliyetli temel sürümün parçası değildir.
- ChatGPT ve Gemini API seçenekleri arayüzden kaldırılmıştır; böylece yanlışlıkla ücretli API çağrısı yapılmaz.
- NOVA henüz TV, çamaşır makinesi veya bilgisayar üzerinde serbestçe işlem yapmaz. Cihaz entegrasyonları ayrıca, güvenli izinlerle eklenmelidir.

## Gizlilik ve güvenlik
- Mikrofon varsayılan olarak kapalıdır.
- Gizli dinleme yoktur; kullanıcı istediği an durdurabilir.
- API anahtarı gerekmez.
- Dosya silme, mesaj gönderme veya satın alma gibi sonuç doğuran işlemler açık onay olmadan yapılmamalıdır.
