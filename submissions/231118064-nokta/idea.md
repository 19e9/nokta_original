# Fikir Dokümantasyonu: Notlardan Fikir Üretici (Note-to-Idea Converter)

## Track Seçimi
**Track:** Notlardan Fikir Üretici

## İlham
Öğrenciler ve profesyoneller genellikle derslerde veya toplantılarda düzensiz, karışık notlar alırlar. Bu rastgele madde işaretleri arasında gizlenmiş eyleme geçirilebilir görevleri veya proje konseptlerini bulmak zaman alıcıdır. Ham metni işleyen ve anında yapılandırılmış, yaratıcı proje fikirleri çıkaran basit bir araç oluşturmak istedik.

## Hedef Kitle
- Ders notlarını çalışma projelerine dönüştürmek isteyen **Öğrenciler**.
- Beyin fırtınalarından (braindump) ilham arayan **Geliştiriciler/Hackerlar**.
- Toplantı tutanaklarını somut özelliklere dönüştürmesi gereken **Ürün Yöneticileri (Product Managers)**.

## Nasıl Çalışır?
1. **Girdi Aşaması:** Kullanıcı yapılandırılmamış metnini (notlar, düşünceler, rastgele cümleler) sağlanan metin kutusuna yapıştırır.
2. **İşlem Aşaması:** 
   - Bir OpenAI API Anahtarı sağlanırsa, uygulama LLM'i sorgular, bağlamı analiz eder ve eyleme geçirilebilir 3 proje fikri üretir.
   - API Anahtarı sağlanmazsa, uygulama gösterim modunda çalışır ve yerel olarak oluşturulmuş sahte fikirler (mock ideas) döndürür.
3. **Çıktı Aşaması:** Fikirler ayrıştırılır ve bir 'Başlık' ve 'Açıklama' içeren temiz, kolayca okunabilir kullanıcı arayüzü kartları (Fikir Kartları) olarak görüntülenir.

## Olası Gelecek Geliştirmeleri
- Üretilen fikir kartlarını Trello, Notion veya GitHub Issues gibi platformlara aktarma özelliği.
- Kullanıcıların fikirlerin "tonunu" veya "alanını" belirlemesine izin verme (örn. sadece yazılım projeleri, sadece tasarım projeleri vs.).
- AsyncStorage kullanarak üretilen fikir geçmişini yerel olarak kaydetme.