import axios from 'axios';

const OPENROUTER_BASE_URL = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';

export async function getSakhiChatResponse(message: string): Promise<string> {
    const apiKey = process.env.OPENROUTER_API_KEY;
    
    if (!apiKey) {
        console.error("OPENROUTER_API_KEY is missing");
        return "I am currently undergoing maintenance. Please contact support if this is an emergency.";
    }

    const systemPrompt = "You are Sakhi, a helpful AI assistant for a college complaint system. You assist students with filing complaints, tracking cases, understanding categories, and providing guidance including sensitive cases.";
    
    const modelsToTry = [
        "google/gemini-2.0-flash-exp:free",
        "mistralai/mistral-7b-instruct:free",
        "cognitivecomputations/dolphin-mistral-24b-venice-edition:free"
    ];

    for (const model of modelsToTry) {
        try {
            const response = await axios.post(`${OPENROUTER_BASE_URL}/chat/completions`, {
                model: model,
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: message }
                ]
            }, {
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                }
            });

            if (response.data?.choices?.[0]?.message?.content) {
                return response.data.choices[0].message.content;
            }
        } catch (error) {
            console.error(`Error with model ${model}:`, error instanceof Error ? error.message : "Unknown error");
            // Continue to the next fallback model
        }
    }

    // If all models fail
    return "I am having trouble connecting right now. Please try again later.";
}
