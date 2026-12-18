# WEBAHMET AI

PC ve mobil tarayıcılar için ilk PWA arayüzü.

## Şu an çalışanlar
- Türkçe arayüz ve mobil uyumlu PWA kabuğu
- Kullanıcı mikrofon izni verdiğinde tarayıcı Speech Recognition ile "WebAhmet" uyandırma kelimesi algılama
- Temel yerel yanıtlar (selam, saat, tarih, yardım)
- Sesli yanıt (Speech Synthesis)
- PWA servis çalışanı ile temel çevrimdışı arayüz önbelleği

## Önemli sınırlar
Bu ilk sürüm gerçek bir genel amaçlı LLM asistanı değildir. Gelişmiş akıl yürütme, bilgisayarda/telefonda işlem yapma ve cihazlar arası görev senkronizasyonu henüz bağlı değildir. Bunlar için API anahtarlarını tarayıcıya koymayan, kimlik doğrulamalı güvenli bir sunucu gerekir.

Tarayıcı mikrofon erişimi kullanıcı izni ve görünür/aktif sayfa gerektirir. Mobil tarayıcılar arka planda dinlemeyi durdurabilir. Gerçek sürekli uyandırma için Windows masaüstü yardımcı uygulaması ve Android'de kullanıcı tarafından başlatılan, görünür bildirimli foreground service gerekir. iOS arka plan mikrofon erişimi daha kısıtlıdır.

## Güvenlik
- Mikrofon varsayılan olarak kapalıdır; kullanıcı başlatır ve istediğinde durdurur.
- Gizli dinleme yoktur.
- Cihaz kontrolü, dosya silme, gönderim veya satın alma gibi sonuç doğuran işlemler için ayrıca onay ve izin sistemi kurulmalıdır.
- Üretim sürümünde API anahtarları yalnızca sunucu tarafında saklanmalıdır.

## Yayın
GitHub Pages etkinleştirildiğinde `/ai/` yolu üzerinden açılabilir. PWA kurulumu için HTTPS gerekir.
