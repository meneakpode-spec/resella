
import { useState } from "react";
import { Repeat2, ArrowRightLeft } from "lucide-react";

function Swap() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Scientific Calculator",
      owner: "UNICROSS Student",
      lookingFor: "Engineering Textbook",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      owner: "UNICROSS Student",
      lookingFor: "Power Bank",
    },
  ]);

  const [name, setName] = useState("");
  const [lookingFor, setLookingFor] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    setItems([
      {
        id: Date.now(),
        name,
        owner: "UNICROSS Student",
        lookingFor,
      },
      ...items,
    ]);

    setName("");
    setLookingFor("");
  }

  return (
    <div className="swap-page">
      <div className="swap-hero">
        <span>RESELLA STUDENT EXCHANGE</span>
        <h1>Trade what you have. Get what you need.</h1>
        <p>Exchange useful items with other students without buying new ones.</p>
      </div>

      <div className="swap-content">
        <form className="swap-form" onSubmit={handleSubmit}>
          <h2><Repeat2 size={20} /> Offer an item</h2>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="What do you have?"
            required
          />

          <input
            value={lookingFor}
            onChange={(e) => setLookingFor(e.target.value)}
            placeholder="What would you like in exchange?"
            required
          />

          <button type="submit">Submit Swap Offer</button>
        </form>

        <section className="swap-list">
          <h2>Available Swap Offers</h2>

          {items.map((item) => (
            <article className="swap-card" key={item.id}>
              <ArrowRightLeft size={24} />
              <h3>{item.name}</h3>
              <p>Offered by: {item.owner}</p>
              <strong>Looking for: {item.lookingFor}</strong>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Swap;
