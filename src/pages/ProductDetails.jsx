import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById } from "../api/products";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProductById(id)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(err.message || "Failed to fetch"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading product...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!product) return <div>Product not found.</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{product.title}</h2>
      <div style={{ display: "flex", gap: 20 }}>
        <img src={product.image} alt={product.title} style={{ width: 240, height: 240, objectFit: "contain" }} />
        <div>
          <p>{product.description}</p>
          <p>Category: {product.category}</p>
          <p>Price: ${product.price}</p>
          <Link to={`/order/${product.id}`}>
            <button>Order Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
