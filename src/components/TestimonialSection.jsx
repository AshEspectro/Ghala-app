import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TestimonialsCarousel = () => {
  const testimonials = [
    {
      img: "upload/others/test1.jpg",
      name: "Corben Naylor",
      role: "Chef",
      text: "Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet orci. Aenean dignissim pellentesque felis."
    },
    {
      img: "upload/others/test2.jpg",
      name: "Rhiana Fields",
      role: "Designer",
      text: "Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet orci. Aenean dignissim pellentesque felis."
    },
    {
      img: "upload/others/test3.jpg",
      name: "Jane Avila",
      role: "Manager",
      text: "Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet orci. Aenean dignissim pellentesque felis."
    },
    {
      img: "upload/others/test1.jpg",
      name: "Lucas Moreau",
      role: "Photographe",
      text: "Aliquam erat volutpat. Fusce varius, ligula non tempus aliquam, nunc turpis ullamcorper nibh, in tempus sapien eros vitae ligula."
    },
    {
      img: "upload/others/test2.jpg",
      name: "Sofia Martin",
      role: "Entrepreneuse",
      text: "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Duis faucibus elit sed viverra suscipit."
    },
    {
      img: "upload/others/test3.jpg",
      name: "Alexandre Dubois",
      role: "Coach",
      text: "Mauris tempor, magna et suscipit volutpat, erat sapien tincidunt lacus, nec congue elit magna eget eros."
    }
  ];

  const [index, setIndex] = useState(0);

  // Défilement automatique toutes les 4 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      style={{
        padding: "100px 0",
        background: '#111 url("upload/banners/ban6.jpg") center center / cover no-repeat',
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div style={{ width: "90%", maxWidth: "900px", margin: "0 auto" }}>
        {/* Titre */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{ fontSize: "36px", color: "#c73b24", marginBottom: "10px" }}>
            Temoignages
          </h2>
          <span style={{ color: "#c73b24", fontSize: "18px" }}>Ils disent a propos de nous</span>
        </div>

        {/* Carrousel */}
        <div style={{ position: "relative" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              style={{
                padding: "30px 50px",
                background: "#fff",
                textAlign: "center",
                borderRadius: "8px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                minHeight: "300px"
              }}
            >
              <img
                src={testimonials[index].img}
                alt={testimonials[index].name}
                style={{
                  maxWidth: "60px",
                  height: "auto",
                  borderRadius: "50%",
                  marginBottom: "15px"
                }}
              />
              <h3 style={{ marginBottom: "0px", fontSize: "20px", fontWeight: "600" }}>
                {testimonials[index].name}
              </h3>
              <span
                style={{
                  fontFamily: "Zilla Slab, serif",
                  fontWeight: 400,
                  color: "#777",
                  fontSize: "16px",
                  display: "block",
                  paddingBottom: "20px",
                  marginBottom: "20px",
                  borderBottom: "1px solid #e1e1e1"
                }}
              >
                {testimonials[index].role}
              </span>
              <p
                style={{
                  fontFamily: "Zilla Slab, serif",
                  fontStyle: "italic",
                  fontSize: "20px",
                  margin: 0,
                  color: "#23292c"
                }}
              >
                “ {testimonials[index].text} ”
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Boutons */}
          <button
            onClick={prevSlide}
            style={{
              position: "absolute",
              left: "0px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "#fff",
              border: "none",
              padding: "10px 15px",
              cursor: "pointer",
              borderRadius: "50%",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
            }}
          >
            ◀
          </button>
          <button
            onClick={nextSlide}
            style={{
              position: "absolute",
              right: "0px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "#fff",
              border: "none",
              padding: "10px 15px",
              cursor: "pointer",
              borderRadius: "65%",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
            }}
          >
            ▶
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;