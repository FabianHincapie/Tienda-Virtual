import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../features/cart/useCart";
import { useAuth } from "../features/auth/useAuth";
import { api } from "../services/api";

export default function Cart() {
  const navigate = useNavigate();

  const items = useCart((s) => s.items);
  const removeItem = useCart((s) => s.removeItem);
  const setQty = useCart((s) => s.setQty);
  const clear = useCart((s) => s.clear);
  const total = useCart((s) => s.total());

  const token = useAuth((s) => s.token);

  const [loading, setLoading] = useState(false);

  const checkout = async () => {
    if (!token) {
      alert("Debes iniciar sesión para comprar.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        items: items.map((i) => ({
          productId: i.id,
          qty: i.qty,
        })),
      };

      // Si tu api.js ya tiene setAuthToken y se setea al loguear,
      // NO necesitas pasar headers aquí.
      const res = await api.post("/orders", payload);

      alert(`✅ Orden creada: ${res.data.id}`);
      clear();
      navigate("/orders"); // ir a "Mis compras"
    } catch (err) {
      console.log("STATUS:", err?.response?.status);
      console.log("DATA:", err?.response?.data);
      console.log("ERR:", err);
    
      const data = err?.response?.data;
      alert(data?.message || JSON.stringify(data) || err.message || "Error creando la orden");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div>
        <h2>Carrito</h2>
        <p>Tu carrito está vacío.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Carrito</h2>

      <div style={{ display: "grid", gap: 10 }}>
        {items.map((i) => (
          <div
            key={i.id}
            style={{
              border: "1px solid #333",
              padding: 12,
              borderRadius: 8,
              display: "flex",
              gap: 12,
            }}
          >
            <img
              src={i.image}
              alt={i.title}
              style={{ width: 90, height: 70, objectFit: "cover", borderRadius: 8 }}
            />

            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{i.title}</div>
              <div>${i.price.toLocaleString("es-CO")}</div>

              <div style={{ marginTop: 8, display: "flex", gap: 8, alignItems: "center" }}>
                <button onClick={() => setQty(i.id, i.qty - 1)}>-</button>
                <input
                  value={i.qty}
                  onChange={(e) => setQty(i.id, Number(e.target.value || 1))}
                  style={{ width: 50, textAlign: "center" }}
                />
                <button onClick={() => setQty(i.id, i.qty + 1)}>+</button>

                <button onClick={() => removeItem(i.id)} style={{ marginLeft: "auto" }}>
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr style={{ margin: "16px 0" }} />
      <h3>Total: ${total.toLocaleString("es-CO")}</h3>

      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={clear}>Vaciar carrito</button>
        <button onClick={checkout} disabled={loading} style={{ cursor: "pointer" }}>
          {loading ? "Comprando..." : "Comprar"}
        </button>
      </div>
    </div>
  );
}
