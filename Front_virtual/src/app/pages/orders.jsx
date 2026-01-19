import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import { useAuth } from "../features/auth/useAuth";
import { Link } from "react-router-dom";

export default function Orders() {
  const token = useAuth((s) => s.token);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["orders-me"],
    enabled: !!token,
    queryFn: async () => (await api.get("/orders/me")).data,
  });

  if (!token) {
    return (
      <div>
        <h2>Mis compras</h2>
        <p>Debes iniciar sesión.</p>
        <Link to="/login">Ir a login</Link>
      </div>
    );
  }

  if (isLoading) return <div>Cargando órdenes...</div>;
  if (isError) return <div>Error cargando órdenes</div>;

  if (!data || data.length === 0) {
    return (
      <div>
        <h2>Mis compras</h2>
        <p>No tienes órdenes todavía.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Mis compras</h2>

      <div style={{ display: "grid", gap: 10 }}>
        {data.map((o) => (
          <div key={o.id} style={{ border: "1px solid #333", padding: 12, borderRadius: 10 }}>
            <div><b>Orden:</b> {o.id}</div>
            <div><b>Total:</b> ${Number(o.total).toLocaleString("es-CO")}</div>
            <div><b>Items:</b> {o.items?.length ?? 0}</div>
            <div><b>Estado:</b> {o.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
