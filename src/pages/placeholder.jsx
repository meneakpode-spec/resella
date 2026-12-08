
import { Construction } from "lucide-react";

function PlaceholderPage({ title, description }) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-icon">
        <Construction size={35} />
      </div>

      <span className="eyebrow">RESELLA MARKETPLACE</span>

      <h1>{title}</h1>

      <p>{description}</p>

      <span className="coming-soon">UNDER DEVELOPMENT</span>
    </section>
  );
}

export default PlaceholderPage;
