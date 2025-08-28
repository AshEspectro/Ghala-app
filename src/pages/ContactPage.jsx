import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Theme tokens (respecte ta palette)
const THEME = {
  primary: '#d5cdc2', // background
  secondary: '#005c37', // deep green
  accent: '#6f951a', // vivid green CTA
  ink: '#1a1d1b',
  muted: '#4a514b',
  card: '#ffffff',
};

// Contenu (multi-langues possible)
const aboutTexts = {
  fr: {
    title: "À propos de GALA",
    subtitle: "Transparence • Traçabilité • Producteurs locaux",
    lead:
      "GALA met en relation producteurs et consommateurs via une plateforme simple, fiable et certifiée. Nous valorisons les pratiques locales et la qualité vérifiable.",
    missionTitle: 'Notre mission',
    mission:
      "Donner aux producteurs les outils numériques pour valoriser leur travail et permettre aux consommateurs d'acheter en toute confiance.",
    visionTitle: 'Notre vision',
    vision: "Une chaîne courte, transparente et durable — chaque produit raconte son histoire.",
    ctaPrimary: "Découvrir la boutique",
    ctaSecondary: "Nous contacter",
  },
  en: {
    title: 'About GALA',
    subtitle: 'Transparency • Traceability • Local Producers',
    lead: 'GALA connects producers and consumers with a simple, reliable, certified platform that celebrates local quality.',
    missionTitle: 'Our mission',
    mission: 'Empower producers and give consumers trusted, traceable products.',
    visionTitle: 'Our vision',
    vision: 'Short, transparent, sustainable value chains — each product tells a verifiable story.',
    ctaPrimary: 'Explore shop',
    ctaSecondary: 'Get in touch',
  },
};

export default function AboutPage({ navigate, lang = 'fr' }) {
  const t = aboutTexts[lang] || aboutTexts.fr;
  const [showMore, setShowMore] = useState(false);

  return (
    <main
      aria-labelledby="about-title"
      style={{
        minHeight: '100vh',
        padding: '32px 20px',
        background: `linear-gradient(180deg, ${THEME.primary}, #eee8de)`,
        boxSizing: 'border-box',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      {/* Responsive container */}
      <div
        className="about-container"
        style={{
          width: '100%',
          maxWidth: '1100px',
          margin: '0 auto',
          boxSizing: 'border-box',
        }}
      >
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 430px',
            gap: 24,
            alignItems: 'start',
          }}
        >
          {/* Left column: content */}
          <div>
            <header style={{ marginBottom: 18 }}>
              <h1 id="about-title" style={{ fontSize: 32, margin: 0, color: THEME.ink, lineHeight: 1.05 }}>
                {t.title}
              </h1>
              <p style={{ marginTop: 8, color: THEME.muted, fontWeight: 600 }}>{t.subtitle}</p>
            </header>

            <article
              style={{
                background: THEME.card,
                padding: 18,
                borderRadius: 14,
                boxShadow: '0 8px 24px rgba(15,20,15,0.06)',
                marginBottom: 18,
              }}
            >
              <p style={{ margin: 0, color: THEME.ink, fontSize: 16, lineHeight: 1.6 }}>{t.lead}</p>
            </article>

            <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(2, 1fr)', marginBottom: 18 }}>
              <Card title={t.missionTitle} text={t.mission} icon="🌱" />
              <Card title={t.visionTitle} text={t.vision} icon="🔭" />
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={() => navigate && navigate('/boutique')}
                style={primaryBtn}
                aria-label={t.ctaPrimary}
              >
                {t.ctaPrimary}
              </button>

              <button
                onClick={() => navigate && navigate('/contact')}
                style={secondaryBtn}
                aria-label={t.ctaSecondary}
              >
                {t.ctaSecondary}
              </button>

              <button
                onClick={() => setShowMore((s) => !s)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: THEME.ink,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  padding: 8,
                }}
                aria-expanded={showMore}
              >
                {showMore ? 'Voir moins' : 'En savoir plus'}
              </button>
            </div>

            {showMore && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} style={{ marginTop: 16 }}>
                <h3 style={{ marginTop: 0, color: THEME.ink }}>Nos valeurs</h3>
                <ul style={{ marginTop: 8, color: THEME.muted, lineHeight: 1.8 }}>
                  <li>Traçabilité et certification indépendantes</li>
                  <li>Soutien aux pratiques locales et durables</li>
                  <li>Transparence sur l’origine et la qualité</li>
                </ul>
              </motion.div>
            )}
          </div>

          {/* Right column: visual card / contact */}
          <aside style={{ position: 'relative' }}>
            <div
              style={{
                borderRadius: 14,
                overflow: 'hidden',
                background: '#f6f3ee',
                boxShadow: '0 8px 26px rgba(10,14,12,0.06)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1000&auto=format&fit=crop"
                alt="Producteurs locaux"
                style={{ width: '100%', height: 260, objectFit: 'cover', display: 'block' }}
              />

              <div style={{ padding: 14 }}>
                <h4 style={{ margin: 0, color: THEME.ink }}>Contact équipe GALA</h4>
                <p style={{ marginTop: 8, color: THEME.muted }}>questions, certifications, partenariats — nous sommes là pour aider.</p>

                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <SmallTag>Certifié</SmallTag>
                  <SmallTag>Local</SmallTag>
                  <SmallTag>Traçable</SmallTag>
                </div>

                <div style={{ marginTop: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button onClick={() => navigate && navigate('/contact')} style={primaryBtn}>Contacter</button>
                  <button onClick={() => navigate && navigate('/producteurs')} style={ghostBtn}>Espace producteur</button>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12, color: THEME.muted, fontSize: 13 }}>
              <strong>Adresse</strong>
              <div>Centre GOMA — Avenue Exemple, Goma, RDC</div>
            </div>
          </aside>
        </motion.section>

        {/* Footer micro section */}
        <section style={{ marginTop: 26, textAlign: 'center', color: THEME.muted }}>
          <small>© {new Date().getFullYear()} GALA — Qualité, traçabilité et impact social.</small>
        </section>
      </div>

      {/* Small screen responsive rules */}
      <style>{`
        @media (max-width: 920px) {
          .about-grid { grid-template-columns: 1fr !important; }
          .about-container { padding: 0 12px; }
          .about-grid aside img { height: 200px !important; }
        }
        @media (max-width: 420px) {
          h1 { font-size: 20px !important; }
        }
        /* Focus styles for accessibility */
        button:focus { outline: 3px solid rgba(111,149,26,0.18); outline-offset: 2px; }
      `}</style>
    </main>
  );
}

// ==========================
// Small presentational components
// ==========================
function Card({ title, text, icon }) {
  return (
    <div
      style={{
        background: '#fff',
        padding: 14,
        borderRadius: 12,
        boxShadow: '0 8px 18px rgba(0,0,0,0.04)',
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
      }}
    >
      <div style={{ fontSize: 26 }}>{icon}</div>
      <div>
        <h4 style={{ margin: 0, color: THEME.ink }}>{title}</h4>
        <p style={{ marginTop: 8, color: THEME.muted, lineHeight: 1.5 }}>{text}</p>
      </div>
    </div>
  );
}

function SmallTag({ children }) {
  return (
    <span style={{ display: 'inline-block', padding: '6px 10px', borderRadius: 999, background: '#fff', border: '1px solid rgba(0,0,0,0.06)', fontSize: 13, color: THEME.ink }}>
      {children}
    </span>
  );
}

// Buttons re-used inline to keep style consistent
const primaryBtn = {
  background: THEME.secondary,
  color: '#fff',
  padding: '10px 14px',
  borderRadius: 12,
  border: 'none',
  fontWeight: 700,
  cursor: 'pointer',
  boxShadow: '0 8px 20px rgba(0,92,55,0.12)',
};
const secondaryBtn = {
  background: 'transparent',
  color: THEME.secondary,
  padding: '10px 14px',
  borderRadius: 12,
  border: `2px solid ${THEME.accent}`,
  fontWeight: 700,
  cursor: 'pointer',
};
const ghostBtn = {
  background: 'transparent',
  color: THEME.ink,
  padding: '10px 12px',
  borderRadius: 12,
  border: '1px dashed rgba(0,0,0,0.06)',
  cursor: 'pointer',
};
