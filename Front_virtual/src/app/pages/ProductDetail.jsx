import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import { useCart } from "../features/cart/useCart";

export default function ProductDetail() {
  const { id } = useParams();
  const addItem = useCart((s) => s.addItem);
  const [qty, setQty] = useState(1);

  const { data: p, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => (await api.get(`/products/${id}`)).data,
  });

  if (isLoading) return <div>Cargando...</div>;
  if (isError) return <div>Error cargando producto</div>;

  const imageUrl = p.images?.[0]?.url;

  const cartProduct = {
    id: p.id,
    title: p.title,
    price: p.price,
    image: imageUrl,
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16 }}>
      <div style={{ border: "1px solid #333", borderRadius: 12, padding: 12 }}>
        <img
          src={imageUrl}
          alt={p.title}
          style={{ width: "100%", height: 380, objectFit: "cover", borderRadius: 12 }}
        />
      </div>

      <div style={{ border: "1px solid #333", borderRadius: 12, padding: 12 }}>
        <h2 style={{ marginTop: 0 }}>{p.title}</h2>
        <p style={{ opacity: 0.9 }}>{p.description}</p>

        <h3 style={{ margin: "14px 0" }}>${p.price.toLocaleString("es-CO")}</h3>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span>Cantidad:</span>
          <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
          <input
            value={qty}
            onChange={(e) => setQty(Number(e.target.value || 1))}
            style={{ width: 60, textAlign: "center" }}
          />
          <button onClick={() => setQty((q) => q + 1)}>+</button>
        </div>

        <button
          onClick={() => addItem(cartProduct, qty)}
          style={{ marginTop: 12, width: "100%", padding: 10, cursor: "pointer" }}
        >
          Agregar al carrito
        </button>

        <Link to="/cart" style={{ display: "block", marginTop: 10 }}>
          Ir al carrito →
        </Link>

        <div style={{ marginTop: 12 }}>
          <Link to="/">← Volver</Link>
        </div>
      </div>
    </div>
  );
}
