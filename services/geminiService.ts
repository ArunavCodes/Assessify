
import { GoogleGenAI, Type } from "@google/genai";
import type { QuizQuestion } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: {
        type: Type.STRING,
        description: 'The text of the multiple-choice question.',
      },
      options: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'An array of 4 possible answers.',
      },
      correctAnswer: {
        type: Type.STRING,
        description: 'The correct answer from the list of options.',
      },
    },
    required: ['question', 'options', 'correctAnswer'],
  },
};

export const createQuizFromContent = async (content: string): Promise<QuizQuestion[]> => {
  try {
    const prompt = `Analyze the following text and extract multiple-choice questions from it. If there are no direct MCQs, create them based on the text content. For each question, provide the question text, an array of 4 distinct options, and the correct answer. The correct answer must exactly match one of the options. Format your response as a JSON array that strictly adheres to the provided schema.

Text:
---
${content}
---
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    const quizData = JSON.parse(jsonText) as QuizQuestion[];

    // Validate data to ensure it's not empty and questions have options
    if (!Array.isArray(quizData) || quizData.length === 0) {
      throw new Error("Failed to generate quiz questions. The provided content might not be suitable.");
    }
    
    // Filter out any malformed questions
    const validQuizData = quizData.filter(q => q.question && q.options && q.options.length > 1 && q.correctAnswer);
    if(validQuizData.length === 0) {
        throw new Error("Generated data was invalid. Please check the source content.");
    }

    return validQuizData;

  } catch (error) {
    console.error("Error generating quiz:", error);
    if (error instanceof Error && error.message.includes("JSON")) {
      throw new Error("The AI failed to return valid JSON. Please try again with different content.");
    }
    throw new Error(`Failed to create quiz. ${error instanceof Error ? error.message : 'An unknown error occurred'}`);
  }
};
