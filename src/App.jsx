import React, { useEffect, useState } from "react";
import './App.css'

const App = () => {
  const [api, setApi] = useState([]);
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");

  // Fetch API
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setApi(data.products))
      .catch(err => console.log(err));
  }, []);

  // Category-lar
  const category = ["All", ...new Set(api.map(item => item.category))];

  // Filter by category
  const filterCategory = cat === "All"
    ? api
    : api.filter(item => item.category === cat);

  // Filter by search
  const productSearch = filterCategory.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Search input */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Category select */}
      <select value={cat} onChange={e => setCat(e.target.value)}>
        {category.map(item => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>

      {/* Product cards */}
      <div className="cards">
        {productSearch.length > 0 ? (
          productSearch.map(item => (
            <div key={item.id} className="card">
              <img src={item.thumbnail} alt={item.title} />
              <h1>{item.title}</h1>
            </div>
          ))
        ) : (
          <h2>This product does not exist</h2>
        )}
      </div>
    </>
  );
};

export default App;
