import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { api } from "../services/api";
import { useCart } from "../features/cart/useCart";
import Carousel from "../components/Carousel";

export default function Home() {
  const addItem = useCart((s) => s.addItem);


  const [params] = useSearchParams();
  const q = params.get("q") || "";

  const [debouncedQ, setDebouncedQ] = useState(q);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q), 250);
    return () => clearTimeout(t);
  }, [q]);

  const slides = [
    {
      src: "http://localhost:4000/images/banner4.jpg",
      title: "Ofertas de la semana",
      subtitle: "Aprovecha descuentos en tecnología",
    },
    {
      src: "http://localhost:4000/images/banner.jpg",
      title: "Audio y accesorios",
      subtitle: "Todo para tu setup",
    },
    {
      src: "http://localhost:4000/images/banner2.jpg",
      title: "Renueva tu estación",
      subtitle: "Monitores, teclados y más",
    },
  ];

  const { data, isFetching, isError } = useQuery({
    queryKey: ["products", debouncedQ],
    queryFn: async () => {
      const res = await api.get("/products", {
        params: { q: debouncedQ, limit: 12 },
      });
      return res.data;
    },
    keepPreviousData: true,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

  const items = data?.items ?? [];

  return (
    <>
      <Carousel slides={slides} />

      <main className="ml-page">
        <div className="ml-container">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h2 className="ml-section-title">Productos</h2>

            <div style={{ color: "rgba(255,255,255,.65)", minHeight: 20 }}>
              {isFetching ? "Buscando..." : isError ? "Error cargando productos" : null}
            </div>
          </div>

          {q ? (
            <div style={{ color: "rgba(255,255,255,.65)", marginBottom: 10 }}>
              Resultados para: <b>{q}</b>
            </div>
          ) : null}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {items.map((p) => {
              const imageUrl = p.images?.[0]?.url;

              return (
                <div
                  key={p.id}
                  style={{
                    border: "1px solid rgba(255,255,255,.08)",
                    background: "rgba(21,25,35,.7)",
                    padding: 12,
                    borderRadius: 14,
                  }}
                >
                  <Link to={`/p/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <img
                      src={imageUrl}
                      alt={p.title}
                      style={{
                        width: "100%",
                        height: 160,
                        objectFit: "cover",
                        borderRadius: 12,
                      }}
                    />
                    <div style={{ marginTop: 10, fontWeight: 700 }}>{p.title}</div>
                    <div style={{ marginTop: 4, color: "rgba(255,255,255,.85)" }}>
                      ${p.price.toLocaleString("es-CO")}
                    </div>
                  </Link>

                  <button
                    onClick={() =>
                      addItem({ id: p.id, title: p.title, price: p.price, image: imageUrl }, 1)
                    }
                    style={{
                      marginTop: 10,
                      width: "100%",
                      padding: 10,
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,.10)",
                      background: "rgba(255,255,255,.06)",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Agregar al carrito
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
