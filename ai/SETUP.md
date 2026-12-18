# WEBAHMET AI - PC yerel yapay zekâ kurulumu

## Gerekenler
- Windows 10/11
- Node.js 20 veya üstü: https://nodejs.org/
- Ollama: https://ollama.com/download
- Yerel model için yeterli RAM ve disk alanı (varsayılan llama3.2:3b)

## Başlatma
1. Bu `ai` klasörünü bilgisayarına indir.
2. Node.js ve Ollama'yı kur.
3. `start-windows.bat` dosyasına çift tıkla.
4. İlk çalıştırmada model indirilir.
5. Konsolda gösterilen eşleştirme kodunu arayüzdeki kutuya gir.
6. http://127.0.0.1:8787 adresini aç.

## Çoklu yapay zekâ sağlayıcıları
Arayüzde WEBAHMET AI (yerel), ChatGPT API ve Gemini API seçilebilir.
- ChatGPT için OpenAI API anahtarı gerekir: https://platform.openai.com/api-keys
- Gemini için Google AI Studio API anahtarı gerekir: https://aistudio.google.com/app/apikey
- Web araması için Brave Search API anahtarı gerekir: https://brave.com/search/api/

Anahtarları HTML'e, GitHub'a veya tarayıcıya koymayın. Windows'ta sunucuyu başlatmadan önce aynı Komut İstemi penceresinde örneğin:
```bat
set OPENAI_API_KEY=anahtariniz
set GEMINI_API_KEY=anahtariniz
set BRAVE_SEARCH_API_KEY=anahtariniz
npm start
```
API kullanımı sağlayıcıların ücretlendirme ve hesap koşullarına tabidir. Anahtarları kimseyle paylaşmayın. API anahtarınız yoksa ilgili sağlayıcı seçeneği hata mesajı verir; yerel Ollama sohbeti çalışmaya devam eder.

## Özellikler ve sınırlar
- Yerel Ollama sohbeti, ChatGPT API, Gemini API, Brave web araması.
- Mesaj taslağı oluşturma (otomatik gönderim yapmaz).
- Eşleştirme kodu ile API koruması.
- Sohbet metni seçilen sağlayıcıya gönderilir; ChatGPT/Gemini kullanıldığında ilgili sağlayıcının hizmet koşulları ve veri politikaları geçerlidir.
- Şu anda WhatsApp/Instagram/e-posta hesabına bağlanıp mesaj gönderme, PC'de fare/klavye kontrolü, ekran görüntüsü, dosya erişimi ve cihazlar arası güvenli uzaktan erişim etkin değildir.
- Mobilde tam uzaktan kullanım için HTTPS ve güvenli kimlik doğrulamalı bir ağ geçidi gerekir. Yerel sunucuyu internete doğrudan açmayın.
- Mikrofon dinlemesi tarayıcı izinlerine bağlıdır; arka planda sürekli dinleme garanti edilmez.

## Gizlilik ve güvenlik
- Mikrofon kullanıcı başlatmadan açılmaz.
- API anahtarları yalnızca yerel sunucuda ortam değişkeni olarak tutulmalıdır.
- Gerçek mesaj gönderimi, dosya silme, ödeme veya başka dış etkili işlemler ileride ayrıca kullanıcı onayıyla yapılmalıdır.


## SmartThings bağlantısı (ilk test - salt okunur)

NOVA sunucusu SmartThings cihaz listesini ve seçilen cihazın durumunu güvenli şekilde sunucu üzerinden okuyabilir. Bu ilk aşama cihaz komutu göndermez.

1. SmartThings hesabında kişisel erişim anahtarı oluşturun: https://account.smartthings.com/tokens
2. Yalnızca gerekli olan `r:devices` (cihazları okuma) iznini seçin. Anahtar 24 saat geçerlidir; süresi dolunca yenilenmesi gerekir.
3. Anahtarı sohbet mesajına, HTML dosyasına veya GitHub deposuna yazmayın.
4. Windows Komut İstemi'nde sunucuyu başlatmadan önce aynı pencerede şunu tanımlayın:
```bat
set SMARTTHINGS_TOKEN=BURAYA_KENDI_ANAHTARINIZ
npm start
``
5. Sunucu çalışırken NOVA'nın yerel API'si `POST /api/smartthings/devices` ile cihaz listesini, `POST /api/smartthings/status` ve `{"deviceId":"..."}` gövdesiyle cihaz durumunu okuyabilir. Her iki istek de mevcut NOVA eşleştirme başlığını (`x-webahmet-token`) gerektirir.

**Önemli:** GitHub Pages tek başına Node.js sunucusu çalıştırmaz. Bu bağlantı kodu şu anda yalnızca NOVA'nın Node.js sunucusu çalışırken kullanılabilir. Telefonda GitHub Pages üzerinden uzaktan erişim için ayrıca HTTPS kullanan güvenli bir sunucu dağıtımı gerekir. Kalıcı OAuth bağlantısı için SmartThings API Access App ve Developer/Business planı gereklilikleri vardır; bu nedenle ücretsiz test anahtarı yalnızca geçici deneme içindir.
