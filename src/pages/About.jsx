import React, { useState } from "react";

// Dictionnaire pour stocker le contenu de la page About
const aboutContent = {
  title: "À propos de GALA",
  subtitle: "Une plateforme qui relie producteurs et consommateurs",
  description:
    "GALA est une boutique numérique innovante qui met en avant la traçabilité, la certification et la transparence des produits agricoles et artisanaux. Notre objectif est de donner aux producteurs un espace moderne et sécurisé pour valoriser leur travail, tout en offrant aux consommateurs une expérience de confiance et de simplicité.",
  mission:
    "Notre mission est de transformer la relation entre producteurs et consommateurs en favorisant la confiance, l’authenticité et la durabilité.",
  vision:
    "Nous croyons en un futur où chaque produit raconte une histoire vérifiable, transparente et certifiée.",
};

const About = ({ navigate }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>
        {aboutContent.title}
      </h1>
      <h2 style={{ fontSize: "1.2rem", marginBottom: "1.5rem", color: "#555" }}>
        {aboutContent.subtitle}
      </h2>
      <p style={{ fontSize: "1rem", lineHeight: "1.6", marginBottom: "1rem" }}>
        {aboutContent.description}
      </p>

      {showMore && (
        <>
          <h3 style={{ fontSize: "1.3rem", marginTop: "1.5rem", fontWeight: "600" }}>
            Mission
          </h3>
          <p style={{ fontSize: "1rem", marginBottom: "1rem" }}>{aboutContent.mission}</p>

          <h3 style={{ fontSize: "1.3rem", marginTop: "1.5rem", fontWeight: "600" }}>
            Vision
          </h3>
          <p style={{ fontSize: "1rem", marginBottom: "1.5rem" }}>{aboutContent.vision}</p>
        </>
      )}

      <button
        onClick={() => setShowMore(!showMore)}
        style={{
          padding: "0.7rem 1.5rem",
          borderRadius: "8px",
          border: "none",
          background: "#4CAF50",
          color: "white",
          fontSize: "1rem",
          cursor: "pointer",
          marginRight: "1rem",
        }}
      >
        {showMore ? "Voir moins" : "En savoir plus"}
      </button>

      <button
        onClick={() => navigate("/")}
        style={{
          padding: "0.7rem 1.5rem",
          borderRadius: "8px",
          border: "none",
          background: "#2196F3",
          color: "white",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Retour à l’accueil
      </button>
    </div>
  );
};

export default About;
