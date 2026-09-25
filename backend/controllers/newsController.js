import axios from "axios";
import SearchLog from "../models/SearchLog.js";

const API_KEY = process.env.NEWS_API_KEY || "pub_6d704efff27944a8b981c37c3da3ab46";
const url = "https://newsapi.org/v2/everything?q=";

export const getNews = async (req, res) => {
    try {
        const { query } = req.params;

        if (process.env.MONGO_URI) {
            try {
                await SearchLog.create({ keyword: query });
            } catch (dbErr) {
                console.warn("Search log skipped:", dbErr.message);
            }
        }

        const response = await axios.get(`${url}${query}&apiKey=${API_KEY}`);
        res.json(response.data.articles || []);
    } catch (err) {
        console.error("News fetch failed:", err.message);
        res.status(500).json({ error: "Failed to fetch news" });
    }
};
