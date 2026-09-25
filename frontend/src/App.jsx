
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NewsList from "./components/NewsList";
import Loader from "./components/Loader";
import { fetchNews } from "./utils/api";

export default function App(){
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [query, setQuery] = useState("India");

    const load = async () => {
        setLoading(true);
        const data = await fetchNews(query);
        setArticles(data);
        document.title = `${query} News - InsideOUT`;
        setLoading(false);
    };

    useEffect(()=>{ load(); }, [query]);

    return <>
        <Navbar setQuery={setQuery} />
        {loading ? <Loader/> : <NewsList articles={articles}/>}
    </>;
}
