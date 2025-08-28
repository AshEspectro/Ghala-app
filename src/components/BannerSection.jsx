import React from "react";

export default function BannerSection() {
  return (
    <section
      style={{
        maxWidth: "99vw",
        height: "90vh",
        backgroundColor: "#f8f8f8",
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            maxHeight: "100vh",
          overflow: "hidden",
          backgroundImage: "url('/images/slide1.jpg')", // chemin relatif depuis /public
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          //padding: "5vw", // padding responsive
          height: "100%",
            paddingLeft: "8vw ", // padding responsive
            textAlign: "left",
            
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",}}
        >
          <h3
            style={{
              fontSize: "2vw", // taille relative
              fontWeight: "500",
              color: "#22c55e",
              marginBottom: "1vh",
            }}
          >
            Plat du Jour
          </h3>
          <h2
            style={{
              fontSize: "4vw", // taille responsive
              fontWeight: "700",
              marginBottom: "2vh",
              color: "#15171b",
              lineHeight: "1.2",
            }}
          >
            Hamburger & <br /> Frites de Patate Douce
          </h2>
          <span
            style={{
              fontSize: "4.5vw",
              fontWeight: "700",
              color: "#22c55e",
              display: "block",
              marginBottom: "3vh",
            }}
          >
            19,99€
          </span>
          <a
            href="/menu"
            style={{
              backgroundColor: "#22c55e",
              color: "#fff",
              padding: "1vh 2vw", // padding responsive
              borderRadius: "none",
              fontSize: "1.5vw",
              fontWeight: "600",
              textDecoration: "none",
              transition: "background-color 0.3s ease",
              display: "inline-block",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#16a34a")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#22c55e")
            }
          >
            Ajouter au panier
          </a>
        </div>
      </div>
    </section>
  );
}
