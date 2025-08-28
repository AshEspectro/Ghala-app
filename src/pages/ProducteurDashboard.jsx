import React, { useState } from "react";

export default function ProducteurDashboard() {
  const [produits, setProduits] = useState([]);
  const [formData, setFormData] = useState({ img: "", title: "", price: "", desc: "" });

  const ajouterProduit = () => {
    if (!formData.title || !formData.price) return;
    setProduits([...produits, formData]);
    setFormData({ img: "", title: "", price: "", desc: "" });
  };

  return (
    <section style={{ padding: "2rem", background: "#f9fafb", minHeight: "100vh" }}>
      <h2>Tableau de bord Producteur</h2>

      {/* Formulaire */}
      <div style={{
        background: "white",
        padding: "1rem",
        borderRadius: "8px",
        marginBottom: "2rem",
        maxWidth: "500px"
      }}>
        <input
          type="text"
          placeholder="Image URL"
          value={formData.img}
          onChange={(e) => setFormData({ ...formData, img: e.target.value })}
          style={{ width: "100%", marginBottom: "0.5rem" }}
        />
        <input
          type="text"
          placeholder="Titre"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          style={{ width: "100%", marginBottom: "0.5rem" }}
        />
        <input
          type="number"
          placeholder="Prix"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          style={{ width: "100%", marginBottom: "0.5rem" }}
        />
        <textarea
          placeholder="Description"
          value={formData.desc}
          onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
          style={{ width: "100%", marginBottom: "0.5rem" }}
        />
        <button
          onClick={ajouterProduit}
          style={{
            background: "#28a745",
            color: "white",
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Ajouter produit
        </button>
      </div>

      {/* Liste produits */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {produits.map((p, i) => (
          <div key={i} style={{
            background: "white",
            borderRadius: "8px",
            overflow: "hidden",
            width: "250px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)"
          }}>
            {p.img && <img src={p.img} alt={p.title} style={{ width: "100%" }} />}
            <div style={{ padding: "1rem" }}>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <strong>{p.price} €</strong>
              <button style={{
                background: "#ffc107",
                border: "none",
                padding: "0.5rem",
                borderRadius: "5px",
                marginTop: "0.5rem",
                cursor: "pointer",
                display: "block"
              }}>
                Demander certification
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}