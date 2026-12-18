# WEBAHMET AI - PC yerel yapay zekâ kurulumu

## Gerekenler
- Windows 10/11
- Node.js 20 veya üstü: https://nodejs.org/
- Ollama: https://ollama.com/download
- Model için yeterli boş disk alanı ve RAM (llama3.2:3b)

## Başlatma
1. Bu `ai` klasörünü bilgisayarına indir.
2. Node.js ve Ollama'yı kur.
3. `start-windows.bat` dosyasına çift tıkla.
4. İlk çalıştırmada Ollama modeli indirir; internet hızına göre zaman alabilir.
5. Konsolda gösterilen eşleştirme kodunu asistan ekranındaki kutuya yaz.
6. Tarayıcıda http://127.0.0.1:8787 adresini aç.

## Mobil
Bu sürümde AI motoru PC'de çalışır. Telefonla güvenli uzaktan bağlantı için HTTPS ve cihaz eşleştirmeli bir ağ geçidi sonraki aşamadır. Aynı Wi-Fi üzerinden düz HTTP kullanmak, özellikle telefonda mikrofon ve güvenli bağlam gereksinimleri nedeniyle her tarayıcıda çalışmaz. Sunucuyu internete doğrudan açmayın.

## Şimdiki kapsam
- Yerel Ollama modeliyle özel sohbet
- Rastgele üretilen oturum eşleştirme kodu
- API anahtarı tarayıcıya yazılmaz; yerel model bilgisayarda çalışır
- Şu anda bilgisayar kontrolü, ekran görüntüsü, dosya erişimi veya mobil cihaz kontrolü etkin değildir.
- Cihaz işlemleri daha sonra ayrı izinler ve her riskli eylem için onay ile eklenecektir.

## Gizlilik
Sohbet metni bu bilgisayardaki Ollama servisine gönderilir. Ollama modelini indirirken internet kullanılır. Eşleştirme kodunu kimseyle paylaşmayın.
