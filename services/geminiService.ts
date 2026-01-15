
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeFace = async (base64Image: string): Promise<AnalysisResult> => {
  const model = 'gemini-3-pro-preview';
  
  const prompt = `
    Phân tích gương mặt này dựa trên sự kết hợp giữa:
    1. Hy Trương: Phân tích cấu trúc Tam Đình, Ngũ Nhạc (5 dãy núi), Ngũ Quan (5 giác quan), và 12 cung mệnh.
    2. Ngô Hùng Diễn: Tập trung vào "Thần" (qua ánh mắt), "Khí" (năng lượng toát ra), "Sắc" (màu sắc biểu kiến trên da) và sự phối hợp giữa các bộ vị (ví dụ: tướng Ngũ Lộ, Ngũ Tú, Lục Đại, Lục Tiểu).

    Yêu cầu cụ thể:
    - Nhận diện các nét tướng đặc biệt như: Mắt phượng, Mũi dọc dừa, Miệng chữ Tứ, Trán mần ảnh... theo sách Ngô Hùng Diễn.
    - Đưa ra nhận định về "Thanh trung hữu Trọc" (đẹp nhưng ẩn họa) hoặc "Trọc trung hữu Thanh" (thô nhưng quý hiển).
    - Dự báo chi tiết: Tính cách, Sự nghiệp, Tiền tài, Tình duyên, Hậu vận và Sức khỏe.

    Ngôn ngữ: Tiếng Việt chuyên môn, tinh tế, sâu sắc.

    Trả về JSON:
    {
      "personality": { "traits": ["string"], "description": "string", "strengths": ["string"], "weaknesses": ["string"] },
      "destiny": { "career": "string", "wealth": "string", "health": "string", "overview": "string" },
      "past": { "summary": "string", "keyMilestones": ["string"] },
      "romance": { "compatibility": "string", "relationshipStyle": "string", "advice": "string" },
      "facialFeatures": { "eyes": "string", "nose": "string", "mouth": "string", "forehead": "string", "jaw": "string" }
    }
  `;

  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image.split(',')[1],
    },
  };

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [imagePart, { text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          personality: {
            type: Type.OBJECT,
            properties: {
              traits: { type: Type.ARRAY, items: { type: Type.STRING } },
              description: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["traits", "description", "strengths", "weaknesses"]
          },
          destiny: {
            type: Type.OBJECT,
            properties: {
              career: { type: Type.STRING },
              wealth: { type: Type.STRING },
              health: { type: Type.STRING },
              overview: { type: Type.STRING }
            },
            required: ["career", "wealth", "health", "overview"]
          },
          past: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              keyMilestones: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["summary", "keyMilestones"]
          },
          romance: {
            type: Type.OBJECT,
            properties: {
              compatibility: { type: Type.STRING },
              relationshipStyle: { type: Type.STRING },
              advice: { type: Type.STRING }
            },
            required: ["compatibility", "relationshipStyle", "advice"]
          },
          facialFeatures: {
            type: Type.OBJECT,
            properties: {
              eyes: { type: Type.STRING },
              nose: { type: Type.STRING },
              mouth: { type: Type.STRING },
              forehead: { type: Type.STRING },
              jaw: { type: Type.STRING }
            },
            required: ["eyes", "nose", "mouth", "forehead", "jaw"]
          }
        },
        required: ["personality", "destiny", "past", "romance", "facialFeatures"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};
