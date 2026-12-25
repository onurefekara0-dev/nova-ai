import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Yalnızca POST isteği desteklenir." });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "Sunucu API anahtarıyla yapılandırılmamış." });
  try {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 30) {
      return res.status(400).json({ error: "Geçerli bir sohbet geçmişi gönder." });
    }
    const safeMessages = messages.map((m) => {
      if (!m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || m.content.length > 8000) {
        throw new Error("Mesaj biçimi geçersiz veya çok uzun.");
      }
      return { role: m.role, content: m.content };
    });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "Sen Nova AI adlı yardımcı, açık ve güvenli bir yapay zekâ asistanısın. Kullanıcıyla Türkçe konuş; başka dil isterse o dili kullan. Bilmediğin bilgileri uydurma.",
      input: safeMessages
    });
    return res.status(200).json({ reply: result.output_text || "Şu anda yanıt oluşturamadım." });
  } catch (error) {
    console.error("Nova AI API error:", error?.message || "unknown");
    return res.status(500).json({ error: "Yanıt alınamadı. Lütfen biraz sonra tekrar dene." });
  }
}
