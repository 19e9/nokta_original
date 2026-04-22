import axios from 'axios';

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

const callGemini = async (prompt) => {
  const response = await axios.post(
    GEMINI_URL,
    {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.7 },
    },
    { headers: { 'Content-Type': 'application/json' } }
  );
  return response.data.candidates[0].content.parts[0].text;
};

export const generateQuestions = async (idea) => {
  const prompt = `You are an engineering product strategist.

Given this idea: ${idea}

Generate exactly 4 concise and high-quality questions.

Return ONLY a JSON array of strings (no markdown, no explanation, no code fences).

IMPORTANT: Questions must be in Turkish.`;

  const raw = await callGemini(prompt);
  const cleaned = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(cleaned);
};

export const generateSpec = async (idea, answers) => {
  const answersText = answers
    .map((a, i) => `Soru ${i + 1}: ${a}`)
    .join('\n');

  const prompt = `You are a senior system architect.

Given:
Idea: ${idea}
Answers:
${answersText}

Generate a structured product spec in Turkish with these sections.

Return ONLY this JSON object (no markdown, no code fences):
{
  "Problem": "...",
  "Hedef Kullanıcı": "...",
  "Kapsam": "...",
  "Kısıtlar": "...",
  "Önerilen Çözüm": "...",
  "Temel Riskler": "...",
  "Skor": 85,
  "Skor Gerekçesi": "..."
}

IMPORTANT: Entire output must be in Turkish. Skor must be a number between 0-100.`;

  const raw = await callGemini(prompt);
  const cleaned = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(cleaned);
};
