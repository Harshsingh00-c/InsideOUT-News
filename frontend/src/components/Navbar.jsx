
import { useState } from "react";

export default function Navbar({ setQuery }){
    const cats = ["India","Technology","Sports","Finance","Entertainment","Health","Science"];
    const [term, setTerm] = useState("");

    const submit = (e) => {
        e.preventDefault();
        const q = term.trim();
        if(q.length === 0) return; // ignore empty searches
        setQuery(q);
        setTerm("");
    };

    return <nav className="navbar navbar-dark bg-dark p-3">
        <div className="container-fluid d-flex align-items-center gap-3">
            <h2 className="text-white m-0">InsideOUT News</h2>

            <form className="d-flex ms-3" onSubmit={submit} style={{maxWidth:400}}>
                <input
                    className="form-control"
                    type="search"
                    placeholder="Search news..."
                    aria-label="Search"
                    value={term}
                    onChange={(e)=>setTerm(e.target.value)}
                />
                <button className="btn btn-outline-light ms-2" type="submit">Search</button>
            </form>

            <ul className="navbar-nav flex-row gap-3 ms-auto mb-0">
                {cats.map(c => <li key={c} className="text-white" onClick={()=>setQuery(c)} style={{cursor:"pointer"}}>{c}</li>)}
            </ul>
        </div>
    </nav>;
}
