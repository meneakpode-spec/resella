
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";

function ProductCard({ product }) {
  function saveProduct(key) {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    const exists = saved.some((item) => item.id === product.id);

    if (!exists) {
      localStorage.setItem(key, JSON.stringify([...saved, product]));
      alert("Product saved successfully!");
    } else {
      alert("This product is already saved.");
    }
  }

  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image-link"
      >
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <h2>₦{product.price.toLocaleString("en-NG")}</h2>
        <p>{product.condition} · {product.university}</p>
        <small>Sold by {product.seller}</small>

        <div className="product-actions">
          <button onClick={() => saveProduct("resella-cart")}>
            <ShoppingCart size={17} /> Add to Cart
          </button>

          <button
            className="favourite-action"
            onClick={() => saveProduct("resella-favourites")}
            aria-label="Add to favourites"
          >
            <Heart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
