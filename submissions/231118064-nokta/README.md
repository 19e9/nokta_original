# NOKTA Projesi Teslimi

## Track Seçimi
**Seçilen Track:** Notlardan Fikir Üretici (Note-to-Idea)

## Proje Açıklaması
React Native ve Expo ile geliştirilmiş bu uygulama, kullanıcıların dağınık haldeki metin notlarını, beyin fırtınalarını veya toplantı tutanaklarını hızlıca yapıştırıp, bu metinleri anında eyleme geçirilebilir, yaratıcı proje fikirlerine dönüştürmelerini sağlar. Öğrencilerin ve profesyonellerin günlük düşüncelerinden değer çıkararak "boş sayfa sendromunu" aşmalarına yardımcı olur.

## Nasıl Çalışır?
Mobil uygulama, son derece sade ve tek ekranlı bir arayüze sahiptir.
1. Kullanıcı, ham metnini (notlarını) giriş alanına yapıştırır.
2. Kullanıcının bir OpenAI API anahtarı sağlama seçeneği vardır.
   - **API Anahtarı Varsa:** Uygulama, güvenli bir şekilde doğrudan REST API üzerinden OpenAI'a bağlanır, bağlamı değerlendirir ve yazılım veya proje fikirleri üretir.
   - **API Anahtarı Yoksa:** Uygulama, testin hızlıca gerçekleşebilmesi adına simüle edilmiş (mock) fikirler döndürerek çalışır. Böylece, API anahtarı olmadan da arayüz bileşenleri rahatça deneyimlenebilir.
3. Çıkarılan bu fikirler daha sonra şekillendirilerek doğrudan ekranda temiz, şık "Fikir Kartları" olarak sunulur.

## Uygulamayı Çalıştırma (Expo)

Bilgisayarınızda Node.js'in yüklü olduğundan emin olun, ardından `app` dizini içerisinde terminali açarak şu komutları çalıştırın:

```bash
npm install
npm start
```

Sunucu başladıktan sonra: Android emülatöründe açmak için klavyeden `a` tuşuna, iOS Simülatörü için (sadece Mac) `i` tuşuna veya yerel web tarayıcısında çalıştırmak için `w` tuşuna basın. Ayrıca cep telefonunuzdan Expo Go uygulaması ile ekrandaki QR kodu okutabilirsiniz.

## Expo QR Kodu 
*(Değerlendiricilerin hızlıca tarayıp test edebilmesi için Expo QR kodunuzun görselini buraya ekleyin)*

http://localhost:8082

![Expo QR Code](https://i.imgur.com/example.png)

## Demo Videosu
(https://youtube.com/shorts/iq2_B1Vliy4?feature=share)

`[Demo Video Bağlantısı Alanı]`

## Karar Günlüğü (Decision Log)
- **Framework Seçimi:** Çapraz platformlarda arayüz geliştirmeyi hızlı hale getirdiği için altyapı olarak React Native ve Expo seçildi. Projenin sadeliğini koruyabilmek amacıyla herhangi bir sayfa arası geçiş (router) kullanılmadı.
- **Tek Ekran Arayüzü:** Uygulamanın temel amacı doğrusal (Not gir -> Üret butonuna bas -> Sonuçları oku) olduğundan dolayı karmaşık navigasyonlara girmeden tek, uzun bir sayfa tasarımı tercih edildi.
- **API Stratejisi:** İnceleyen jürilerin veya kullanıcıların elinde o an OpenAI hesabı/API anahtarı bulunmayabilir. Sistemin arayüz testinden ve değerlendirilmesinden geçebilmesi için sahte (mock) veri modülü eklendi.