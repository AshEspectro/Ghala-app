import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { produitsBio } from "../assets/asset";

export default function PopularMenu() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  const length = produitsBio.length;

  // Auto-scroll toutes les 4 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? length - 1 : prev - 1));
  };

  // Scroll manuel pour centrer la carte active
  useEffect(() => {
    if (!sliderRef.current) return;
    const slider = sliderRef.current;
    const cardWidth =
      slider.querySelector(".popular-menu-post").offsetWidth + 30; // carte + gap
    slider.scrollTo({
      left: cardWidth * currentIndex,
      behavior: "smooth",
    });
  }, [currentIndex]);

  return (
    <section
      className="popular-menu-section"
      style={{
        paddingBottom: "12vh",
        position: "relative",
        overflowX: "hidden", // IMPORTANT : éviter overflow horizontal sur petit écran
      }}
    >
      <div
        className="container"
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Titre section */}
        <div
          className="title-section"
          style={{
            textAlign: "center",
            padding: "1rem 2rem",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
            }}
          >
            Produits Populaires
          </h2>
          <span
            style={{
              fontSize: "1rem",
              color: "#444",
              lineHeight: "1.5",
            }}
          >
            Découvrez notre sélection de meilleur produits bio.
          </span>
        </div>

        {/* Boutons navigation */}
        <button
          onClick={prevSlide}
          aria-label="Précédent"
          style={{
            position: "absolute",
            top: "50%",
            left: "10px", // repositionné pour éviter débordement horizontal
            transform: "translateY(-50%)",
            backgroundColor: "rgba(234, 70, 43, 0.8)",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            color: "white",
            fontSize: "1.5rem",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          aria-label="Suivant"
          style={{
            position: "absolute",
            top: "50%",
            right: "10px", // idem ici
            transform: "translateY(-50%)",
            backgroundColor: "rgba(234, 70, 43, 0.8)",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            color: "white",
            fontSize: "1.5rem",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          ›
        </button>

        {/* Slider */}
        <motion.div
          className="popular-menu-box"
          ref={sliderRef}
          style={{
            display: "flex",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            gap: "30px",
            paddingBottom: "20px",
            scrollBehavior: "smooth",
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // IE 10+
            boxSizing: "border-box",
            maxWidth: "100%",
            scrollPaddingInline: "calc((100% - 280px) / 2)", // centrage des slides
          }}
        >
          {produitsBio.map((produit, index) => (
            <motion.div
              key={index}
              className="popular-menu-post"
              style={{
                flex: "0 0 auto",
                width: "clamp(280px, 80vw, 400px)",
                scrollSnapAlign: "center",
                borderRadius: "8px",
                overflow: "hidden",
                backgroundColor: "#fafafa",
                cursor: "pointer",
              }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setCurrentIndex(index)}
            >
              <img
                src={produit.img}
                alt={produit.title}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <h3>{produit.title}</h3>
              <p>{produit.desc}</p>
              <span className="price">{produit.price}</span>
              <a href="/menu" className="button-one">
                Ajouter au panier
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div style={{ display: "flex", flexDirection: "row" }}>
        <div
          style={{
            borderBottom: "solid 1px green",
            maxWidth: "920px",
            alignItems: "center",
          }}
        ></div>
      </div>
    </section>
  );
}