import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key is missing. AI features will be disabled.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateReflectionResponse = async (
  dayTheme: string,
  userReflection: string
): Promise<string> => {
  const client = getClient();
  if (!client) {
    return "請確認您已設定 API Key 以使用 AI 回饋功能。";
  }

  try {
    const prompt = `
      你是一位溫暖、富有同理心的正念冥想導師。
      使用者剛完成了主題為「${dayTheme}」的正念練習。
      他們的心得回饋是：「${userReflection}」。
      
      請給予一段簡短、支持性且具啟發性的回應（約 100-150 字）。
      請肯定他們的覺察，並鼓勵他們保持這份覺知。語氣請保持平靜、柔和。
    `;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "謝謝你的分享，願平靜與你同在。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "目前無法連線到 AI 導師，但請記得，每一次的覺察都是珍貴的練習。";
  }
};
