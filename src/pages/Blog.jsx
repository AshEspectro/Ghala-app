// src/Blog.jsx
import React, { useMemo, useState } from "react";
import { getAllPosts } from "../data/blogData";

export default function Blog({ navigate }) {
  const all = getAllPosts();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return all.filter((p) => {
      if (filter !== "all" && p.type !== filter) return false;
      if (!t) return true;
      return p.title.toLowerCase().includes(t) || p.excerpt.toLowerCase().includes(t) || (p.tags || []).some((tag) => tag.includes(t));
    });
  }, [all, q, filter]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <main style={{ minHeight: "70vh", padding: "40px 16px", background: "#f9f7f2" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h1 style={{ margin: 0, color: "#005c37" }}>Blog GALA</h1>
            <p style={{ margin: "6px 0 0", color: "#556" }}>Articles, vidéos et guides sur alimentation durable.</p>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Rechercher..." style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #ddd", minWidth: 220 }} />
            <select value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }} style={{ padding: "8px 10px", borderRadius: 8 }}>
              <option value="all">Tous</option>
              <option value="Article">Articles</option>
              <option value="Vidéo">Vidéos</option>
            </select>
          </div>
        </header>

        <section style={{ display: "grid", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {slice.map((post) => (
              <article key={post.id} style={{ background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.06)", cursor: "pointer" }} onClick={() => navigate(`/blog/${post.id}`)}>
                <img src={post.img} alt={post.title} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                <div style={{ padding: 16 }}>
                  <h3 style={{ margin: "0 0 8px", color: "#005c37" }}>{post.title}</h3>
                  <p style={{ margin: 0, color: "#444" }}>{post.excerpt}</p>
                  <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <small style={{ color: "#777" }}>{post.date}</small>
                    <button onClick={(e) => { e.stopPropagation(); navigate(`/blog/${post.id}`); }} style={{ color: "#6f951a", fontWeight: 700, border: "none", background: "transparent" }}>Lire</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 12 }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: "8px 10px" }}>Préc</button>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {Array.from({ length: pages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} style={{ padding: "8px 10px", background: i + 1 === page ? "#005c37" : "#fff", color: i + 1 === page ? "#fff" : "#000", borderRadius: 6 }}>
                  {i + 1}
                </button>
              ))}
            </div>
            <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} style={{ padding: "8px 10px" }}>Suiv</button>
          </div>
        </section>
      </div>
    </main>
  );
}
