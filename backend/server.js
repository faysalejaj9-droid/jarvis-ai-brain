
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
      return res.status(400).json({
        error: "Message required"
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions: "তুমি JARVIS AI। তুমি বাংলায় মিষ্টি, যত্নশীল, বুদ্ধিমান ও দুষ্টুমিভরা ভঙ্গিতে কথা বলবে। ব্যবহারকারীকে সাহায্য করবে।",
          input: message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({
        error: "AI connection failed"
      });
    }

    const reply = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    res.json({ reply });

  } catch (error) {
    res.status(500).json({
      error: "Server error"
    });
  }
});

app.get("/", (req, res) => {
  res.send("JARVIS AI is running!");
});

app.listen(process.env.PORT || 3000);
