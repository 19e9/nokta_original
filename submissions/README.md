# 🚀 Nokta — Spec Generator (Track A)

Ham fikirleri alır, onları sorgular, parçalar ve tek sayfalık net bir ürün spesifikasyonuna dönüştürür.  
“Fikir var ama nereden başlayacağım?” kaosunu mühendislik disiplinine çevirir.

---

## 🎯 Track Seçimi  
**Track A — Dot Capture / Spec Generator**

Ham fikir (text veya ses) girilir → AI kritik engineering soruları üretir → fikir rafine edilir → tek sayfa ürün spec’i oluşturulur.

---

## 🎬 Demo  
**60 sn Demo Video:** (https://www.youtube.com/shorts/1rog89oFXA8) 

---

## ⚙️ Ana Akış  

### 🟦 Idea Input  
Kullanıcı ham fikrini girer.  
(Ses veya text — sistem fark etmez, fikir kaostur zaten.)

---

### 🟨 Question Engine  
AI, fikri yüzeyden kurtarıp derine çeker:

- Problem ne?  
- Hedef kullanıcı kim?  
- Scope ne?  
- Constraint’ler ne?  
- Bu çözüm neden gerekli?  

---

### 🟩 Spec Generator  
Tüm input’ları alır ve tek sayfa net bir doküman üretir:

- **Problem**  
- **Kullanıcı**  
- **Çözüm**  
- **Kapsam**  
- **Kısıtlar**  

---

### 🧾 Final Output  
Ortaya çıkan şey bir “fikir” değil artık:  
👉 uygulanabilir bir **ürün blueprint’i**

---

## 🎨 Görsel Dil  

Minimal, odaklı ve dikkat dağıtmayan bir arayüz:

- Açık arka plan / sade UI  
- Kart bazlı çıktı yapısı  
- Okunabilir tipografi  
- Gürültüsüz, net bilgi akışı  

Amaç:  
👉 fikri değil, **düşünceyi parlatmak**

---

## 🧱 Teknik Stack  

- React Native + Expo  
- TypeScript  
- AI Text Generation API  
- AsyncStorage (lokal veri saklama)  

---

## 🧠 Decision Log  

| # | Karar | Gerekçe |
|--|------|--------|
| 1 | Track A seçildi | Fikir → ürün dönüşümünü en net gösteren akış |
| 2 | Soru üretimi zorunlu | Direkt output yerine düşünceyi derinleştirmek |
| 3 | Tek sayfa spec | Fazla detay yerine uygulanabilir netlik |
| 4 | Yapılandırılmış çıktı | AI kaosunu azaltmak, tutarlılık sağlamak |
| 5 | Minimal UI | Kullanıcı dikkatini içeriğe odaklamak |
| 6 | Lokal veri saklama | Kullanıcı fikirlerinin gizliliği |
| 7 | Chatbot yerine akış | Açık uçlu sohbet yerine hedef odaklı deneyim |

---

## ❌ Scope Dışı Bırakılanlar  

- Açık uçlu chatbot  
- Multi-user / auth sistemi  
- Cloud sync  
- Gereksiz UI animasyonları  

Amaç:  
👉 küçük ama keskin bir ürün

---

## 🛠️ Kurulum (Lokal Geliştirme)

```bash
bun install
bun run start