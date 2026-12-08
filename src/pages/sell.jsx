
import { useState } from "react";
import { ImagePlus, PackagePlus } from "lucide-react";

function Sell() {
  const [imagePreview, setImagePreview] = useState("");
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    condition: "",
    description: "",
  });

  function handleChange(e) {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  }

  function handleImage(e) {
    const file = e.target.files[0];

    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert("Your product listing has been submitted successfully!");

    setProduct({
      name: "",
      price: "",
      category: "",
      condition: "",
      description: "",
    });

    setImagePreview("");
  }

  return (
    <div className="sell-page">
      <div className="sell-heading">
        <span className="eyebrow">START SELLING</span>
        <h1>List your product</h1>
        <p>Reach thousands of students looking for great deals.</p>
      </div>

      <form className="sell-form" onSubmit={handleSubmit}>
        <div className="image-upload">
          <label htmlFor="product-image">
            {imagePreview ? (
              <img src={imagePreview} alt="Product preview" />
            ) : (
              <>
                <ImagePlus size={35} />
                <strong>Upload product image</strong>
                <span>Choose a clear picture of your item</span>
              </>
            )}
          </label>

          <input
            id="product-image"
            type="file"
            accept="image/*"
            onChange={handleImage}
          />
        </div>

        <label>
          Product name
          <input
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="e.g. HP Laptop"
            required
          />
        </label>

        <label>
          Price (₦)
          <input
            name="price"
            type="number"
            min="1"
            value={product.price}
            onChange={handleChange}
            placeholder="Enter your selling price"
            required
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Choose a category</option>
            <option>Electronics</option>
            <option>Books</option>
            <option>Fashion</option>
            <option>Hostel Items</option>
            <option>Education</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Product condition
          <select
            name="condition"
            value={product.condition}
            onChange={handleChange}
            required
          >
            <option value="">Choose condition</option>
            <option>Brand New</option>
            <option>Used - Like New</option>
            <option>Used - Good</option>
          </select>
        </label>

        <label>
          Product description
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Tell buyers more about your product..."
            rows="5"
            required
          />
        </label>

        <button type="submit">
          <PackagePlus size={18} />
          Publish Listing
        </button>
      </form>
    </div>
  );
}

export default Sell;
