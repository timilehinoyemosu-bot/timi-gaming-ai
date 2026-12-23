
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json());

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("TIMI GAMING AI ONLINE ⚡");
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await ai.responses.create({
      model: "gpt-4.1-mini",
      input: message
    });

    res.json({
      reply: response.output_text
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      reply: "AI error. Check server settings."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("TIMI AI ONLINE on port " + PORT);
});
