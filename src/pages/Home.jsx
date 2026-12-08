
import { useState } from "react";

import {
  Search,
  ArrowRight,
  BookOpen,
  Laptop,
  Shirt,
  Armchair,
  Package,
  Sparkles
} from "lucide-react";

import ProductCard from "../components/productcard";
import products from "../data/products";

function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    { name: "All", icon: Package },
    { name: "Electronics", icon: Laptop },
    { name: "Fashion", icon: Shirt },
    { name: "Books", icon: BookOpen },
    { name: "Hostel Essentials", icon: Armchair },
    { name: "Accessories", icon: Sparkles }
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="home-page">

      {/* WELCOME SECTION */}
      <section className="home-welcome">
        <div>
          <span className="eyebrow">WELCOME TO RESELLA</span>

          <h1>
            Your campus.
            <br />
            Your <span>marketplace.</span>
          </h1>

          <p>
            Discover affordable deals, sell what you no longer
            need, and connect with students around you.
          </p>

          <a href="#marketplace" className="primary-button">
            Explore Marketplace
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="welcome-card">
          <Sparkles size={30} />
          <h3>Buy smart. Sell easy.</h3>
          <p>Everything student life needs, in one place.</p>
        </div>
      </section>

      {/* CAMPUS INFORMATION */}
      <section className="home-campus">
        <div>
          <span className="eyebrow">YOUR CAMPUS COMMUNITY</span>
          <h2>Made for university life.</h2>
        </div>

        <div className="campus-info">
          <span>●</span>
          <div>
            <small>STARTING CAMPUS</small>
            <strong>UNICROSS, Calabar</strong>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
     <section className="home-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE CATEGORIES</span>
            <h2>What are you looking for?</h2>
            <p>Find what you need from your student community.</p>
          </div>
        </div>

        <div className="category-list">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                className={
                  activeCategory === category.name
                    ? "category-item active"
                    : "category-item"
                }
                onClick={() => setActiveCategory(category.name)}
              >
                <Icon size={22} />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* MARKETPLACE */}
      <section className="home-section" id="marketplace">
        <div className="section-heading product-heading">
          <div>
            <span className="eyebrow">STUDENT MARKETPLACE</span>
            <h2>Discover great deals.</h2>
            <p>Products available from your campus community.</p>
          </div>

          <div className="search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <div className="empty-state">
              <Package size={35} />
              <h3>No products found</h3>
              <p>Try another search or category.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WANTED BOARD */}
      <section className="home-wanted">
        <div>
          <span className="eyebrow">INTRODUCING WANTED BOARD</span>

          <h2>
            Can't find what you need?
            <br />
            <span>Let your campus know.</span>
          </h2>

          <p>
            Post what you're looking for and connect with
            students who might have it.
          </p>

          <a href="/wanted" className="wanted-button">
            Explore Wanted Board
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

    </div>
  );
}

export default Home;
