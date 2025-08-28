// src/App.jsx
import React, { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import NewsSection from "./components/NewsSection";
import Blog from "./pages/Blog";
import SingleBlog from "./components/SinglePost";
import HomeSlider from "./components/HomeSlider";

// ⚠️ Si ces pages ne sont pas encore codées → on les commente
// import BoutiquePage from "./BoutiquePage";
// import AboutPage from "./AboutPage";
// import ContactPage from "./ContactPage";
// import AuthPage from "./AuthPage";

// (Optionnel) utilitaires blog
import { getPostById, getPostBySlug } from "./data/blogData";
import TestimonialsCarousel from "./components/TestimonialSection";
import ServicesSection from "./components/ServiceSection";
import PopularMenu from "./components/PopularMenu";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Auth from "./pages/Producers";
import About from "./pages/About";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [route, setRoute] = useState(window.location.pathname + window.location.search);

  function navigate(path) {
    if (!path) return;
    if (path === route) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.history.pushState({}, "", path);
    setRoute(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    const handler = () => setRoute(window.location.pathname + window.location.search);
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);

  function renderRoute() {
    const path = (route || "/").split("?")[0];

    if (path === "/" || path === "") return <Home navigate={navigate} />;
    if (path === "/blog") return <Blog navigate={navigate} />;

    const blogMatch = path.match(/^\/blog\/([^/]+)$/);
    if (blogMatch) {
      const param = blogMatch[1];
      let resolvedId = param;
      try {
        const byId = getPostById?.(param);
        if (byId) resolvedId = param;
        else {
          const bySlug = getPostBySlug?.(param);
          if (bySlug) resolvedId = bySlug.id;
        }
      } catch (e) {}
      return <SingleBlog id={resolvedId} navigate={navigate} />;
    }

    // Placeholders tant que les pages n’existent pas
    if (path === "/boutique") return <Shop navigate={navigate} />;
    if (path === "/apropos") return <About navigate={navigate} />;
    if (path === "/contact") return <ContactPage navigate={navigate} />;
    if (path === "/auth") return <Auth navigate={navigate} />;

    return <NotFound navigate={navigate} />;
  }

  return (
    <div style={{ fontFamily: "Inter, Arial, sans-serif", background: "#faf9f6", minHeight: "100vh" }}>
      <NavBar navigate={navigate} />
      {renderRoute()}
      <Footer/>
    </div>
  );
}

function Home() {
  return (
    <main>
      <HomeSlider />
      {/* ⚠️ Ces composants doivent être importés si tu les as */}
       <PopularMenu/>
       <ServicesSection/>
      <TestimonialsCarousel/>
      <NewsSection />
    </main>
  );
}

function NotFound({ navigate }) {
  return (
    <main style={{ minHeight: "60vh", padding: 40 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ color: "#005c37" }}>Page non trouvée</h2>
        <p style={{ color: "#666" }}>La page demandée n'existe pas.</p>
        <button
          onClick={() => navigate("/")}
          style={{ marginTop: 12, padding: "8px 12px", background: "#6f951a", color: "#fff", border: "none", borderRadius: 6 }}
        >
          Retour à l'accueil
        </button>
      </div>
    </main>
  );
}

// Petit placeholder générique
function Placeholder({ name }) {
  return (
    <main style={{ padding: 40, textAlign: "center" }}>
      <h2>{name} – Page en construction 🚧</h2>
    </main>
  );
}

