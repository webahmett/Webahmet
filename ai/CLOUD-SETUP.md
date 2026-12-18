# NOVA Cloud — Cloudflare Workers + Gemini

NOVA arayüzü GitHub Pages'te kalır. Gemini bağlantısı Cloudflare Workers üzerinde çalışır; Gemini API anahtarı tarayıcıya veya GitHub deposuna konmaz.

## Tek tıkla dağıtım

Bilgisayara Node.js kurmadan, depodaki `ai` klasörünü Cloudflare'a aktarmak için şu bağlantıyı kullan:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/webahmett/Webahmet/tree/main/ai)

Cloudflare hesabına giriş yapman ve GitHub erişimini onaylaman istenir. Proje ayarlarında Worker adını `nova-cloud-api` olarak bırak; kaynak dizin `ai` olmalı. Dağıtımı tamamladıktan sonra aşağıdaki gizli anahtarları ekle.

## Cloudflare üzerinden kurulum (bilgisayara Node.js kurmadan)

Tek tık bağlantısı açılmazsa alternatif yol:

1. Cloudflare hesabına giriş yap: https://dash.cloudflare.com/
2. **Workers & Pages** → **Create** → **Create Worker** seç.
3. Worker adını `nova-cloud-api` yap. İlk dağıtımı oluştur.
4. Worker ekranında **Edit code** seç. Depodaki `ai/worker.js` dosyasının tamamını editöre yapıştırıp **Deploy** et.
5. Worker → **Settings** → **Variables and Secrets** bölümüne gir ve aşağıdaki iki değeri **Secret** olarak ekle:
   - `GEMINI_API_KEY`: Google AI Studio'da oluşturduğun Gemini anahtarı.
   - `NOVA_ACCESS_CODE`: Yalnızca senin bildiğin, uzun ve tahmin edilmesi zor bir erişim kodu. Gemini anahtarıyla aynı olmasın.
6. Kaydet. Worker adresin genellikle `https://nova-cloud-api.<hesap-adı>.workers.dev` biçiminde olur.
7. NOVA'yı aç: https://webahmett.github.io/Webahmet-site/ai/
8. **Asistan** → **Bilgisayar bağlantısı** bölümünü aç. Worker adresini ve `NOVA_ACCESS_CODE` için belirlediğin erişim kodunu girip **Buluta bağlan** de.
9. Sohbete kısa bir mesaj gönder. Yanıt gelirse Gemini bağlantısı çalışıyor.

## İsteğe bağlı entegrasyon secret'ları

- `BRAVE_SEARCH_API_KEY`: Web araması özelliğini etkinleştirir. Ek bir servis anahtarı ve kendi kullanım koşulları vardır; eklenmezse Web ara düğmesi açıklayıcı hata verir.
- `SMARTTHINGS_TOKEN`: Daha sonra SmartThings API bağlantısını etkinleştirmek için. Eklenmeden cihazların bağlı olduğu iddia edilmez.

## Güvenlik

- Gemini anahtarını **NOVA arayüzüne, GitHub'a veya sohbet mesajına yazma**. Yalnızca Cloudflare'de Secret olarak sakla.
- Erişim kodunu kimseyle paylaşma. Bu kişisel kullanım için basit bir ortak erişim kodudur; çok kullanıcılı hesap sistemi veya güçlü kullanıcı kimliği doğrulaması değildir.
- Worker yalnızca NOVA'nın GitHub Pages origin'inden ve yerel geliştirme origin'lerinden gelen tarayıcı isteklerine CORS izni verir. CORS tek başına kimlik doğrulama değildir; erişim kodu da gereklidir.
- API anahtarı veya erişim kodu yanlışlıkla açığa çıkarsa Cloudflare/Google panellerinden değiştir.
- Ücretli plan veya faturalandırmayı etkinleştirme. Cloudflare Workers Free günlük kota sunar; Gemini ücretsiz kotası model, ülke ve hesap uygunluğuna bağlıdır. Kotalar sınırsız değildir.

## Teknik notlar

- Gemini çağrısı Google'ın güncel Interactions API REST uç noktasını kullanır: `/v1beta/interactions`.
- Varsayılan model `gemini-3.5-flash-lite` olarak ayarlanmıştır. Gerekirse Cloudflare Worker secret/variable `GEMINI_MODEL` ile değiştirilebilir.
- Bu sürüm konuşmayı tarayıcı SpeechRecognition → bulut Gemini → cihaz SpeechSynthesis zinciriyle yapar. Gemini Live çift yönlü ses akışı henüz uygulanmış değildir.
- Worker kodu `wrangler.toml` ile Wrangler üzerinden de dağıtılabilir. Secret'ları komut satırına veya repoya yazma.
- Sağlık verileri, akıllı ev cihazları, PC kontrolü ve tarayıcıdaki muhasebe verileri otomatik olarak buluta senkronize edilmez.
