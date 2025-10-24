
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            question: {
                type: Type.STRING,
                description: 'La pregunta de la trivia.'
            },
            options: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING
                },
                description: 'Un array de 4 posibles respuestas.'
            },
            correctAnswer: {
                type: Type.STRING,
                description: 'La respuesta correcta, que debe ser una de las 4 opciones.'
            },
            category: {
                type: Type.STRING,
                description: 'La categoría de la pregunta (ej. Doblaje de Animación, Español Neutro).'
            }
        },
        required: ['question', 'options', 'correctAnswer', 'category']
    }
};

export const generateTriviaQuestions = async (): Promise<Question[]> => {
    const prompt = `
        Genera 10 preguntas de trivia únicas y desafiantes sobre el mundo del doblaje y la locución profesional en español.
        Las preguntas deben cubrir diversas categorías como:
        - Doblaje de Animación (personajes icónicos, actores de voz famosos en Latinoamérica y España)
        - Sonorización de Publicidad (técnicas, jingles famosos)
        - Documentales y Narración (voces reconocidas, estilos de narración)
        - Español Neutro y Fonética (características, diferencias con otros acentos)
        - Curiosidades del doblaje internacional (datos interesantes, récords, etc.)
        
        Para cada pregunta, proporciona exactamente 4 opciones de respuesta, donde solo una es la correcta.
        Asegúrate de que la respuesta correcta esté incluida en el array de opciones.
        El formato de salida debe ser un array de objetos JSON, siguiendo el schema proporcionado.
        No repitas preguntas.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.8, 
            },
        });
        
        const jsonText = response.text.trim();
        const questionsData = JSON.parse(jsonText);

        if (!Array.isArray(questionsData) || questionsData.length === 0) {
            throw new Error("La respuesta de la API no es un array de preguntas válido.");
        }

        return questionsData as Question[];

    } catch (error) {
        console.error("Error al generar preguntas con Gemini:", error);
        throw new Error("No se pudo conectar con el servicio de trivia. Por favor, revisa tu conexión o clave de API.");
    }
};
