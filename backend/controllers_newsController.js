
import axios from "axios";
import SearchLog from "../models/SearchLog.js";

const API_KEY = "05af217cf9af4fbeb4cdb83e8f4f14d2";
const url = "https://newsapi.org/v2/everything?q=";

export const getNews = async (req, res) => {
    try {
        const { query } = req.params;
        await SearchLog.create({ keyword: query });
        const response = await axios.get(`${url}${query}&apiKey=${API_KEY}`);
        res.json(response.data.articles);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch news" });
    }
};
