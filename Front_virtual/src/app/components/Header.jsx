import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../features/cart/useCart";
import { useAuth } from "../features/auth/useAuth";

export default function Header({ onSearch }) {
  const navigate = useNavigate();
  const cartCount = useCart((s) => s.count());
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);

  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    navigate(`/?q=${encodeURIComponent(text)}`);


  };

  return (
    <header className="ml-header">
      <div className="ml-container ml-header__row">
        <Link to="/" className="ml-logo">
          FHC<span>Tecnlogies</span>
        </Link>

        <form className="ml-search" onSubmit={submit}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            
            placeholder="Buscar productos, marcas y más..."
          />
          <button type="submit" aria-label="Buscar">🔎</button>
        </form>

        <nav className="ml-actions">
          {user ? (
            <>
              <Link to="/orders" className="ml-link">Mis compras</Link>
              <span className="ml-user">Hola, <b>{user.name}</b></span>
              <button className="ml-btn" onClick={logout}>Salir</button>
            </>
          ) : (
            <>
              <Link to="/login" className="ml-link">Ingresar</Link>
              <Link to="/login" className="ml-link">Crear cuenta</Link>
            </>
          )}

          <Link to="/cart" className="ml-cart">
            🛒 <span className="ml-badge">{cartCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
