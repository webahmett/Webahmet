# NOVA - Kişisel asistan yol haritası

Bu belge, WEBAHMET AI prototipinin NOVA adlı ev ve cihaz asistanına dönüşüm planıdır.

## Kullanıcının mevcut ortamı
- Ana bilgisayar: dizüstü bilgisayar (Windows kurulumu varsayılıyor; işletim sistemi doğrulanmalı).
- Akıllı ev: birden fazla marka; cihazların marka/modeli ve kullandıkları uygulamalar henüz envanterlenmedi.
- Kullanım: telefon + dizüstü bilgisayar. Akıllı saat zorunlu değil.
- Öncelik: odadan sesle çağırma, bilgisayar kontrolü, uyumlu akıllı ev cihazlarını tek arayüzden yönetme, uyku/dinlenme hatırlatmaları.

## Önerilen mimari
1. **NOVA arayüzü:** Mevcut `index.html` sesli arayüzü; uyandırma kelimesi NOVA. Şu an tarayıcı tabanlıdır ve kullanıcı mikrofonu başlatmalıdır.
2. **Home Assistant:** Farklı markaları tek yerde toplamak için ev otomasyon merkezi. Önce cihazların yerel veya bulut entegrasyonları tek tek doğrulanır.
3. **NOVA PC Agent:** Dizüstünde yalnızca açıkça izin verilen bilgisayar işlemlerini yapacak yerel yardımcı servis. İlk kapsam: bilgisayar durumunu gösterme, uygulama/URL açma, ses ve uyku komutları. Her riskli/dış etkili işlemde onay istenir.
4. **Mobil erişim:** Telefon arayüzü güvenli kimlik doğrulamayla Home Assistant ve NOVA'ya bağlanır. Yerel sunucu internete doğrudan açılmaz.
5. **Rutin ve dinlenme:** Kullanıcının kendisinin belirlediği uyku/uyanma saatleri ve isteğe bağlı etkinlik verileriyle nazik hatırlatmalar. Tıbbi teşhis veya kesin yorgunluk tespiti yapılmaz. Saat takmak zorunlu değildir.

## Dizüstü bilgisayar ve sürekli çalışma
- Dizüstünün prize bağlı olması tek başına yeterli değildir; uykuya geçerse üzerinde çalışan Home Assistant ve NOVA servisleri durabilir.
- İlk deneme için Home Assistant OS sanal makinesi düşünülebilir; bu yöntem dizüstünün açık ve uyanık kalmasını gerektirir.
- Uzun vadede 7/24 akıllı ev otomasyonu için ayrı, düşük güç tüketimli bir merkez daha güvenilirdir.
- Bilgisayarı tamamen kapalıyken açma, modelin BIOS/UEFI ve ağ kartı Wake-on-LAN desteğine bağlıdır. Dizüstülerde Wi-Fi üzerinden kapalı durumdan uyandırma genellikle garanti değildir. Uyku modundan uyandırma daha gerçekçi bir ilk hedeftir.
- Home Assistant Wake-on-LAN yalnızca uyumlu bilgisayara uyandırma paketi gönderebilir; bilgisayarın gerçekten açıldığını tek başına doğrulamaz.

## Aşamalar
### Aşama 1 - Temel kurulum ve envanter
- Windows sürümünü ve dizüstü modelini doğrula.
- Evdeki cihazların marka/modelini ve kontrol uygulamalarını listele.
- Home Assistant'ın dizüstünde sanal makine olarak çalıştırılmasının uygunluğunu değerlendir.
- Mevcut NOVA sunucusunu yerel ağ güvenliği açısından düzenle.

### Aşama 2 - Akıllı ev
- Home Assistant'a ilk cihazı ekle.
- Her cihaz için aç/kapat ve durum bilgisini doğrula.
- Oda ve sahneleri oluştur.
- NOVA'dan Home Assistant'a erişimi yalnızca sunucu tarafında saklanan erişim bilgileriyle kur; token veya parolaları tarayıcıya/GitHub'a koyma.

### Aşama 3 - Bilgisayar
- NOVA PC Agent'ı Windows başlangıcında kullanıcı oturumu açıldıktan sonra çalışacak şekilde kur.
- Önce durum/uyandırma/uyku ve uygulama açma gibi dar kapsamlı izinli eylemler.
- Kapatma, yeniden başlatma veya dosya değişikliği gibi eylemlerden önce açık onay.

### Aşama 4 - Telefon ve ses
- Mobil tarayıcı/PWA arayüzünü güvenli bağlantı üzerinden kullan.
- Arka planda sürekli mikrofon dinlemenin tarayıcıda garanti olmadığını kabul et; görünür ve kullanıcı tarafından etkinleştirilen dinleme kullan.
- İleride native mobil uygulama veya ev içi ses terminali değerlendirilir.

### Aşama 5 - Günlük düzen
- Kullanıcı tarafından belirlenen uyku/uyanma planı.
- İsteğe bağlı mola ve yatma vakti hatırlatmaları.
- İstenirse telefonun izin verilen sağlık/aktivite özetlerinden yararlanma; veri paylaşımı açık rızayla ve minimum düzeyde.

## Henüz doğrulanmayanlar
- Dizüstü bilgisayarın marka/modeli, BIOS Wake-on-LAN desteği ve işletim sistemi.
- Akıllı ev cihazlarının marka/model ve uygulama listesi.
- Home Assistant kurulumu ve cihaz bağlantıları.
- NOVA PC Agent, gerçek cihaz komutları, güvenli telefon-PC uzaktan erişimi.
- API anahtarları ve sesli asistanın arka plan çalışma desteği.

## Güvenlik ilkeleri
- Mikrofon dinlemesi açıkça görünür ve durdurulabilir olmalı.
- Ev cihazlarının ve bilgisayarın uzaktan kontrolü kimlik doğrulamalı olmalı.
- Ev ağına gelişigüzel port açılmamalı.
- Mesaj gönderme, satın alma, dosya silme, kapatma ve benzeri dış etkili işlemler kullanıcı onayı olmadan yapılmamalı.
- API anahtarları ve erişim tokenları GitHub'a commit edilmemeli.
