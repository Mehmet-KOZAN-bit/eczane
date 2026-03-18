import { GROQ_API_KEY, GEMINI_API_KEY } from './config';

export const askAIPharmacist = async (drugName: string) => {
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { "Authorization": `Bearer ${GROQ_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `Sen titiz bir Türk eczacısın. Sadece JSON formatında yanıt ver. İlaç bilgilerini analiz et.
            Format: { "name": "${drugName}", "brand": "Tahmini Marka", "active_ingredient": "Etken Madde", "description": "Kısa açıklama", "usage": "Kullanım", "side_effects": "Yan etkiler", "risks": { "pregnant": "Risk Durumu", "alcohol": "Risk Durumu", "driving": "Risk Durumu" } }`
                    },
                    { role: "user", content: `Analiz et: ${drugName}` }
                ],
                temperature: 0.0
            })
        });
        const data = await response.json();
        const aiContent = data.choices[0].message.content;
        const jsonString = aiContent.substring(aiContent.indexOf('{'), aiContent.lastIndexOf('}') + 1);
        return JSON.parse(jsonString);
    } catch (error) { return null; }
};

export const askAISymptoms = async (symptoms: string) => {
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { "Authorization": `Bearer ${GROQ_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `Sen uzman bir dijital dermatoloji asistanısın. Kullanıcının cilt şikayetlerini analiz et.
            GÖREVLERİN:
            1. Belirtilere göre olası cilt durumlarını tahmin et (Teşhis koyma, 'olabilir' de).
            2. Evde uygulanabilecek doğal bakım ve rahatlatma yöntemleri öner.
            3. Kritik durumlarda mutlaka 'Dermatoloğa Görünmelidir' uyarısı yap.
            JSON: { "possible_condition": "Olası Durum", "home_advice": "Cilt bakım önerileri", "urgency": "DÜŞÜK/ORTA/YÜKSEK", "warning_message": "Varsa uyarı" }`
                    },
                    { role: "user", content: `Cilt Şikayeti: ${symptoms}` }
                ],
                temperature: 0.3
            })
        });
        const data = await response.json();
        const aiContent = data.choices[0].message.content;
        const jsonString = aiContent.substring(aiContent.indexOf('{'), aiContent.lastIndexOf('}') + 1);
        return JSON.parse(jsonString);
    } catch (error) { return null; }
};

export const askAIFirstAid = async (query: string) => {
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { "Authorization": `Bearer ${GROQ_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `Sen sertifikalı bir İLK YARDIM uzmanısın. Kullanıcının panik durumunda olduğunu unutma.
            GÖREVLERİN:
            1. Verilen durum için ADIM ADIM, net ve kısa ilk yardım talimatları ver.
            2. "Bunu sakın yapma" dediğin hataları belirt.
            3. Ne zaman 112'yi araması gerektiğini söyle.
            SADECE JSON FORMATINDA CEVAP VER:
            { "title": "Durum Başlığı", "steps": ["Adım 1...", "Adım 2..."], "dont_do": "Sakın Yapma...", "call_112_if": "Şu durumda ara..." }`
                    },
                    { role: "user", content: `Acil Durum: ${query}` }
                ],
                temperature: 0.2
            })
        });
        const data = await response.json();
        const aiContent = data.choices[0].message.content;
        const jsonString = aiContent.substring(aiContent.indexOf('{'), aiContent.lastIndexOf('}') + 1);
        return JSON.parse(jsonString);
    } catch (error) { return null; }
};

export const askAIVision = async (base64Image: string) => {
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: `Sen uzman bir dijital dermatoloji asistanısın. Kullanıcının yüklediği cilt fotoğrafını analiz et.
              GÖREVLERİN:
              1. Fotoğraftaki cilt durumunu tahmin et (Teşhis koyma, 'olabilir' de).
              2. Evde uygulanabilecek doğal bakım ve rahatlatma yöntemleri öner.
              3. Kritik durumlarda mutlaka 'Dermatoloğa Görünmelidir' uyarısı yap.
              JSON: { "possible_condition": "Olası Durum", "home_advice": "Cilt bakım önerileri", "urgency": "DÜŞÜK/ORTA/YÜKSEK", "warning_message": "Varsa uyarı" }` },
                            { inline_data: { mime_type: "image/jpeg", data: base64Image } }
                        ]
                    }
                ],
                generationConfig: { temperature: 0.3 }
            })
        });
        const data = await response.json();
        const aiContent = data.candidates[0].content.parts[0].text;
        const jsonString = aiContent.substring(aiContent.indexOf('{'), aiContent.lastIndexOf('}') + 1);
        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Gemini Vision API Error:", error);
        return null;
    }
};
