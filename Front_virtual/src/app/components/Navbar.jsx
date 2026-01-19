import { Link } from "react-router-dom";
import { useCart } from "../features/cart/useCart";
import { useAuth } from "../features/auth/useAuth";

export default function Navbar() {
  const count = useCart((s) => s.items.reduce((acc, i) => acc + i.qty, 0));

  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);

  return (
    <header
      style={{
        display: "flex",
        gap: 12,
        padding: 12,
        borderBottom: "1px solid #eee",
        alignItems: "center",
      }}
    >
      <Link to="/">Inicio</Link>
      <Link to="/cart">Carrito ({count})</Link>

      <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center" }}>
        {user ? (
          <>
          <Link to="/orders">Mis compras</Link>
            <span style={{ opacity: 0.9 }}>Hola, <b>{user.name}</b></span>
            <button onClick={logout} style={{ cursor: "pointer" }}>
              Salir
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </header>
  );
}
