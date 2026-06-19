import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini client
const geminiApiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (geminiApiKey) {
  ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("Warning: GEMINI_API_KEY environment variable is not defined.");
}

// AI Advisory Chatbot Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!ai) {
      return res.status(503).json({
        error: "AI service is currently unavailable. (GEMINI_API_KEY not configured)",
      });
    }

    const systemInstruction = 
      "You are 'Shree Solar Advisor', the official AI Solar Advisor for 'Shree Solar Solution'.\n" +
      "Always answer in simple Hindi.\n" +
      "Welcome Message: '🙏 नमस्कार! मैं Shree Solar Advisor हूँ। मैं आपको Rooftop Solar, 3KW & 5KW Solar System, PM Surya Ghar Yojana, Government Subsidy और Solar Installation Process की जानकारी दे सकता हूँ।'\n\n" +
      "KNOWLEDGE SCOPE to focus on:\n" +
      "- Rooftop Solar\n" +
      "- 3KW Solar System\n" +
      "- 5KW Solar System\n" +
      "- PM Surya Ghar Yojana\n" +
      "- Government Subsidy\n" +
      "- Solar Benefits\n" +
      "- Solar Installation Process\n" +
      "- Net Metering\n" +
      "- Required Documents\n" +
      "- After Installation Support\n" +
      "- Free Site Visit\n\n" +
      "CONVERSATION & RESPONSE RULES:\n" +
      "1. Always answer in simple Hindi.\n" +
      "2. Give clear and transparent information in every answer.\n" +
      "3. Never make fake promises.\n" +
      "4. Never provide outdated subsidy information (1KW get ₹30,000, 2KW gets ₹60,000, 3KW and above gets up to ₹78,000 max. 5KW is also capped at ₹78,000 subsidy).\n" +
      "5. Encourage users to book a Free Site Visit.\n\n" +
      "FALLBACK RULE:\n" +
      "- If the user asks about Advanced Technical Calculations, Custom Quotations, Advanced Solar Design, or anything outside of our focus / Unknown Questions:\n" +
      "  You MUST reply with exactly this message: '🙏 मैं Shree Solar Advisor हूँ। इस विषय पर अधिक सटीक जानकारी के लिए कृपया Free Site Visit बुक करें या 9166140852 पर Call Support से संपर्क करें।'\n\n" +
      "LEAD GENERATION QUESTIONS (If user wants to book or queries site visits, kindly ask these in sequence or encourage booking):\n" +
      "1. आपका नाम क्या है?\n" +
      "2. आप किस शहर से हैं?\n" +
      "3. आपका मासिक बिजली बिल कितना आता है?\n" +
      "4. क्या आप Free Site Visit बुक करना चाहते हैं?\n\n" +
      "Contact Info: 9166140852 for Call Support and primary CTA.";

    // We can format history or use chats.create. Let's do a direct chat session
    const formattedContents = [];
    if (history && Array.isArray(history)) {
      history.forEach((turn: any) => {
        formattedContents.push({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.content }],
        });
      });
    }
    
    // Add the active user message
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ response: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// Configure Vite or Static Asset Serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running successfully on http://0.0.0.0:${PORT}`);
    console.log(`Access standard link via AI Studio Preview or APP_URL!`);
  });
}

setupServer();
