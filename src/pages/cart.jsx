
import { useState } from "react";
import { ShoppingBag, Trash2 } from "lucide-react";

function Cart() {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("resella-cart") || "[]")
  );

  function removeItem(id) {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("resella-cart", JSON.stringify(updated));
  }

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="saved-page">
      <h1><ShoppingBag /> My Shopping Cart</h1>
      <p>Products you've selected from the RESELLA marketplace.</p>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Explore the marketplace and add products you like.</p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="saved-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <strong>₦{Number(item.price).toLocaleString("en-NG")}</strong>
              </div>
              <button onClick={() => removeItem(item.id)} aria-label="Remove item">
                <Trash2 />
              </button>
            </div>
          ))}

          <div className="cart-total">
            <h2>Total: ₦{total.toLocaleString("en-NG")}</h2>
            <button onClick={() => alert("Checkout will be available in a future version.")}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
