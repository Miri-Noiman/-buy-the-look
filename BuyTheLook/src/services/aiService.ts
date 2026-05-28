import OpenAI from 'openai';
import { Product, UserProfile } from '../types';

const openai = new OpenAI({ apiKey: 'הכנס את המפתח שלך' });
export async function getAIRecommendations(products: Product[], userProfile: UserProfile) {
    try {

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "You are a personal fashion AI stylist. Select the top 5 most appropriate items for the user and provide a 1-sentence explanation for each. Respond strictly in JSON format as an array of objects under a 'recommendations' key."
                },

                {
                    role: "user",
                    content: `User Profile: ${JSON.stringify(userProfile)} \n\n Products: ${JSON.stringify(products)}`
                }
            ],
            response_format: { type: "json_object" } 
        });

        const rawContent = response.choices[0].message.content;

        if (!rawContent) {
           return [];
        }

        const parsedData = JSON.parse(rawContent);
        
        return parsedData.recommendations;

    } catch (error) {

        console.error("שגיאה בשירות ה-AI:", (error as Error).message);
        return null; 
    }
}

