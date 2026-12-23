
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/chat", async (req, res) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        reply: "AI key is missing. Check Render settings."
      });
    }

    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        reply: "Please type a message."
      });
    }

    const ai = new OpenAI({ apiKey });

    const response = await ai.responses.create({
      model: "gpt-4.1-mini",
      instructions: "You are TIMI GAMING AI, a friendly gaming assistant. Help users with Free Fire, gaming tips, technology, coding, and general questions. Be clear, smart, and friendly.",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      reply: "AI connection failed. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("TIMI GAMING AI ONLINE ⚡");
});
