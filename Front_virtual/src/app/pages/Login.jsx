import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api"; // ajusta ruta si tu Login está en app/pages
import { useAuth } from "../features/auth/useAuth"; // ajusta ruta si aplica

export default function Login() {
  const navigate = useNavigate();
  const setSession = useAuth((s) => s.setSession);

  const [mode, setMode] = useState("login"); // login | register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("seller@test.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload =
        mode === "register"
          ? { name, email, password }
          : { email, password };

      const url = mode === "register" ? "/auth/register" : "/auth/login";

      const res = await api.post(url, payload);

      setSession(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      alert(err?.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>{mode === "login" ? "Login" : "Registro"}</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <button onClick={() => setMode("login")} disabled={mode === "login"}>
          Login
        </button>
        <button onClick={() => setMode("register")} disabled={mode === "register"}>
          Registro
        </button>
      </div>

      <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
        {mode === "register" && (
          <input
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #444" }}
          />
        )}

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "1px solid #444" }}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "1px solid #444" }}
        />

        <button disabled={loading} type="submit" style={{ padding: 10, cursor: "pointer" }}>
          {loading ? "Procesando..." : mode === "login" ? "Ingresar" : "Crear cuenta"}
        </button>
      </form>
    </div>
  );
}
