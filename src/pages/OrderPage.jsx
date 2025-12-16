
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../api/products";
import { useAuth } from "../context/AuthContext";

export default function OrderPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetchProductById(id).then((res) => setProduct(res.data));
  }, [id]);

  const placeOrder = (e) => {
    e.preventDefault();
    if (!user) return setStatus("You must be logged in to place an order.");
    // For assignment: simulate order placement. Real app would save to DB.
    const order = {
      productId: id,
      productTitle: product?.title,
      userEmail: user.email,
      quantity: qty,
      orderedAt: new Date().toISOString(),
    };
    console.log("ORDER:", order);
    setStatus("Order placed! (simulated) — check console.");
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Order: {product.title}</h2>
      <form onSubmit={placeOrder}>
        <label>
          Quantity:
          <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} />
        </label>
        <div style={{ marginTop: 12 }}>
          <button type="submit">Place Order</button>
        </div>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}

