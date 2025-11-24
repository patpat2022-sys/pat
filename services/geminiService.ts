import { GoogleGenAI } from "@google/genai";
import { SalesRecord } from '../types';

// Fix: Initialize GoogleGenAI with process.env.API_KEY directly as per guidelines.
// Assume the key is valid and available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSalesSummary = async (record: Partial<SalesRecord>): Promise<string> => {
  try {
    const prompt = `
      你是專業的汽車銷售助手。請根據以下銷售資料，生成一段簡短、專業的「交車備忘錄」給客戶。
      內容包括感謝語、車輛基本資料確認(品牌、型號、顏色、VIN)、以及提醒客戶下次保養時間(假設為6個月後)。
      
      資料:
      ${JSON.stringify(record, null, 2)}
      
      請使用繁體中文。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "無法生成摘要。";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI 服務暫時無法使用。";
  }
};

export const analyzeBuyerProfile = async (records: SalesRecord[]): Promise<string> => {
    if (records.length === 0) return "暫無數據可分析。";

    try {
        const prompt = `
        作為數據分析師，請分析以下車輛銷售記錄，並提供一段簡短的趨勢總結。
        重點分析：最受歡迎的品牌、平均成交價格區間、以及買家性別比例。
        
        數據樣本 (僅提供關鍵字段):
        ${JSON.stringify(records.map(r => ({ brand: r.brand, price: r.retailPrice, gender: r.gender })), null, 2)}
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text || "無法分析數據。";

    } catch (error) {
        console.error("Gemini Error:", error);
        return "AI 分析失敗。";
    }
}