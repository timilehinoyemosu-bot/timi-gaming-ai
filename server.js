
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json({ limit: "50kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/chat", async (req, res) => {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        reply: "OpenRouter key missing. Check Render Environment."
      });
    }

    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        reply: "Please type a message."
      });
    }

    const history = Array.isArray(req.body.history)
      ? req.body.history
          .filter(msg =>
            ["user", "assistant"].includes(msg.role) &&
            typeof msg.content === "string"
          )
          .slice(-20)
      : [];

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "TIMI GAMING AI"
        },
        body: JSON.stringify({
          model: "openrouter/free",
          messages: [
            {
  role: "system",
  content: `You are TIMI GAMING AI.

Your current mode is ${req.body.mode || "normal"}.

GAMING MODE: Focus on games, Free Fire, strategies, gaming tips and settings.

CODING MODE: Teach programming, explain code simply, and help build websites, apps and AI projects.

NORMAL MODE: Answer general questions clearly and helpfully.

SAVAGE MODE: Be funny, bold, playful and witty, but never cruel or insulting.

Always be friendly, smart and clear.
Remember the conversation context and answer follow-up questions properly.`
},
            ...history
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter Error:", response.status, data);

      return res.status(response.status).json({
        reply: "AI error " + response.status + ": " +
          (data.error?.message || "Request failed")
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    res.json({
      reply: reply || "TIMI received an empty response. Try again."
    });

  } catch (error) {
    console.error("Server Error:", error.message);

    res.status(500).json({
      reply: "Connection error. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("TIMI GAMING AI ONLINE ⚡");
});
