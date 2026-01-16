import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.static("public"));

app.get("/news", async (req, res) => {
  const { q, from, language, domain } = req.query;

  try {
    const response = await axios.get(
      "https://newsapi.org/v2/everything",
      {
        params: {
          q,
          from,
          language,
          domains: domain,
          apiKey: process.env.NEWS_API_KEY,
        },
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
