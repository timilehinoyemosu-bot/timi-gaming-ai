
const express = require("express");
const OpenAI = require("openai");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("TIMI GAMING AI ONLINE ⚡");
});

app.post("/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        reply: "API key is missing on Render."
      });
    }

    const ai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        reply: "Please enter a message."
      });
    }

    const response = await ai.responses.create({
      model: "gpt-4.1-mini",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI ERROR:", error.message);

    res.status(500).json({
      reply: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("TIMI AI ONLINE on port " + PORT);
});
