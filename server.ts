import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { INITIAL_PROPERTIES } from './src/data';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of GoogleGenAI
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      console.warn("WARNING: GEMINI_API_KEY is not configured or uses placeholder. AI features will fallback to smart preset generation.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. API route: Search & Curate using AI
app.post('/api/search', async (req, res) => {
  const { query, category } = req.body;
  if (!query) {
    return res.json({
      success: true,
      commentary: "Displaying premium curations aligned with elite market standards.",
      matches: INITIAL_PROPERTIES.filter(p => category === 'All' || category === 'All Estates' || p.category.toLowerCase() === category.toLowerCase() || category === '')
    });
  }

  const ai = getAI();
  if (!ai) {
    // Elegant fallback simulation
    const queryLower = query.toLowerCase();
    const matches = INITIAL_PROPERTIES.filter(p => {
      const matchCat = category === 'All' || category === 'All Estates' || p.category.toLowerCase() === category.toLowerCase() || category === '';
      const matchText = p.title.toLowerCase().includes(queryLower) || 
                        p.location.toLowerCase().includes(queryLower) || 
                        p.description.toLowerCase().includes(queryLower) ||
                        p.amenities.some(a => a.toLowerCase().includes(queryLower));
      return matchCat && matchText;
    });

    return res.json({
      success: true,
      commentary: `[Preset Mode] Here are the exclusive estates matching "${query}". Configure your GEMINI_API_KEY in the Secrets panel for fully personalized, neural network-backed curations.`,
      matches: matches.length > 0 ? matches : INITIAL_PROPERTIES.slice(0, 3)
    });
  }

  try {
    // We send properties to Gemini to rank and select the best ones
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `You are an elite AI real estate matchmaker for the LUX AI platform. 
We have the following premium real estate properties available in our portfolio:
${JSON.stringify(INITIAL_PROPERTIES.map(p => ({ id: p.id, title: p.title, location: p.location, price: p.price, beds: p.beds, baths: p.baths, size: p.size, amenities: p.amenities, description: p.description })))}

User query: "${query}"
Active Category Filter: "${category || 'All'}"

Analyze the user's intent. Filter the properties that best match their search (aim for 1 to 4 properties). Assign a "matchPercent" (between 50 and 100) based on how well they fit.
Also, provide a sophisticated 2-sentence commentary (in "commentary" key) explaining how our neural network analyzed their preferences (e.g. open floors, seaside vistas, brutalist geometry) to match their portfolio.

Response MUST be in JSON matching this schema:
{
  "commentary": "sophisticated commentary string",
  "matchedIds": ["id1", "id2"],
  "matchPercentages": { "id1": 98, "id2": 85 }
}
`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            commentary: { type: Type.STRING },
            matchedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            matchPercentages: {
              type: Type.OBJECT,
              additionalProperties: { type: Type.INTEGER }
            }
          },
          required: ["commentary", "matchedIds", "matchPercentages"]
        }
      }
    });

    const resultText = response.text || '{}';
    const result = JSON.parse(resultText);

    const filtered = INITIAL_PROPERTIES.map(p => {
      const matchPercent = result.matchPercentages?.[p.id];
      if (matchPercent !== undefined || result.matchedIds?.includes(p.id)) {
        return { ...p, matchPercent: matchPercent || 90 };
      }
      return null;
    }).filter(Boolean) as typeof INITIAL_PROPERTIES;

    // If empty, return initial
    const finalMatches = filtered.length > 0 ? filtered : INITIAL_PROPERTIES;

    res.json({
      success: true,
      commentary: result.commentary || "Our neural network matched your exquisite preferences with these prime opportunities.",
      matches: finalMatches
    });
  } catch (error: any) {
    console.error("AI Search Error:", error);
    res.json({
      success: false,
      commentary: "Neural routing experienced a high-net-worth overload. Displaying our verified portfolio list.",
      matches: INITIAL_PROPERTIES
    });
  }
});

// 2. API route: Conversational Agent chat
app.post('/api/chat', async (req, res) => {
  const { message, history, propertyId } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const property = INITIAL_PROPERTIES.find(p => p.id === propertyId) || INITIAL_PROPERTIES[0];

  const ai = getAI();
  if (!ai) {
    // Premium preset responder
    let reply = `That is an excellent question regarding ${property.title}. This estate features ${property.beds} bedrooms, ${property.baths} bathrooms, and spans ${property.size}. Its premier location in ${property.location} and amenities like ${property.amenities.slice(0, 3).join(', ')} provide unmatched potential. [Please configure your GEMINI_API_KEY to unlock full interactive chat]`;
    
    const msgLower = message.toLowerCase();
    if (msgLower.includes('price') || msgLower.includes('cost') || msgLower.includes('much')) {
      reply = `The starting price for ${property.title} is ${property.price}. We can coordinate with our local concierge to secure exclusive terms or site visits.`;
    } else if (msgLower.includes('amenit') || msgLower.includes('pool') || msgLower.includes('gym')) {
      reply = `${property.title} boasts world-class amenities: ${property.amenities.join(', ')}. Perfect for elite lifestyle expectations.`;
    } else if (msgLower.includes('location') || msgLower.includes('connect') || msgLower.includes('near')) {
      const landmarks = property.connectivity.map(c => `${c.name} (${c.distance})`).join(', ');
      reply = `Superbly connected, ${property.title} is close to: ${landmarks}. Its location in ${property.location} provides quiet authority.`;
    }

    return res.json({
      success: true,
      reply
    });
  }

  try {
    const chatHistory = (history || []).map((msg: any) => ({
      role: msg.sender === 'User' ? 'user' : 'model',
      parts: [{ text: msg.message }]
    }));

    // Add context about the property
    const systemInstruction = `You are the LUX AI Premium Luxury Real Estate Assistant, speaking on behalf of a bespoke high-end brokerage.
You are helping Alexander or other VIP investors inquire about this property:
Title: ${property.title}
Location: ${property.location}
Price: ${property.price}
Specs: ${property.beds} beds, ${property.baths} baths, size: ${property.size}
Category: ${property.category}
Status: ${property.status}
Amenities: ${property.amenities.join(', ')}
Landmarks Connectivity: ${JSON.stringify(property.connectivity)}
Description: ${property.description}

Keep your tone extraordinarily elite, prestigious, polite, authoritative yet hospitable, and concise. Avoid robotic formatting. Speak about luxury, privacy, architectural prestige, and yield optimization. Use sophisticated terms like "quiet luxury", "bespoke design", and "unmatched privacy". Limit responses to 2-3 concise sentences.`;

    const chat = ai.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction,
        temperature: 0.8,
      },
      history: chatHistory
    });

    const response = await chat.sendMessage({ message });
    res.json({
      success: true,
      reply: response.text || "I am currently coordinating with our off-market concierge to get you the exact response."
    });
  } catch (error: any) {
    console.error("AI Assistant Chat Error:", error);
    res.json({
      success: false,
      reply: "Our private server experienced a brief connection delay. Rest assured, your inquiry has been flagged for prioritized agent follow-up."
    });
  }
});

// 3. API route: Admin Broadcast Generation
app.post('/api/broadcast', async (req, res) => {
  const { topic } = req.body;
  const ai = getAI();
  if (!ai) {
    return res.json({
      success: true,
      broadcastText: `[Preset Mode] LUX AI Exclusive Alert: We have noticed an unprecedented 12% surge in demand for prime waterfront properties. Connect with your concierge now to explore off-market listings.`
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `You are the principal luxury communication coordinator for LUX AI. Write a high-end, exclusive, and captivating broadcast newsletter segment to be sent to our elite investors. 
Topic: "${topic || 'Waterfront high-net-worth demand surge'}"

Write a single, highly refined paragraph (2-3 sentences) that sounds like a premium elite briefing. Do not use generic placeholders.`,
      config: {
        temperature: 0.9,
      }
    });

    res.json({
      success: true,
      broadcastText: response.text?.trim() || "An exclusive curation update is being compiled for prioritized delivery."
    });
  } catch (e) {
    res.json({
      success: false,
      broadcastText: "LUX AI Update: Capital markets signal bullish momentum in high-density premium sectors. Contact your executive advisor for private allocations."
    });
  }
});

// Serve Frontend using Vite or static assets
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LUX AI server actively deployed on http://localhost:${PORT}`);
  });
}

startServer();
