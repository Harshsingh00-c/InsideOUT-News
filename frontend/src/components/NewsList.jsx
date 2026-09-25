
import NewsCard from "./NewsCard";
export default function NewsList({articles}){
    return <div className="container mt-4">
        <div className="row">
            {articles.map((a,i)=> <div className="col-md-4 mb-4" key={i}><NewsCard article={a}/></div>)}
        </div>
    </div>;
}
