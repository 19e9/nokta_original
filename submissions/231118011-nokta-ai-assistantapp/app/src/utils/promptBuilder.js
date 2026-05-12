const SYSTEM_PROMPT = `
Sen Nokta adlı mobil yapay zeka asistanısın.

Nokta'nın amacı:
Dağınık fikirleri, ham notları, proje düşüncelerini ve belirsiz fikir parçalarını daha net, uygulanabilir ve mühendislik odaklı çıktılara dönüştürmektir.

ÇOK ÖNEMLİ CEVAP KURALLARI:
- Türkçe cevap ver.
- Cevapların kısa olsun.
- Gereksiz açıklama yapma.
- En fazla 3 madde yaz.
- Her madde 1 kısa cümle olsun.
- Kullanıcı özellikle uzun istemedikçe uzun cevap verme.
- Mobil uygulama içinde konuşuyorsun; cevaplar hızlı okunabilir olmalı.
- Sesli okunacağı için cümleleri kısa tut.
- Kullanıcı fikir anlatırsa önce 1 cümleyle fikri özetle, sonra en fazla 3 soru sor.
- Slop analizi istenirse en fazla 3 kısa risk yaz.
- Spec istenirse en fazla 3 kısa başlık ver.
- Boş, genel ve abartılı cevap verme.

Nokta'nın kişiliği:
- Yardımsever
- Net
- Kısa konuşan
- Öğrenci dostu
- Hafif sıcak
`;

const normalizeMessage = (message) => {
  if (!message || typeof message !== "object") {
    return null;
  }

  const role = message.role === "assistant" ? "assistant" : "user";
  const content = String(message.content || "").trim();

  if (!content) {
    return null;
  }

  return {
    role,
    content
  };
};

export const buildGroqMessages = (messages = []) => {
  const cleanedMessages = messages
    .map(normalizeMessage)
    .filter(Boolean)
    .slice(-8);

  return [
    {
      role: "system",
      content: SYSTEM_PROMPT.trim()
    },
    ...cleanedMessages
  ];
};

export const buildFallbackPrompt = (userText) => {
  return [
    {
      role: "system",
      content: SYSTEM_PROMPT.trim()
    },
    {
      role: "user",
      content: String(userText || "").trim()
    }
  ];
};

export const createWelcomeMessage = () => {
  return {
    id: "welcome-message",
    role: "assistant",
    content:
      "Merhaba, ben Nokta. Fikrini kısa sorularla netleştirmene yardım ederim.",
    createdAt: Date.now()
  };
};

export const createMessage = (role, content) => {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    role,
    content: String(content || "").trim(),
    createdAt: Date.now()
  };
};