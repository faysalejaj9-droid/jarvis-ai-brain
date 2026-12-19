
import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
  origin: "https://magical-moxie-4fbf81.netlify.app"
}));

app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const message = String(req.body.message || "");

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: "তুমি JARVIS AI। বাংলায় মিষ্টি, যত্নশীল, বুদ্ধিমান ও বন্ধুসুলভ ভঙ্গিতে কথা বলবে।"
            },
            {
              role: "user",
              content: message
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({
        error: "AI connection failed"
      });
    }

    const reply = data.choices?.[0]?.message?.content || "উত্তর পাওয়া যায়নি।";

    res.json({ reply });

  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/", (req, res) => {
  res.send("JARVIS AI is running!");
});

app.listen(process.env.PORT || 3000);
