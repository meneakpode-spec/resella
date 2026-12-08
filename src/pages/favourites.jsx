
import { useState } from "react";
import { Heart, Trash2 } from "lucide-react";

function Favourites() {
  const [items, setItems] = useState(() =>
    JSON.parse(localStorage.getItem("resella-favourites") || "[]")
  );

  function removeItem(id) {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    localStorage.setItem("resella-favourites", JSON.stringify(updated));
  }

  return (
    <div className="saved-page">
      <h1><Heart /> My Favourites</h1>
      <p>Your saved products are waiting for you.</p>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>No favourites yet</h2>
          <p>Tap the heart on any product to save it here.</p>
        </div>
      ) : (
        <div className="saved-grid">
          {items.map((item) => (
            <div className="saved-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <strong>₦{Number(item.price).toLocaleString("en-NG")}</strong>
              </div>
              <button onClick={() => removeItem(item.id)} aria-label="Remove favourite">
                <Trash2 />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;
