import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id) || item.id === id);

  if (!product) {
    return <h2>Product not found.</h2>;
  }

  return (
    <div className="placeholder-page">
      <img src={product.image} alt={product.name} width="300" />
      <h1>{product.name}</h1>
      <h2>₦{product.price.toLocaleString("en-NG")}</h2>
      <p>{product.description || product.category}</p>
      <p>Condition: {product.condition}</p>
      <p>University: {product.university}</p>
      <p>Seller: {product.seller}</p>
    </div>
  );
}

export default ProductDetails;