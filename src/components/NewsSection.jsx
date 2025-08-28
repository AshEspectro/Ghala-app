// src/NewsSection.jsx
import React from "react";
import { getAllPosts } from "../data/blogData";

export default function NewsSection({ navigate }) {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section
      style={{
        padding: "80px 0",
        background: "#111 url('upload/banners/ban7.jpg') center center / cover no-repeat",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
        <div style={{ textAlign: "center", color: "#fff", marginBottom: 32 }}>
          <h2 style={{ fontSize: 34, marginBottom: 8 }}>Actualités & Éducation</h2>
          <span style={{ fontSize: 16 }}>Mini-articles et vidéos sur l'alimentation locale</span>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
          {posts.map((post) => (
            <article
              key={post.id}
              style={{
                background: "#fff",
                width: "min(360px, 30vw)",
                flex: "1 1 calc(33% - 20px)",
                borderRadius: 8,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/blog/${post.id}`)}
            >
              <img src={post.img} alt={post.title} style={{ width: "100%", height: 180, objectFit: "cover" }} />
              <div style={{ padding: 20, flex: "1 1 auto", display: "flex", flexDirection: "column" }}>
                <h3 style={{ margin: 0, color: "#005c37" }}>{post.title}</h3>
                <p style={{ color: "#444", marginTop: 10, flex: "1 1 auto" }}>{post.excerpt}</p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
                  <div style={{ color: "#777", fontSize: 13 }}>
                    {post.date} · {post.comments} commentaires
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/blog/${post.id}`); }}
                    style={{
                      background: "#6f951a",
                      color: "#fff",
                      padding: "8px 12px",
                      borderRadius: 6,
                      border: "none",
                      fontWeight: 700,
                    }}
                  >
                    Lire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: "center", paddingTop: 48 }}>
          <button
            onClick={() => navigate("/blog")}
            style={{
              background: "#005c37",
              color: "#fff",
              padding: "12px 22px",
              borderRadius: 6,
              border: "none",
              fontWeight: 700,
            }}
          >
            Voir tous les articles
          </button>
        </div>
      </div>
    </section>
  );
}
