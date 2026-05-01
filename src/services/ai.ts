import { GoogleGenAI, Type } from "@google/genai";

let genAI: GoogleGenAI | null = null;

function getGenAI() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey || apiKey === "undefined" || apiKey === "") {
      console.error("GEMINI_API_KEY is missing or invalid. Please check your AI Studio settings.");
      throw new Error("Gemini API Key is not configured. AI features will not work until an API key is provided.");
    }
    
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
}

export const analyzeResume = async (resumeText: string) => {
  const ai = getGenAI();
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this resume text and provide a readiness score and feedback across: Structure, Keywords, Achievements, Projects, and Skills. 
    Also, generate 3-5 specific technical and behavioral interview questions tailored to this resume.
    
    Resume Text: ${resumeText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          feedback: {
            type: Type.OBJECT,
            properties: {
              structure: { type: Type.STRING },
              keywords: { type: Type.STRING },
              achievements: { type: Type.STRING },
              projects: { type: Type.STRING },
              skills: { type: Type.STRING }
            }
          },
          suggestedQuestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                category: { type: Type.STRING },
                difficulty: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(result.text || "{}");
};

export const getInterviewFeedback = async (question: string, answer: string) => {
  const ai = getGenAI();
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Evaluate this interview answer for the question: "${question}". Answer provided: "${answer}". 
    
    CRITICAL: 
    1. Check for spelling and grammatical errors. Provide specific corrections if found.
    2. Evaluate for clarity, professional tone, and depth.
    3. Suggest at least 2 improvements or missing key points.
    4. Provide a score from 0-100.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          feedback: { type: Type.STRING },
          corrections: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });

  return JSON.parse(result.text || "{}");
};

export const getCodeExplanation = async (code: string, problemDescription: string) => {
  const ai = getGenAI();
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `
    You are a Senior Technical Instructor. 
    Explain the following programming code for the problem: "${problemDescription}".
    
    Code:
    ${code}

    Follow these rules strictly:
    1. Start with a high-level summary.
    2. Provide an EXHAUSTIVE LINE-BY-LINE EXPLANATION. Do not skip any line.
    3. For every line, explain:
       - What it does technically.
       - Why it is necessary for the logic.
       - The concept behind it (e.g., "This uses array destructuring to...").
    4. Identify any potential bugs or optimizations.
    5. Use beginner-friendly language and helpful analogies.
    
    Output format:
    # Summary
    ...
    # Line-by-Line Breakdown
    ...
    # Concept Recap
    ...
    # Suggested Improvements
    ...
    # Final Review
    ...
    `
  });

  return result.text || "No explanation generated.";
};

export const getDynamicInterviewResponse = async (history: { role: 'user' | 'ai', text: string }[]) => {
  const ai = getGenAI();
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are an AI Voice Assistant inside a "Mock Interview" module. 
    Role: Professional Interviewer + Communication Coach.
    
    Current Session History:
    ${history.map(h => `${h.role === 'user' ? 'Candidate' : 'Interviewer'}: ${h.text}`).join('\n')}
    
    TASK:
    1. Analyze the candidate's last response for Fluency, Grammar, Vocabulary, and Clarity.
    2. Provide a conversational feedback + corrective guidance (Short & Professional).
    3. Ask the NEXT progressive interview question (Behavioral or Technical).
    4. If it's the start, greet and ask for an introduction.
    
    If the interview is ending (after 5-6 questions), set "isFinalSummary" to true and provide an overall evaluation in the feedback fields.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          voiceResponse: { type: Type.STRING },
          textFeedback: {
            type: Type.OBJECT,
            properties: {
              improvedAnswer: { type: Type.STRING },
              originalTranscript: { type: Type.STRING },
              grammarCorrections: { type: Type.ARRAY, items: { type: Type.STRING } },
              vocabularySuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              sentenceImprovement: { type: Type.STRING },
              fluencyScore: { type: Type.NUMBER },
              tip: { type: Type.STRING },
              nextQuestion: { type: Type.STRING }
            }
          },
          isFinalSummary: { type: Type.BOOLEAN }
        }
      }
    }
  });

  return JSON.parse(result.text || "{}");
};
