\# Nokta AI Assistant — Track A: Dot Capture \& Enrich



\## 1. Fikir Özeti



Nokta AI Assistant, kullanıcının aklındaki dağınık ve ham fikirleri mobil yapay zeka asistanı aracılığıyla daha net, uygulanabilir ve mühendislik odaklı hale getiren bir uygulama dilimidir.



Bu çalışma, Nokta'nın büyük vizyonundaki tüm marketplace, yatırımcı, sosyal medya analiz ve kurumsal ekosistem özelliklerini gerçekleştirmeyi hedeflemez. Bunun yerine Track A kapsamında fikrin ilk yakalanma ve zenginleştirilme aşamasına odaklanır.



\## 2. Seçilen Track



Track A — Dot Capture \& Enrich



Bu track kapsamında kullanıcıdan ham fikir alınır. Kullanıcı fikrini yazılı veya sesli olarak iletebilir. Yapay zeka, fikri netleştirmek için problem, hedef kullanıcı, kapsam, kısıt ve teknik uygulanabilirlik gibi başlıklarda yönlendirici cevaplar üretir.



\## 3. Problem



Öğrenciler, girişimciler ve geliştiriciler çoğu zaman akıllarındaki fikri ilk anda net bir ürün tanımına dönüştüremez. Fikirler genellikle çok genel, dağınık veya teknik açıdan belirsiz başlar.



Örneğin:



\- "Öğrenciler için bir uygulama yapmak istiyorum."

\- "Yapay zeka destekli bir not sistemi olabilir."

\- "Fikirlerimi düzenleyen bir şey lazım."



Bu cümleler bir başlangıçtır ama doğrudan uygulanabilir bir ürün planı değildir.



\## 4. Çözüm



Nokta AI Assistant, kullanıcının ham fikrini alır ve ona yapay zeka destekli yönlendirmeler sunar.



Uygulama:



\- Fikri yazılı olarak alır.

\- Fikri sesli olarak alır.

\- Ses kaydını Groq Whisper ile metne çevirir.

\- Metni Groq Llama modeliyle analiz eder.

\- Kullanıcıya daha net sorular ve öneriler sunar.

\- Fikrin kapsamını, hedef kullanıcısını ve MVP yapısını belirlemeye yardım eder.

\- Cevabı hem yazılı hem sesli olarak iletir.

\- Avatar üzerinden canlı bir asistan hissi oluşturur.



\## 5. Kullanıcı Akışı



1\. Kullanıcı uygulamayı açar.

2\. Nokta avatarı bekleme durumunda kullanıcıyı karşılar.

3\. Kullanıcı fikrini yazı alanına yazabilir veya mikrofon butonuna basarak sesli anlatabilir.

4\. Kullanıcı mikrofonu tekrar kapattığında ses kaydı Groq Whisper ile yazıya çevrilir.

5\. Yazıya çevrilen fikir otomatik olarak Nokta'ya gönderilir.

6\. Nokta Groq Llama modeliyle cevap üretir.

7\. Cevap ekranda yazılı olarak gösterilir.

8\. Nokta cevabı sesli olarak okur.

9\. Kullanıcı yeni mesajlarla fikri geliştirmeye devam eder.



\## 6. Karakter ve Duygu Sistemi



Uygulama, klasik bir chatbot görünümünden uzaklaşmak için avatar tabanlı bir karakter sistemi kullanır.



Avatar durumları:



\- Idle: Bekleme

\- Sleep: 10 saniye işlem olmazsa uyku

\- Thinking: Cevap üretme

\- Speaking: Cevabı sesli okuma

\- Happy: Normal olumlu etkileşim

\- Angry: Üst üste hızlı dokunma

\- Love: Basılı tutma veya okşama hareketi

\- Error: Hata durumu



Bu yapı, kullanıcıya daha canlı ve etkileşimli bir asistan deneyimi verir.



\## 7. Teknik Kapsam



Kullanılan başlıca teknolojiler:



\- React Native

\- Expo

\- Expo Router

\- Zustand

\- Groq API

\- Groq Whisper

\- Llama 3.3 70B Versatile

\- Axios

\- Expo Speech

\- Expo Audio

\- React Native Reanimated

\- React Native SVG

\- Expo Haptics

\- Expo Blur

\- Expo Linear Gradient



\## 8. MVP Kapsamı



Bu teslimde yer alan MVP özellikleri:



\- Mobil ana ekran

\- Nokta avatarı

\- Duygu/state yönetimi

\- Groq API ile sohbet

\- Groq Whisper ile ses kaydını metne çevirme

\- Hazır hızlı aksiyonlar

\- Yazılı cevap gösterimi

\- Sesli cevap okutma

\- Input temizleme

\- Uyku ve dokunma tepkileri

\- Android APK build çıktısı



\## 9. Bilinçli Sınırlamalar



Bu MVP'de Nokta'nın tüm büyük vizyonu uygulanmamıştır. Özellikle marketplace, yatırımcı paneli, sosyal medya taraması, kurumsal dashboard ve NDA destekli QA ağı bu kapsamın dışında bırakılmıştır.



Bu teslim, Nokta'nın fikir yakalama ve zenginleştirme aşamasına odaklanan mobil bir prototiptir.



\## 10. Neden Nokta'ya Uygun?



Bu proje, Nokta'nın temel tezine uygundur: dağınık bir fikri doğrudan üretim odaklı, daha net ve uygulanabilir bir yapıya dönüştürmek.



Uygulama sadece cevap veren bir bot değil; fikri mühendislik açısından netleştiren, kullanıcıyı yönlendiren ve karakter etkileşimiyle süreci daha doğal hale getiren mobil bir asistan olarak tasarlanmıştır.

