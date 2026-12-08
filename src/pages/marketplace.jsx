
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/productcard";
import products from "../data/products";

function Marketplace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Electronics",
    "Books",
    "Fashion",
    "Hostel Items",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category.toLowerCase() === category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="home-page marketplace-page">
      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">STUDENT MARKETPLACE</span>
            <h1>Explore the Marketplace</h1>
            <p>Find great deals from students around your campus.</p>
          </div>
        </div>

        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "category-item active"
                  : "category-item"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-heading">
          <h2>Available Products</h2>
          <span>{filteredProducts.length} products found</span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <SlidersHorizontal size={30} />
            <h3>No products found</h3>
            <p>Try another search or select a different category.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Marketplace;
