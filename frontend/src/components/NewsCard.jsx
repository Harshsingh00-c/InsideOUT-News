
export default function NewsCard({ article }){
    return <div className="card h-100 shadow">
        <img src={article.urlToImage} className="card-img-top" style={{height:"200px",objectFit:"cover"}}/>
        <div className="card-body">
            <h5>{article.title}</h5>
            <p>{article.description}</p>
            <small>{article.source.name} — {new Date(article.publishedAt).toLocaleString()}</small>
        </div>
        <button className="btn btn-dark m-3" onClick={()=>window.open(article.url,"_blank")}>Read More</button>
    </div>;
}
