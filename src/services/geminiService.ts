import { GoogleGenAI, Type } from "@google/genai";
import { WeekendPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getWeekendRecommendation(chatHistory: string): Promise<WeekendPlan> {
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `사용자가 최근 겪은 감정과 사건들에 대한 기록입니다:
"${chatHistory}"

이 사용자의 번아웃 상태와 감정을 분석하여, 주말 이틀 동안의 완벽한 휴식 플랜(OFF.RECODE)을 추천해주세요. 
추가로, 각 날의 감정과 활동에 어울리는 K-POP 노래를 하나씩 추천해주세요. (예: "가수 - 곡 이름")
위로가 되는 노래뿐만 아니라, 상황에 따라 스트레스를 날려버릴 신나는 곡이나 감정을 발산할 수 있는 강렬한 곡도 좋습니다.
답변은 반드시 한국어로 작성하며, 다음 JSON 구조를 따르세요:
{
  "day1": {
    "morning": "토요일 오전 활동",
    "afternoon": "토요일 오후 활동",
    "evening": "토요일 저녁 활동",
    "focus": "첫째 날의 핵심 테마",
    "song": "K-POP 추천곡 (가수 - 곡 이름)"
  },
  "day2": {
    "morning": "일요일 오전 활동",
    "afternoon": "일요일 오후 활동",
    "evening": "일요일 저녁 활동",
    "focus": "둘째 날의 핵심 테마",
    "song": "K-POP 추천곡 (가수 - 곡 이름)"
  },
  "summary": "전체적인 휴식 가이드 및 응원 메시지"
}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          day1: {
            type: Type.OBJECT,
            properties: {
              morning: { type: Type.STRING },
              afternoon: { type: Type.STRING },
              evening: { type: Type.STRING },
              focus: { type: Type.STRING },
              song: { type: Type.STRING }
            },
            required: ["morning", "afternoon", "evening", "focus", "song"]
          },
          day2: {
            type: Type.OBJECT,
            properties: {
              morning: { type: Type.STRING },
              afternoon: { type: Type.STRING },
              evening: { type: Type.STRING },
              focus: { type: Type.STRING },
              song: { type: Type.STRING }
            },
            required: ["morning", "afternoon", "evening", "focus", "song"]
          },
          summary: { type: Type.STRING }
        },
        required: ["day1", "day2", "summary"]
      }
    }
  });

  try {
    return JSON.parse(result.text || '{}') as WeekendPlan;
  } catch (e) {
    console.error("AI Response parsing failed", e);
    throw new Error("추천을 생성하는 중 오류가 발생했습니다.");
  }
}
