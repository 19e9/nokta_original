# Nokta — Spec Generator (Track A)

## 🧠 Konsept

Kullanıcıdan gelen ham bir fikir (text veya ses) alınır → sistem bu fikri parçalar, sorgular ve AI ile birlikte **net, uygulanabilir ve mühendislik seviyesinde bir ürün spesifikasyonuna** dönüştürür.

Amaç: fikirleri “soyut düşünce” olmaktan çıkarıp **inşa edilebilir ürün planına** çevirmek.

---

## ⚙️ Görsel Dil — “Idea Structuring Lab”

Arayüz, bir üretim hattı + düşünce laboratuvarı hissi verir.

- Arka plan: koyu nötr (soft black / charcoal), dikkat dağıtmayan yüzey
- Aksan renk: sakin mavi / cyan tonları (netlik ve yapı hissi)
- Tipografi: modern sans + okunabilir mono karışımı
- Kart sistemi: her çıktı bir “mental blok” gibi ayrı kartlarda
- Mikro etkileşim: yazı yazarken hafif akış animasyonu, “thinking state” göstergeleri
- Hissiyat: hızlı, temiz, düşünceyi yapılandıran bir editör / AI assistant

---

## 🧭 Ekranlar

---

### 1) Ana Ekran — “Idea Input”

Üstte minimal başlık:  
**“Turn your idea into a structured product spec”**

Altında büyük input alanı:
- Placeholder: “Write your raw idea… (or paste notes / transcript)”
- Ses giriş opsiyonu (opsiyonel)
- Character counter (hafif)

CTA:
- **GENERATE QUESTIONS →** (primary button)

Alt bölüm:
- “Recent ideas” (son 3–5 giriş)
- Örnek fikirler:
  - “AI that helps students plan study schedules”
  - “App for detecting road damage after earthquakes”

---

### 2) Soru Aşaması — “Idea Refinement”

AI, fikri analiz eder ve 3–5 kritik soru üretir.

Örnek kategoriler:
- Problem tanımı
- Hedef kullanıcı
- Çözüm kapsamı
- Teknik / iş kısıtları
- Gerçek ihtiyaç doğrulaması

UI:
- Her soru bir kart
- Altında kullanıcı cevap input’u
- Progress indicator (Step 1/2)

CTA:
- **GENERATE SPEC →**

---

### 3) Spec Sonucu — “Product Specification”

Sistem, tüm inputları birleştirerek tek sayfalık ürün dokümanı üretir.

Kart yapısı:

- 🧩 Problem  
- 👤 User  
- 💡 Solution  
- 📦 Scope  
- 🚧 Constraints  

Her bölüm:
- ayrı kart
- kısa, net, uygulanabilir yazım

Üst aksiyonlar:
- Copy All
- Restart
- Export (opsiyonel)

---

### 4) History — “Idea Archive”

- Tüm geçmiş fikirler listelenir
- Her item:
  - kısa fikir başlığı
  - oluşturulma tarihi
- Tıklanınca:
  - eski spec tekrar açılır
  - yeniden generate edilebilir

Compare mode:
- iki farklı spec yan yana
- değişim / gelişim karşılaştırması

---

### 5) Settings (Minimal)

- Soru derinliği: Low / Medium / Deep
- AI ton: Standard / Strict / Friendly
- Local storage temizleme

---

## ✨ Özellikler

- Ham fikir → yapılandırılmış spec dönüşümü
- AI destekli kritik soru üretimi
- Tek sayfa ürün dokümanı oluşturma
- Lokal kayıt (offline-first yaklaşım)
- Geçmiş fikirleri tekrar analiz etme
- Compare modu ile iteratif geliştirme
- Basit, hızlı ve distraction-free UX

---

## 🧠 Sistem Mantığı

1. Input (ham fikir)
2. AI Question Generator
3. User answers (opsiyonel ama önerilen)
4. AI Spec Generator
5. Structured output (JSON → UI cards)

---

## 📦 Veri Modeli (Conceptual)

- Idea
- Questions[]
- Answers[]
- Spec
  - problem
  - user
  - solution
  - scope
  - constraints

Tüm veri lokal cihazda saklanır (AsyncStorage / local state).

---

## 🎯 Tasarım Prensibi

> “Bir fikir ancak yapılandırıldığında değerlidir.”

Bu uygulama:
- fikir üretmez
- fikirleri “inşa edilebilir hale getirir”

---

## 🚧 Scope Dışı

- Cloud sync
- User accounts
- Social sharing
- Open-ended chatbot
- Gereksiz kompleks AI agent sistemleri

Amaç:  
👉 hızlı, net ve çalışır bir “idea → spec pipeline”

---

## 📱 App Icon

Minimal tasarım:
- tek bir “●” (nokta)
- etrafında hafif grid / yapı hissi
- sade, modern, mühendislik hissi veren ikon

---

## 🧪 Not

AI çıktıları mümkün olduğunca yapılandırılmış (structured) tutulur.  
Fallback durumlarında kullanıcıya basit, okunabilir bir spec sunulur.

Tüm sistemin amacı:
> Fikirleri hızla netleştirmek, değil sohbet ettirmek.