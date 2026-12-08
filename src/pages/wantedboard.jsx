
import { useState } from "react";
import { Search, PlusCircle } from "lucide-react";

function WantedBoard() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      title: "Looking for a used laptop",
      category: "Electronics",
      budget: "₦250,000",
      location: "UNICROSS",
    },
    {
      id: 2,
      title: "Need a graphics calculator",
      category: "Education",
      budget: "₦15,000",
      location: "UNICROSS",
    },
  ]);

  const [form, setForm] = useState({
    title: "",
    category: "",
    budget: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      title: form.title,
      category: form.category,
      budget: `₦${Number(form.budget).toLocaleString("en-NG")}`,
      location: "UNICROSS",
    };

    setRequests([newRequest, ...requests]);
    setForm({ title: "", category: "", budget: "" });
  }

  return (
    <div className="wanted-page">
      <section className="wanted-hero">
        <span className="eyebrow">RESELLA WANTED BOARD</span>
        <h1>Can't find what you need?</h1>
        <p>Post what you're looking for. Let other students help you find it.</p>
      </section>

      <section className="wanted-content">
        <div className="wanted-form-card">
          <h2><PlusCircle size={20} /> Post a request</h2>

          <form onSubmit={handleSubmit}>
            <input
              placeholder="What are you looking for?"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            >
              <option value="">Choose category</option>
              <option>Electronics</option>
              <option>Books</option>
              <option>Fashion</option>
              <option>Hostel Items</option>
              <option>Education</option>
              <option>Other</option>
            </select>

            <input
              type="number"
              placeholder="Your budget in Naira"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              required
            />

            <button type="submit">Post Request</button>
          </form>
        </div>

        <div className="wanted-list">
          <h2>Student requests</h2>

          {requests.map((request) => (
            <article className="wanted-card" key={request.id}>
              <span>{request.category}</span>
              <h3>{request.title}</h3>
              <p>Budget: <strong>{request.budget}</strong></p>
              <small>{request.location} student</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default WantedBoard;
