import React, { useState, useEffect } from "react";

const linkStyle = {
  color: "#23292c",
  textDecoration: "none",
  padding: "20px 30px",
  fontWeight: "500",
  borderRadius: "4px",
  transition: "background-color 0.3s, color 0.3s",
};

const activeLinkStyle = {
  color: "#86efac",
};

export default function NavBar({ navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth <= 768 : false);
  const [currentPath, setCurrentPath] = useState(typeof window !== "undefined" ? window.location.pathname : "/");

  // Detect window resize to toggle mobile state
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false); // close menu on desktop
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Listen to browser navigation (back/forward)
  useEffect(() => {
    const onPop = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // central menu items (added /blog)
  const menuItems = [
    { to: "/", label: "Accueil" },
    { to: "/boutique", label: "Boutique" },
    { to: "/blog", label: "Blog" }, // nouveau
    { to: "/apropos", label: "À propos" },
    { to: "/contact", label: "Contact" },
  ];

  // navigate wrapper to ensure history + state + UI updates
  function handleNavigate(to) {
    try {
      if (typeof navigate === "function") {
        navigate(to);
      } else {
        // fallback: direct pushState if parent didn't provide navigate
        window.history.pushState({}, "", to);
        setCurrentPath(to);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } finally {
      setMenuOpen(false);
    }
  }

  return (
    <nav
      style={{
        backgroundColor: "white",
        color: "#23292c",
        padding: "0.5rem 1rem",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        {/* Logo / Brand  */}
        <div style={{ width: "9vw", height: "4vw" ,overflow: 'hidden'}} onClick={() => handleNavigate("/")}>
        <img
                    src="/gala2.svg"
                    alt="GALA"
                    style={{ width: "110%", height: "110%" ,objectFit: 'cover',left:0}}
                    
                  />
        </div>

        {/* Hamburger (mobile) */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              background: "none",
              border: "none",
              color: "#23292c",
              cursor: "pointer",
              fontSize: "1.5rem",
            }}
            id="hamburger-button"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        )}

        {/* Nav Links */}
        {(menuOpen || !isMobile) && (
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              gap: "1rem",
              alignItems: isMobile ? "flex-start" : "center",
              flexBasis: "auto",
              flexGrow: 1,
              justifyContent: isMobile ? "flex-start" : "flex-end",
              width: isMobile ? "100%" : "auto",
              marginTop: isMobile ? "0.5rem" : "0",
              backgroundColor: isMobile ? "white" : "transparent",
              boxShadow: isMobile ? "0 2px 4px rgba(0,0,0,0.1)" : "none",
              padding: isMobile ? "1rem 0" : "0",
              borderRadius: isMobile ? "4px" : "0",
            }}
            id="nav-links"
          >
            {menuItems.map(({ to, label }) => {
              const isActive = currentPath === to;
              return (
                <a
                  key={to}
                  href={to}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(to);
                    setMenuOpen(false);
                  }}
                  style={
                    isActive
                      ? { ...linkStyle, ...activeLinkStyle }
                      : { ...linkStyle, color: isMobile ? "black" : "#23292c" }
                  }
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.classList.contains("active")) {
                      e.currentTarget.style.color = "#86efac";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!e.currentTarget.classList.contains("active")) {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#23292c";
                    }
                  }}
                  className={isActive ? "active" : ""}
                >
                  {label}
                </a>
              );
            })}

            {/* Bouton S'inscrire */}
            <a
              href="/auth"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("/auth");
              }}
              style={{
                padding: "8px 24px",
                backgroundColor: "white",
                borderColor: "#a8b06a",
                borderWidth: "1px",
                color: "#23292c",
                borderStyle: "solid",
                fontWeight: "600",
                textDecoration: "none",
                transition: "background-color 0.3s",
                width: isMobile ? "100%" : "auto",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#a8b06a";
                e.currentTarget.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#23292c";
              }}
              onFocus={(e) => {}}
            >
              Mon compte
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
