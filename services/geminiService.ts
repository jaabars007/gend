
import { GoogleGenAI } from "@google/genai";
import { PCComponent, NewsItem, AnalysisResult } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchLatestTechNews = async (): Promise<NewsItem[]> => {
  const ai = getAI();
  const prompt = "Составь список из 5 самых свежих и важных новостей из мира компьютерного железа (процессоры, видеокарты, сборка ПК) на сегодня. Ответь строго на русском языке. Формат вывода: JSON массив объектов с ключами title, summary, url и source.";
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "[]";
    return JSON.parse(text.replace(/```json|```/g, '').trim());
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};

export const analyzePCBuild = async (components: PCComponent): Promise<AnalysisResult> => {
  const ai = getAI();
  const prompt = `
    Проанализируй эту сборку ПК на совместимость и наличие узких мест (bottleneck):
    Процессор (CPU): ${components.cpu}
    Видеокарта (GPU): ${components.gpu}
    Материнская плата: ${components.motherboard}
    Блок питания (PSU): ${components.psu}
    Накопитель (SSD/HDD): ${components.storage}

    Используй данные в реальном времени, чтобы проверить:
    1. Совместимость сокета процессора и материнской платы.
    2. Потребление энергии в сравнении с мощностью БП.
    3. Узкое место (bottleneck) между CPU и GPU.
    4. Ожидаемый FPS в популярных играх (Cyberpunk 2077, CS2, Alan Wake 2, Forza Horizon 5) при разных настройках и разрешениях.
    5. Список полезных программ (мониторинг, работа, игры), которые лучше всего подходят для этой мощности.

    Ответь строго на русском языке.
    Верни анализ в формате JSON с ключами: 
    'compatibility' (строка со статусом), 
    'bottleneckDescription' (описание), 
    'bottleneckPercentage' (число 0-100), 
    'recommendations' (массив строк),
    'gamePerformance' (массив объектов с ключами: game, resolution, settings, fps),
    'usefulSoftware' (массив объектов с ключами: name, category, description).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text.replace(/```json|```/g, '').trim());
    
    // Extract sources from grounding metadata
    const groundingSources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'Источник',
      uri: chunk.web?.uri || '#'
    })) || [];

    return {
      ...data,
      sources: groundingSources
    };
  } catch (error) {
    console.error("Error analyzing build:", error);
    throw error;
  }
};
