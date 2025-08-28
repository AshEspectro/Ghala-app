// src/SingleBlog.jsx
import React from "react";
import { getPostById, getAllPosts } from "../data/blogData";

export default function SingleBlog({ id, navigate }) {
  const post = getPostById(id);

  if (!post) {
    return (
      <main style={{ minHeight: "60vh", padding: 40 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ color: "#005c37" }}>Article introuvable</h2>
          <p style={{ color: "#666" }}>L'article demandé n'existe pas ou a été déplacé.</p>
          <button onClick={() => navigate("/blog")} style={{ padding: "8px 12px", background: "#6f951a", color: "#fff", border: "none", borderRadius: 6 }}>Retour au blog</button>
        </div>
      </main>
    );
  }

  const related = getAllPosts().filter((p) => p.id !== post.id).slice(0, 3);

  function exportArticlePDF() {
    const html = `
      <html><head><meta charset="utf-8"><title>${post.title}</title>
      <style>
        body{font-family: Arial, Helvetica, sans-serif; color:#072b27; margin:22px;}
        h1{color:#005c37;}
        .muted{color:#666;}
        .content{white-space:pre-wrap; margin-top:12px;}
        .footer{margin-top:22px;color:#888;font-size:13px;}
        @media print { .no-print{ display:none; } }
      </style>
      </head>
      <body>
        <h1>${post.title}</h1>
        <div class="muted">${post.date} · ${post.author} · ${post.type}</div>
        <div style="margin-top:16px;"><img src="${post.img}" style="max-width:100%;height:auto;border-radius:6px;" /></div>
        <div class="content">${post.content}</div>
        <div class="footer">GALA — Éducation & Sensibilisation · ${new Date().toLocaleDateString()}</div>
        <div class="no-print" style="margin-top:20px;"><button onclick="window.print()" style="padding:8px 12px;background:#6f951a;color:#fff;border:none;border-radius:6px;cursor:pointer;">Imprimer / Enregistrer en PDF</button></div>
      </body></html>
    `;
    const w = window.open("", "_blank", "width=900,height=800");
    w.document.open();
    w.document.write(html);
    w.document.close();
    w.focus();
  }

  return (
    <main style={{ minHeight: "70vh", padding: 24, background: "#f7f6f2" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gap: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <button onClick={() => navigate("/blog")} style={{ color: "#005c37", textDecoration: "none", fontWeight: 700, background: "transparent", border: "none", cursor: "pointer" }}>← Retour au blog</button>
            <h1 style={{ margin: "12px 0 0", color: "#072b27" }}>{post.title}</h1>
            <div style={{ color: "#777", fontSize: 14 }}>{post.date} · {post.author} · {post.type}</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={exportArticlePDF} style={{ padding: "8px 12px", background: "#005c37", color: "#fff", border: "none", borderRadius: 6 }}>
              Exporter PDF
            </button>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ padding: "8px 12px", borderRadius: 6 }}>Haut</button>
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}>
          <img src={post.img} alt={post.title} style={{ width: "100%", height: 360, objectFit: "cover" }} />
          <div style={{ padding: 20 }}>
            <div style={{ color: "#444", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{post.content}</div>

            <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {(post.tags || []).map((t) => (
                <span key={t} style={{ background: "#eef6e9", color: "#225522", padding: "6px 10px", borderRadius: 999, fontSize: 13 }}>
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <aside>
          <h3 style={{ margin: "8px 0", color: "#005c37" }}>Articles connexes</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {related.map((r) => (
              <div key={r.id} onClick={() => navigate(`/blog/${r.id}`)} style={{ cursor: "pointer", textDecoration: "none", color: "inherit", width: 260 }}>
                <div style={{ background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 6px 14px rgba(0,0,0,0.04)" }}>
                  <img src={r.img} alt={r.title} style={{ width: "100%", height: 120, objectFit: "cover" }} />
                  <div style={{ padding: 12 }}>
                    <div style={{ fontWeight: 800, color: "#005c37" }}>{r.title}</div>
                    <div style={{ color: "#666", marginTop: 6, fontSize: 13 }}>{r.excerpt}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}
