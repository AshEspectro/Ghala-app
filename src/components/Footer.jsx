import React, { useState, useEffect } from "react";
import NutritionAssistant from "../pages/NutritionAssistant";

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [subscribeHover, setSubscribeHover] = useState(false);
  const [backToTopHover, setBackToTopHover] = useState(false);
  const [buyButtonHover, setBuyButtonHover] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 768);
  const [showAssistant, setShowAssistant] = useState(false);
  // Écoute la taille de la fenêtre pour le responsive
  useEffect(() => {
    function handleResize() {
      setIsSmallScreen(window.innerWidth <= 768);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const socialIcons = [
    { name: "facebook", iconClass: "fa fa-facebook", link: "#" },
    { name: "twitter", iconClass: "fa fa-twitter", link: "#" },
    { name: "instagram", iconClass: "fa fa-instagram", link: "#" },
  ];

  return (
    <>
      <footer
        style={{
          paddingTop: 70,
          backgroundColor: "#f8f8f9",
          fontFamily: '"Lato", sans-serif',
          color: "#23292c",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 15px",
          }}
        >
          <div
            className="up-footer"
            style={{
              paddingBottom: 0,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center", // centrage horizontal ici
              gap: 40, // espace entre les blocs
            }}
          >
            {/* Social widget */}
            <div
              style={{
                flex: "0 1 300px",
                minWidth: 280,
                marginBottom: 50,
                textAlign: "center", // centrer contenu à l’intérieur
              }}
            >
              <div>
                <a
                  href="index-2.html"
                  style={{
                    display: "inline-block",
                    marginBottom: 20,
                  }}
                >
                  <img
                    src="/gala1.svg"
                    alt=""
                    style={{ maxWidth: "100%", height: "auto", display: "block" }}
                  />
                </a>
                <p style={{ marginBottom: 20 }}>
                  Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet
                  orci. Aenean dignissim pellente squefelis.
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    justifyContent: "center", // centrage des icônes
                    gap: 10,
                  }}
                >
                  {socialIcons.map(({ name, iconClass, link }) => (
                    <li key={name} style={{ display: "inline-block" }}>
                      <a
                        href={link}
                        style={{
                          color: hoveredSocial === name ? "#ea462b" : "#23292c",
                          fontSize: 20,
                          textDecoration: "none",
                          transition: "color 0.3s",
                          display: "inline-block",
                          width: 32,
                          height: 32,
                          lineHeight: "32px",
                          textAlign: "center",
                        }}
                        onMouseEnter={() => setHoveredSocial(name)}
                        onMouseLeave={() => setHoveredSocial(null)}
                        aria-label={name}
                      >
                        <i className={iconClass} aria-hidden="true"></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Newsletter widget */}
            <div
              style={{
                flex: "0 1 300px",
                minWidth: 280,
                marginBottom: 50,
                textAlign: "center",
              }}
            >
              <div>
                <h3 style={{ marginBottom: 15, fontFamily: '"Zilla Slab", serif' }}>Newsletter</h3>
                <p style={{ marginBottom: 20 }}>
                  Morbi in sem quis dui placerat ornare. Pellentesque odionisi euismod in pharetra
                </p>
                <form
                  className="subscribe-form"
                  style={{ position: "relative", margin: 0 }}
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="text"
                    name="email2"
                    id="email2"
                    placeholder="enter your email"
                    style={{
                      width: "100%",
                      padding: "12px 20px",
                      backgroundColor: "#fff",
                      border: "1px solid #e1e1e1",
                      borderRadius: 0,
                      color: "#777",
                      fontSize: 15,
                      fontFamily: '"Lato", sans-serif',
                      fontWeight: 400,
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                  <button
                    type="submit"
                    id="submit-subscribe-form"
                    style={{
                      backgroundColor: subscribeHover ? "rgba(234, 70, 43, 0.7)" : "#ea462b",
                      color: "#fff",
                      fontSize: 18,
                      fontFamily: '"Zilla Slab", serif',
                      fontWeight: 600,
                      outline: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "11px 24px 10px",
                      position: "absolute",
                      right: 0,
                      top: 0,
                      height: "100%",
                      transition: "background-color 0.2s ease-in-out",
                      userSelect: "none",
                      display: isSmallScreen ? "none" : "block", // masque bouton sur petit écran
                    }}
                    onMouseEnter={() => setSubscribeHover(true)}
                    onMouseLeave={() => setSubscribeHover(false)}
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>

            {/* Contact widget */}
            <div
              style={{
                flex: "0 1 300px",
                minWidth: 280,
                marginBottom: 50,
                textAlign: "center",
              }}
            >
              <div>
                <h3 style={{ marginBottom: 15, fontFamily: '"Zilla Slab", serif' }}>
                Nos contacts
                </h3>
                <p
                  style={{
                    marginBottom: 5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#23292c",
                    gap: 8,
                  }}
                >
                  <i
                    className="fa fa-map-marker"
                    aria-hidden="true"
                    style={{ color: "#23292c", width: 20, flexShrink: 0 }}
                  ></i>
                  Avenue Marina 345 Goma (Nord-Kivu/RDC)
                </p>
                <p
                  style={{
                    marginBottom: 5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#23292c",
                    gap: 8,
                  }}
                >
                  <i
                    className="fa fa-phone"
                    aria-hidden="true"
                    style={{ color: "#23292c", width: 20, flexShrink: 0 }}
                  ></i>
                  +243 919-334-576
                </p>
                <p
                  style={{
                    marginBottom: 5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#23292c",
                    gap: 8,
                  }}
                >
                  <i
                    className="fa fa-envelope"
                    aria-hidden="true"
                    style={{ color: "#23292c", width: 20, flexShrink: 0 }}
                  ></i>
                  Gala@mail.com
                </p>
              </div>
            </div>
          </div>

          <p
            className="copyright-line"
            style={{
              padding: "20px 0",
              borderTop: "1px solid #ebebeb",
              margin: 0,
              color: "#777777",
              fontSize: 14,
              textAlign: "center", // centrer le texte copyright aussi
            }}
          >
            Copyright &copy; 2025 Gala. All rights reserved.
          </p>

          <a
            href="#"
            className="go-top"
            style={{
              display: "inline-block",
              color: backToTopHover ? "#ea462b" : "#777777",
              textTransform: "uppercase",
              fontFamily: '"Lato", sans-serif',
              fontSize: 13,
              marginTop: -40,
              textDecoration: "none",
              userSelect: "none",
              cursor: "pointer",
              transition: "color 0.3s",
              float: "left",
            }}
            onMouseEnter={() => setBackToTopHover(true)}
            onMouseLeave={() => setBackToTopHover(false)}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Accueil
          </a>
        </div>
      </footer>

      {/* Buy Button */}
      <div
        className="buy-button"
        style={{
          position: "fixed",
          bottom: 30,
          right: 30,
          zIndex: 1000,
        }}
      >
        <a
          onClick={() => setShowAssistant(true)}
          
          target="_blank"
          rel="noopener noreferrer"
          className="envato-buy-item"
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px 20px 10px 10px",
            backgroundColor: buyButtonHover ? "#5a7728" : "#6f9a37",
            color: "#fff",
            fontSize: 18,
            borderRadius: 26,
            textDecoration: "none",
            transition: "background-color 0.3s",
            userSelect: "none",
            width: isSmallScreen ? 48 : "auto", // largeur fixe sur petit écran
            justifyContent: isSmallScreen ? "center" : "flex-start",
          }}
          onMouseEnter={() => setBuyButtonHover(true)}
          onMouseLeave={() => setBuyButtonHover(false)}
        >
          <img
            src="images/envato.png"
            alt="Ai"
            style={{
              maxWidth: 32,
              height: 32,
              display: "block",
              marginRight: isSmallScreen ? 0 : 4,
            }}
          />
          {!isSmallScreen && <span>AI Assistant</span>}
        </a>
      </div>
      {showAssistant && <NutritionAssistant onClose={() => setShowAssistant(false)} />}
    </>
  );
}