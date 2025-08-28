import React from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const navigate = useNavigate();

  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f0f4f3"
    }}>
      <div style={{
        background: "white",
        padding: "2rem",
        borderRadius: "10px",
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
        textAlign: "center",
        width: "90%",
        maxWidth: "400px"
      }}>
        <h2 style={{ marginBottom: "1rem" }}>Connexion / Inscription</h2>
        <input type="text" placeholder="Email"
          style={{
            width: "100%", padding: "10px", marginBottom: "1rem",
            borderRadius: "5px", border: "1px solid #ccc"
          }}
        />
        <input type="password" placeholder="Mot de passe"
          style={{
            width: "100%", padding: "10px", marginBottom: "1.5rem",
            borderRadius: "5px", border: "1px solid #ccc"
          }}
        />

        <button
          onClick={() => navigate("/producteur")}
          style={{
            width: "100%",
            padding: "10px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            marginBottom: "1rem",
            cursor: "pointer"
          }}
        >
          Je suis Producteur
        </button>

        <button
          onClick={() => navigate("/utilisateur")}
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Je suis Utilisateur
        </button>
      </div>
    </section>
  );
}