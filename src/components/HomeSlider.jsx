import React, { useState, useEffect } from "react";
import { slides } from "../assets/asset";
import { motion, AnimatePresence } from "framer-motion";

export default function HomeSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Changement auto toutes les 8s
  useEffect(() => {
    const interval = setInterval(() => nextSlide(), 8000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const slide = slides[currentIndex];

  // Animations
  const textVariants = {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0, transition: { duration: 1.2 } },
    exit: { opacity: 0, x: 50, transition: { duration: 1 } },
  };

  const buttonVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { delay: 0.6, duration: 1 } },
    exit: { opacity: 0, y: 20, transition: { duration: 0.8 } },
  };

  const imageVariants = {
    initial: { scale: 1 },
    animate: { scale: 1.1, transition: { duration: 8, ease: "easeInOut" } },
    exit: { scale: 1, transition: { duration: 1 } },
  };

  return (
    <section
      id="home-section"
      style={{
        position: "relative",
        width: "100%",
        height: "90vh", // limite à 90% de l'écran
        overflow: "hidden",
        backgroundColor: "#000",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>

        {/* Bouton gauche */}
        <button
          onClick={prevSlide}
          style={{
            position: "absolute",
            top: "50%",
            left: "clamp(5px, 2vw, 20px)",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0, 0, 0, 0.01)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "clamp(35px, 5vw, 50px)",
            height: "clamp(35px, 5vw, 50px)",
            fontSize: "clamp(1rem, 2vw, 1.5rem)",
            cursor: "pointer",
            zIndex: 5,
          }}
        >
          ‹
        </button>

        {/* Bouton droit */}
        <button
          onClick={nextSlide}
          style={{
            position: "absolute",
            top: "50%",
            right: "clamp(5px, 2vw, 20px)",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0,0,0,0.3)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "clamp(35px, 5vw, 50px)",
            height: "clamp(35px, 5vw, 50px)",
            fontSize: "clamp(1rem, 2vw, 1.5rem)",
            cursor: "pointer",
            zIndex: 5,
          }}
        >
          ›
        </button>

        {/* Image */}
        <motion.img
          key={slide.id}
          src={slide.imageUrl}
          alt={slide.title}
          variants={imageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            top: 0,
            left: 0,
            zIndex: 1,
            filter: "brightness(0.9)",
          }}
        />

        {/* Contenu texte */}
        <motion.div
          key={slide.id + "-content"}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(1rem, 4vw, 3rem)",
            maxWidth: "min(55%, 700px)",
            color: "#15171b",
          }}
        >
          <motion.h1
            variants={textVariants}
            style={{
              fontSize: "clamp(1.8rem, 4vw, 4.5rem)",
              lineHeight: "1.1",
              fontWeight: "900",
              marginBottom: "clamp(0.5rem, 2vh, 1rem)",
              wordWrap: "break-word",
            }}
          >
            {slide.title}
          </motion.h1>

          <motion.p
            variants={textVariants}
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.5rem)",
              marginBottom: "clamp(1rem, 3vh, 2rem)",
              color: "#15371b",
              lineHeight: "1.5",
            }}
          >
            {slide.subtitle}
          </motion.p>

          <motion.a
            href={slide.buttonLink}
            variants={buttonVariants}
            style={{
              display: "inline-block",
              backgroundColor: "#22c55e",
              color: "white",
              padding: "clamp(0.6rem, 1vw, 1rem) clamp(1.2rem, 2vw, 2rem)",
              fontWeight: "700",
              borderRadius: "4px",
              textDecoration: "none",
              transition: "background-color 0.3s ease",
              fontSize: "clamp(0.8rem, 1vw, 1rem)",
              width: "fit-content",
            }}
          >
            {slide.buttonText}
          </motion.a>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
