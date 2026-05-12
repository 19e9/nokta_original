\# Nokta AI Assistant



\## Track Seçimi



Bu projede Track A — Dot Capture \& Enrich seçilmiştir.



Amaç, kullanıcının ham ve dağınık fikrini alıp yapay zeka destekli bir mobil asistan aracılığıyla daha net, mühendislik odaklı ve uygulanabilir bir fikre dönüştürmektir.



\## Proje Özeti



Nokta AI Assistant, React Native ve Expo ile geliştirilmiş mobil yapay zeka asistanıdır. Uygulama, kullanıcının yazılı veya sesli olarak girdiği fikirleri Groq API üzerinden analiz eder ve daha net hale getirmek için cevaplar üretir.



Uygulamada sadece düz bir chatbot yapısı değil, karakter gibi tepki veren bir avatar sistemi de bulunmaktadır. Avatar; bekleme, düşünme, konuşma, uyku, kızgınlık ve mutlu olma gibi durumlara göre tepki verir.



\## Temel Özellikler



\- Groq API ile yapay zeka destekli sohbet

\- Groq Whisper ile ses kaydını metne çevirme

\- Kullanıcının sesli konuşmasını algılayıp otomatik mesaja dönüştürme

\- Yazılı mesaj gönderme ve cevap alma

\- Expo Speech ile yapay zeka cevabını sesli okutma

\- Avatar duygu/state sistemi

\- 10 saniye işlem yapılmazsa uyku modu

\- Üst üste hızlı dokunmada kızgın mod

\- Basılı tutmada sevgi/mutlu mod

\- Floating input ve mikrofon barı

\- Hızlı aksiyon butonları:

&#x20; - Fikrimi netleştir

&#x20; - Spec üret

&#x20; - Slop kontrol



\## Kullanılan Teknolojiler



\- React Native

\- Expo

\- Expo Router

\- Groq API

\- Groq Whisper

\- Llama 3.3 70B Versatile

\- Zustand

\- Axios

\- Expo Speech

\- Expo Audio

\- React Native Reanimated

\- React Native SVG

\- Expo Haptics

\- Expo Blur

\- Expo Linear Gradient



\## Ses Özellikleri



Uygulamada iki farklı ses özelliği bulunmaktadır:



1\. STT: Kullanıcının sesli konuşmasını metne çevirme

2\. TTS: Nokta'nın yazılı cevabını sesli okuması



Expo Go üzerinde mikrofon kaydı alınmış, ses Groq Whisper API ile metne çevrilmiş ve bu metin otomatik olarak Nokta'ya gönderilmiştir. Nokta, cevabı hem yazılı olarak göstermiş hem de sesli olarak okumuştur.



\## Expo QR Linki



Expo Go test linki:



[Buraya Expo linki eklenecek.
](https://expo.dev/accounts/farukkemree/projects/nokta-ai-assistant/builds/a8c55ed3-6aaf-4b48-986f-17ac991c0eef)


\## Demo Video Linki



60 saniyelik demo video linki:



[Buraya demo video linki eklenecek.
](https://youtu.be/8_deyTErNjA)


\## APK



APK dosyası teslim klasörüne eklenmiştir:



app-release.apk



\## Decision Log



\### Commit 1

Expo projesi oluşturuldu ve temel paketler kuruldu.



\### Commit 2

Groq API bağlantısı, environment değişkenleri ve servis yapısı eklendi.



\### Commit 3

Zustand ile asistan state yönetimi ve duygu state makinesi kuruldu.



\### Commit 4

Nokta avatarı, mesaj balonları, sohbet paneli ve floating input bar geliştirildi.



\### Commit 5

Ana ekran Expo Router yapısına bağlandı ve template kalıntıları temizlendi.



\### Commit 6

Expo Audio ve Groq Whisper ile sesli konuşmayı metne çevirme özelliği eklendi.



\### Commit 7

Sesli cevap verme, konuşma hızı ve kullanıcı giriş alanı iyileştirildi.



\## AI Tool Log



Bu projede yapay zeka araçlarından; mimari planlama, React Native bileşen düzeni, Groq API entegrasyonu, Groq Whisper ses entegrasyonu, hata çözümü ve README düzenleme süreçlerinde destek alınmıştır. Kodlar proje kapsamına göre düzenlenmiş ve Nokta fikrine uygun özgün bir mobil asistan akışı oluşturulmuştur.



\## Notlar



Bu proje, Nokta fikrinin tamamını değil; Track A kapsamında ham fikri yakalayan, zenginleştiren ve kullanıcıya mühendislik odaklı yönlendirme sunan bir mobil asistan dilimini gerçekleştirmektedir.

