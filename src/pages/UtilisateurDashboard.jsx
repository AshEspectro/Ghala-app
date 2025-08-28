import React, { useState } from "react";

export default function UtilisateurDashboard() {
  const [panier] = useState([
    { title: "Tomates bio", price: 5 },
    { title: "Miel artisanal", price: 12 }
  ]);

  const totalAnnuel = panier.reduce((acc, p) => acc + p.price, 0);

  return (
    <section style={{ padding: "2rem", background: "#f9fafb", minHeight: "100vh" }}>
      <h2>Mon Panier</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {panier.map((p, i) => (
          <div key={i} style={{
            background: "white",
            borderRadius: "8px",
            padding: "1rem",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            width: "200px"
          }}>
            <h4>{p.title}</h4>
            <strong>{p.price} €</strong>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: "2rem",
        background: "#fff3cd",
        padding: "1rem",
        borderRadius: "8px"
      }}>
        <h3>Consommation annuelle</h3>
        <p>Total dépensé : <strong>{totalAnnuel} €</strong></p>
      </div>
    </section>
  );
}