
import axios from "axios";
export const fetchNews = async (q) => {
    const r = await axios.get(`http://localhost:5000/api/news/${q}`);
    return r.data;
};
