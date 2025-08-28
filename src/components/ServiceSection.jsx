import React from "react";

// Données des services (tu peux déplacer dans un fichier assets si besoin)
const servicesData = [
  {
    img: "/images/icon1.png",
    title: "Ingrédients Frais",
    desc: "Nous sélectionnons les meilleurs ingrédients frais, bio et locaux pour vos plats.",
  },
  {
    img: "/images/icon2.png",
    title: "Recettes Authentiques",
    desc: "Des recettes de qualité, soigneusement préparées pour ravir vos papilles.",
  },
  {
    img: "/images/icon3.png",
    title: "Clients Satisfaits",
    desc: "Des milliers de clients heureux grâce à notre savoir-faire et nos produits.",
  },
  {
    img: "/images/icon4.png",
    title: "Menu Végétalien",
    desc: "Une offre variée et savoureuse adaptée aux préférences végétaliennes.",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section border-btm py-40"style={{
      paddingTop: "8vh",
      paddingBottom:"8vh",
      borderTop: "solid 1px rgb(1e,1e,1e,0.2)"
    }}>
      <div className="container">
        <div className="services-box">
          <div className="row" style={{ display: "flex", flexWrap: "wrap" }}>
            {servicesData.map(({ img, title, desc }, index) => (
              <div
                key={index}
                className="col-lg-3 col-md-6"
                style={{
                  flex: "1 1 25%", // 4 colonnes sur grand écran
                  padding: "0 15px",
                  boxSizing: "border-box",
                  marginBottom: "30px",
                  minWidth: "280px", // Pour responsivité minimum
                }}
              >
                <div className="services-post" style={{ textAlign: "center", padding: "0 20px" }}>
                  <img
                    src={img}
                    alt={title}
                    style={{ marginBottom: "20px", maxWidth: "80px", height: "auto" }}
                    loading="lazy"
                  />
                  <h3 style={{ fontWeight: "700", marginBottom: "10px", fontSize: "1.3rem" }}>{title}</h3>
                  <p style={{ color: "#555", fontSize: "1rem", lineHeight: "1.4" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
