# NOVA — Kurulum

NOVA'nın önerilen çalışma biçimi artık **bulut tabanlıdır**. Bilgisayarında Node.js veya yerel sunucu çalıştırman gerekmez.

## Bulut kurulumu
Ayrıntılı Cloudflare Workers + Gemini kurulumu için **[CLOUD-SETUP.md](./CLOUD-SETUP.md)** dosyasını izle.

- Arayüz: GitHub Pages
- Bulut API: Cloudflare Workers
- Yapay zekâ: Google Gemini Interactions API
- Gizli anahtar: yalnızca Cloudflare Worker Secret
- Varsayılan model: `gemini-3.5-flash-lite`

## Ses
Bu sürüm tarayıcıdaki Türkçe SpeechRecognition → bulut Gemini → cihazın SpeechSynthesis zincirini kullanır. Bu, Gemini Live çift yönlü ses akışı değildir. Mikrofonu kullanıcı başlatır; arka planda sürekli dinleme garanti edilmez.

## Önemli
- Gemini API anahtarını GitHub'a, HTML dosyasına veya sohbet mesajına yazma.
- Ücretli plan/faturalandırma açma. Ücretsiz kotalar sınırlıdır ve hesap/model uygunluğuna göre değişir.
- Sağlık, SmartThings, Google Home ve PC kontrolü için ayrı entegrasyon ve izinler gerekir. Bağlanmayan cihazların canlı verisi gösterilmez.
