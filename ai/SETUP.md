# NOVA — Gemini ile sesli asistan

## Amaç
NOVA'nın mevcut mavi/neon arayüzü korunur. Yapay zekâ yanıtlarını Google Gemini üretir. Sesli kullanım şu an tarayıcının Türkçe konuşma tanıma (SpeechRecognition) ve cihazın Türkçe seslendirme (SpeechSynthesis) özellikleriyle çalışır. Bu, Gemini Live'ın çift yönlü doğal ses akışı değildir; ilk aşamada daha kolay kurulabilen ses-metin-Gemini-metin-ses zinciridir.

## Gerekenler
- Windows 10/11 veya uyumlu bir Node.js ortamı
- Node.js 20 veya üstü: https://nodejs.org/
- Google AI Studio'dan Gemini API anahtarı: https://aistudio.google.com/app/apikey

## Güvenli kurulum
1. Bu `ai` klasörünü bilgisayarına indir.
2. Gemini API anahtarını yalnızca kendi bilgisayarındaki ortam değişkenine ekle. Anahtarı HTML'e, GitHub'a, ekran görüntüsüne veya sohbet mesajına koyma.
3. Windows'ta Başlat menüsünden **Ortam değişkenlerini düzenle** ekranını açıp kullanıcı değişkeni olarak `GEMINI_API_KEY` oluştur. Değer alanına kendi anahtarını gir. İstersen model değişkeni `GEMINI_MODEL` olarak `gemini-3.5-flash-lite` bırakılabilir.
4. Yeni bir Komut İstemi aç, NOVA'nın `ai` klasörüne geç ve `start-windows.bat` dosyasını çalıştır.
5. Sunucu açıldığında ekranda gösterilen NOVA eşleştirme kodunu arayüzdeki bilgisayar bağlantısı bölümüne gir.
6. Sunucu adresini aynı bilgisayarda aç: http://127.0.0.1:8787

## Ücret ve kota
Gemini API'nin ücretsiz kullanım kotası model, ülke, hesap ve güncel Google koşullarına bağlıdır; ücretsiz kullanımın her zaman sınırsız veya garantili olduğunu varsayma. AI Studio'da kullanım ve limitleri kontrol et. Ücretli kullanım istemiyorsan faturalandırmayı etkinleştirme. Kota dolarsa NOVA hata gösterebilir.

## Sesli kullanım
- Mikrofon yalnızca kullanıcı **Dinlemeyi başlat** düğmesine bastığında açılır.
- Tarayıcı Türkçe konuşmayı metne çevirir; metin Gemini'ye gönderilir; yanıt cihazın Türkçe TTS sesiyle okunur.
- Türkçe ses yoksa Android'in Metin okuma ayarlarından Türkçe ses paketini yükle.
- Arka planda sürekli dinleme garanti edilmez; kullanıcı istediğinde dinlemeyi durdurabilir.
- Gerçek Gemini Live API ile kesintisiz çift yönlü sesli konuşma ayrı bir sonraki geliştirmedir; bu sürümde etkin değildir.

## Güvenlik ve sınırlar
- API anahtarı yalnızca sunucuda ortam değişkeni olarak saklanır; tarayıcıya veya GitHub'a gönderilmez.
- GitHub Pages tek başına Node.js sunucusu çalıştırmaz. Bu nedenle yalnızca GitHub Pages adresini açmak Gemini bağlantısını etkinleştirmez.
- Telefonun dışarıdan kullanımı için internete açık, HTTPS ve kimlik doğrulamalı bir sunucu gerekir. Yerel sunucuyu doğrudan internete açma.
- Akıllı ev ve sağlık özellikleri ayrıca bağlanmalı; bağlantı kurulmadan gerçek cihaz/sağlık verisi varmış gibi gösterilmez.
- Gerçek mesaj gönderme, dosya silme veya cihaz komutu gibi dış etkili işlemler ayrıca kullanıcı onayı gerektirir.

## İlgili bağlantılar
- Gemini API anahtarı: https://aistudio.google.com/app/apikey
- Gemini API belgeleri: https://ai.google.dev/gemini-api/docs
- Kullanım ve kota: https://aistudio.google.com/rate-limit
