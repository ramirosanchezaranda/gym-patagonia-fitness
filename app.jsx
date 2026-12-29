import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function cn(...c) {
  return c.filter(Boolean).join(" ");
}

/* ─── Section divider ─── */
function BrutalDivider() {
  return (
    <div className="w-full flex items-center gap-2 py-2 px-6 max-w-100xl h-20 mx-auto">
      <div className="flex-1 h-1 bg-[#fefefe]" />
      <div className="w-7 h-7 bg-[#ff6b35] rotate-45 border-2 border-[#fefefe]" />
      <div className="flex-1 h-1 bg-[#fefefe]" />
    </div>
  );
}

/* ─── Main App ─── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["INICIO", "PLANES", "CONTACTO"];

  const plans = [
    {
      name: "BÁSICO",
      price: "$25.000",
      period: "POR MES",
      features: [
        "Acceso al gym",
        "Todas las máquinas",
        "Zona de pesas",
        "Vestuarios",
      ],
    },
    {
      name: "PRO",
      price: "$38.000",
      period: "POR MES",
      features: [
        "Todo lo del Básico",
        "Clases grupales",
        "Rutina personalizada",
        "Seguimiento semanal",
      ],
      featured: true,
    },
    {
      name: "ELITE",
      price: "$105.000",
      period: "3 MESES",
      features: [
        "Todo lo del Pro",
        "Entrenador personal",
        "Plan nutricional",
        "Evaluación mensual",
      ],
    },
  ];

  const contactInfo = [
    {
      icon: "📲",
      label: "WHATSAPP",
      value: "280 429 0520",
      href: "https://wa.me/542804290520",
    },
    {
      icon: "📷",
      label: "INSTAGRAM",
      value: "@gym_Saiyans_fitness",
      href: "https://www.instagram.com/gym_Saiyans_fitness/",
    },
  ];

  return (
    <div
      className="min-h-screen relative"
      style={{ backgroundColor: "#0e0e0e", color: "#fefefe" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;700;800&display=swap');

        :root {
          --clr-bg: #0e0e0e;
          --clr-orange: #e8601a;
          --clr-orange-light: #ff8c42;
          --clr-white: #fefefe;
          --font-display: 'Bebas Neue', sans-serif;
          --font-body: 'DM Sans', sans-serif;
        }

        html { overflow-x: clip; }
        body {
          overflow-x: clip;
          background-color: var(--clr-bg) !important;
          color: var(--clr-white) !important;
          font-family: var(--font-body);
          -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3, h4, .display-font {
          font-family: var(--font-display);
          letter-spacing: 0.02em;
        }

        .neo-shadow      { box-shadow: 6px 6px 0 0 #000; }
        .neo-shadow-sm   { box-shadow: 3px 3px 0 0 #000; }
        .neo-shadow-lg   { box-shadow: 10px 10px 0 0 #000; }
        .neo-shadow-w    { box-shadow: 6px 6px 0 0 var(--clr-white); }
        .neo-shadow-w-sm { box-shadow: 3px 3px 0 0 var(--clr-white); }

        .btn-brutal {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-family: var(--font-body);
          font-weight: 800;
          text-transform: uppercase;
          text-decoration: none;
          border: 3px solid var(--clr-white);
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s;
          position: relative;
          overflow: hidden;
        }
        .btn-brutal::before {
          content: '';
          position: absolute;
          top: 0;
          left: -150%;
          width: 150%;
          height: 100%;
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(255, 255, 255, 0.6) 35%, 
            rgba(255, 255, 255, 1) 50%, 
            rgba(255, 255, 255, 0.6) 65%, 
            transparent 100%);
          transform: skewX(-20deg);
          transition: none;
        }
        .btn-brutal:hover::before,
        .btn-brutal:active::before {
          animation: flash 0.5s ease-out;
        }
        @keyframes flash {
          0% { left: -150%; }
          100% { left: 150%; }
        }
        .btn-brutal:hover {
          transform: translate(-3px, -3px);
        }
        .btn-brutal:active {
          transform: translate(2px, 2px);
          box-shadow: none !important;
        }
        .btn-brutal:focus-visible {
          outline: 3px solid var(--clr-orange-light);
          outline-offset: 3px;
        }
        
        /* Ensure text stays on top */
        .btn-brutal > * {
          position: relative;
          z-index: 1;
        }

        .btn-primary {
          background: var(--clr-orange);
          color: var(--clr-bg);
        }
        .btn-secondary {
          background: var(--clr-bg);
          color: var(--clr-white);
        }
        .btn-ghost {
          background: transparent;
          color: var(--clr-white);
          border-color: var(--clr-white);
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: var(--clr-bg); }
        ::-webkit-scrollbar-thumb { background: var(--clr-orange); border-radius: 0; }

        /* Skip link for accessibility */
        .skip-link {
          position: absolute;
          top: -100px;
          left: 16px;
          z-index: 9999;
          padding: 12px 24px;
          background: var(--clr-orange);
          color: var(--clr-bg);
          font-weight: 800;
          border: 3px solid var(--clr-white);
          text-decoration: none;
          transition: top 0.2s;
        }
        .skip-link:focus {
          top: 16px;
        }

        /* Floating WhatsApp button */
        .whatsapp-float {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9998;
          width: 60px;
          height: 60px;
          background-color: #25d366;
          color: #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
          border: 3px solid #fefefe;
        }
        .whatsapp-float:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(37,211,102,0.5);
        }
        .whatsapp-float:active {
          transform: scale(0.95);
        }

        @media (max-width: 640px) {
          .whatsapp-float {
            bottom: 16px;
            right: 16px;
            width: 54px;
            height: 54px;
          }
        }
      `}</style>

      {/* Accessibility skip link */}
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      {/* ─── NAVIGATION ─── */}
      <motion.nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        )}
        style={{
          backgroundColor: scrolled ? "rgba(14,14,14,0.95)" : "transparent",
          borderBottom: scrolled ? "3px solid #fefefe" : "3px solid transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        role="navigation"
        aria-label="Navegación principal"
      >
        <div className="max-w-100xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="#inicio"
              className="flex items-center gap-3 no-underline"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              aria-label="Gym Saiyans Fitness - Inicio"
              style={{ textDecoration: "none" }}
            >
              <div
                className="w-12 h-12 flex items-center justify-center font-black text-xl rotate-2 border-3 neo-shadow-sm display-font"
                style={{
                  backgroundColor: "#e8601a",
                  color: "#0e0e0e",
                  border: "3px solid #fefefe",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.4rem",
                }}
              >
                GP
              </div>
              <div className="hidden lg:block leading-none">
                <div
                  className="display-font"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.15rem",
                    color: "#fefefe",
                    lineHeight: 1,
                  }}
                >
                  GYM Saiyans
                </div>
                <div
                  className="display-font"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.15rem",
                    color: "#e8601a",
                    lineHeight: 1,
                  }}
                >
                  FITNESS
                </div>
              </div>
            </motion.a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-5 lg:gap-8">
              {navLinks.map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    letterSpacing: "0.06em",
                    color: "#fefefe",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#e8601a")}
                  onMouseLeave={(e) => (e.target.style.color = "#fefefe")}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* CTA + mobile burger */}
            <div className="flex items-center gap-4">
              <motion.a
                href="#contacto"
                className="btn-brutal btn-primary neo-shadow-sm hidden-on-phone"
                style={{ padding: "10px 24px", fontSize: "0.85rem" }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                UNITE AHORA
              </motion.a>

              {/* Mobile menu button */}
              <button
                className="md:hidden flex flex-col gap-1.5 px-2 py-3"
                onClick={() => setMobileMenu(!mobileMenu)}
                aria-label={mobileMenu ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={mobileMenu}
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                <motion.span
                  className="block w-7 h-0.5 bg-[#fefefe]"
                  animate={mobileMenu ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                />
                <motion.span
                  className="block w-7 h-0.5 bg-[#fefefe]"
                  animate={mobileMenu ? { opacity: 0 } : { opacity: 1 }}
                />
                <motion.span
                  className="block w-7 h-0.5 bg-[#fefefe]"
                  animate={mobileMenu ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                />
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenu && (
            <motion.div
              className="md:hidden pt-4 pb-2 flex flex-col gap-3"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
            >
              {navLinks.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenu(false)}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 800,
                    fontSize: "1.1rem",
                    color: "#fefefe",
                    textDecoration: "none",
                    padding: "8px 0",
                    borderBottom: "2px solid rgba(254,254,254,0.1)",
                  }}
                >
                  {item}
                </a>
              ))}
              <a
                href="#contacto"
                className="btn-brutal btn-primary neo-shadow-sm"
                onClick={() => setMobileMenu(false)}
                style={{
                  padding: "12px 24px",
                  fontSize: "0.9rem",
                  textAlign: "center",
                  marginTop: "8px",
                }}
              >
                UNITE AHORA
              </a>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* ─── HERO ─── */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden"
        style={{ backgroundColor: "#0e0e0e" }}
      >
        {/* GIF Background — only in hero */}
        <div
          className="absolute inset-0 z-0"
          style={{ overflow: "hidden" }}
        >
          <img
            src="/hero.gif"
            alt=""
            aria-hidden="true"
            style={{
              width: "100%",
              height: "200%",
              objectFit: "cover",
              objectPosition: "center center",
              display: "block",
              opacity: 0.95,
            }}
          />
          {/* Dark overlay for readability */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, rgba(14,14,14,0.4) 0%, rgba(14,14,14,0.6) 50%, rgba(14,14,14,0.95) 100%)",
            }}
          />
          {/* Orange accent glow at bottom */}
          <div
            className="absolute inset-x-0 bottom-0"
            style={{
              height: "30%",
              background: "linear-gradient(to top, rgba(232,96,26,0.15) 0%, transparent 100%)",
              pointerEvents: "none",
            }}
          />
        </div>

        <div id="main-content" className="max-w-4xl mx-auto w-full relative z-10 text-center">
          <motion.div
            className="inline-block mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span
              className="btn-brutal btn-primary neo-shadow-sm"
              style={{
                padding: "6px 16px",
                fontSize: "0.75rem",
                transform: "rotate(1deg)",
                display: "inline-block",
                cursor: "default",
              }}
            >
              📍 PUERTO MADRYN
            </span>
          </motion.div>

          <motion.h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.5rem, 12vw, 10rem)",
              lineHeight: 0.92,
              marginBottom: "1.25rem",
              textShadow: "4px 4px 0 rgba(0,0,0,0.5)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            GYM
            <br />
            <span style={{ color: "#e8601a" }}>Saiyans FITNESS</span>
          </motion.h1>

          <motion.p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
              fontWeight: 500,
              lineHeight: 1.5,
              color: "rgba(254,254,254,0.85)",
              maxWidth: "32rem",
              marginLeft: "auto",
              marginRight: "auto",
              marginBottom: "2rem",
              textShadow: "1px 1px 3px rgba(0,0,0,0.6)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Un gym de barrio con equipamiento profesional. Resultados reales,
            sin excusas.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <a
              href="#contacto"
              className="btn-brutal btn-primary neo-shadow"
              style={{ padding: "16px 36px", fontSize: "1.1rem" }}
            >
              ⚡ COMENZAR
            </a>

            <a
              href="tel:+542804290520"
              className="btn-brutal btn-secondary neo-shadow"
              style={{ padding: "16px 36px", fontSize: "1.1rem" }}
            >
              📲 280 429 0520
            </a>
          </motion.div>
        </div>
      </section>

      <BrutalDivider />

      {/* ─── PLANS ─── */}
      <section
        id="planes"
        className="py-12 sm:py-20 px-4 sm:px-6 relative z-10"
        style={{ backgroundColor: "#0e0e0e" }}
      >
        <div className="max-w-10xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 8vw, 6rem)",
                lineHeight: 90 / 60,
                marginTop: "1%",
                marginBottom: "1%",
              }}
            >
              ELEGÍ TU <span style={{ color: "#e8601a" }}>PLAN</span>
            </h2>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1rem, 2vw, 3rem)",
                lineHeight: 90 / 60,
                marginBottom: "2%",
              }}
            >
              Sin contratos largos. Sin letra chica.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 ">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                className={cn("neo-shadow relative", plan.featured && "z-10")}
                style={{
                  backgroundColor: plan.featured ? "#e8601a" : "#0e0e0e",
                  border: "3px solid #fefefe",
                  padding: "2rem",
                  transform: plan.featured ? "scale(1.04)" : "none",
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -6 }}
              >
                {plan.featured && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-13px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      backgroundColor: "#0e0e0e",
                      color: "#fefefe",
                      padding: "3px 16px",
                      border: "3px solid #fefefe",
                      fontFamily: "var(--font-body)",
                      fontWeight: 800,
                      fontSize: "0.7rem",
                      letterSpacing: "0.06em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    ★ RECOMENDADO
                  </div>
                )}

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2.4rem",
                    color: plan.featured ? "#0e0e0e" : "#fefefe",
                    marginBottom: "1rem",
                  }}
                >
                  {plan.name}
                </h3>

                <div
                  style={{
                    marginBottom: "1.5rem",
                    paddingBottom: "1.5rem",
                    borderBottom: `3px solid ${plan.featured ? "#0e0e0e" : "#fefefe"}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "3.5rem",
                      lineHeight: 1,
                      color: plan.featured ? "#0e0e0e" : "#e8601a",
                    }}
                  >
                    {plan.price}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      marginTop: "0.25rem",
                      color: plan.featured ? "rgba(14,14,14,0.7)" : "rgba(254,254,254,0.5)",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {plan.period}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1.5rem" }}>
                  {plan.features.map((f, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontFamily: "var(--font-body)",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: plan.featured ? "#0e0e0e" : "#fefefe",
                      }}
                    >
                      <span
                        style={{
                          color: plan.featured ? "#0e0e0e" : "#e8601a",
                          fontSize: "1.1rem",
                          fontWeight: 900,
                        }}
                      >
                        ✓
                      </span>
                      {f}
                    </div>
                  ))}
                </div>

                <a
                  href="#contacto"
                  className={cn(
                    "btn-brutal neo-shadow-sm",
                    plan.featured ? "btn-secondary" : "btn-primary"
                  )}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "center",
                    padding: "14px 0",
                    fontSize: "0.95rem",
                  }}
                >
                  CONSULTAR
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BrutalDivider />

      {/* ─── CONTACT ─── */}
      <section
        id="contacto"
        className="py-12 sm:py-20 relative z-10"
        style={{ backgroundColor: "#0e0e0e", marginBottom: "1%", marginTop: "5%" }}
      >
        <div className="px-4 sm:px-6" style={{ maxWidth: "80rem", margin: "0 auto" }}>
          <motion.div
            style={{
              backgroundColor: "#e8601a",
              border: "3px solid #fefefe",
              padding: "1.5rem",
              boxShadow: "10px 10px 0 0 #000",
              width: "100%",
              boxSizing: "border-box",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 8vw, 6rem)",
                color: "#0e0e0e",
                marginTop: "1px",
                marginBottom: "clamp(1rem, 3vw, 2rem)",
                lineHeight: 1,
                textAlign: "center",
              }}
            >
              CONTACTO
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 [&>*]:min-w-0">
              {/* Left column */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {contactInfo.map((item, i) => (
                  <div
                    key={i}
                    className="neo-shadow-sm"
                    style={{
                      backgroundColor: "#0e0e0e",
                      border: "3px solid #fefefe",
                      padding: "1rem 1.25rem",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{ fontSize: "1.8rem" }}>{item.icon}</span>
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-body)",
                            fontWeight: 700,
                            fontSize: "0.7rem",
                            letterSpacing: "0.08em",
                            color: "rgba(254,254,254,0.5)",
                          }}
                        >
                          {item.label}
                        </div>
                        <a
                          href={item.href}
                          style={{
                            fontFamily: "var(--font-body)",
                            fontWeight: 800,
                            fontSize: "1.15rem",
                            color: "#fefefe",
                            textDecoration: "none",
                            transition: "color 0.2s",
                          }}
                          onMouseEnter={(e) => (e.target.style.color = "#e8601a")}
                          onMouseLeave={(e) => (e.target.style.color = "#fefefe")}
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Address */}
                <div
                  className="neo-shadow-sm"
                  style={{
                    backgroundColor: "#0e0e0e",
                    border: "3px solid #fefefe",
                    padding: "1rem 1.25rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <span style={{ fontSize: "1.8rem" }}>📍</span>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-body)",
                          fontWeight: 700,
                          fontSize: "0.7rem",
                          letterSpacing: "0.08em",
                          color: "rgba(254,254,254,0.5)",
                        }}
                      >
                        DIRECCIÓN
                      </div>
                      <address
                        style={{
                          fontFamily: "var(--font-body)",
                          fontWeight: 800,
                          fontSize: "1.05rem",
                          color: "#fefefe",
                          fontStyle: "normal",
                          lineHeight: 1.5,
                        }}
                      >
                        Perito Moreno 1987
                        <br />
                        casi Dorrego
                        <br />
                        Puerto Madryn 9120
                      </address>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Hours */}
                <div
                  className="neo-shadow-sm"
                  style={{
                    backgroundColor: "#0e0e0e",
                    border: "3px solid #fefefe",
                    padding: "1.5rem",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2rem",
                      color: "#fefefe",
                      marginBottom: "1rem",
                    }}
                  >
                    HORARIOS
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {[
                      { day: "LUN – VIE", time: "06:00 – 22:00", active: true },
                      { day: "SÁBADOS", time: "08:00 – 20:00", active: true },
                      { day: "DOMINGOS", time: "CERRADO", active: false },
                    ].map((h, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontFamily: "var(--font-body)",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          color: h.active ? "#fefefe" : "rgba(254,254,254,0.4)",
                        }}
                      >
                        <span>{h.day}</span>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Google Maps */}
                <div
                  className="neo-shadow-sm"
                  style={{
                    border: "3px solid #fefefe",
                    overflow: "hidden",
                    backgroundColor: "#0e0e0e",
                  }}
                >
                  <iframe
                    title="Ubicación de Gym Saiyans Fitness"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2899.123!2d-65.0505!3d-42.7692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDQ2JzA5LjEiUyA2NcKwMDMnMDEuOCJX!5e0!3m2!1ses-419!2sar!4v1700000000000"
                    width="100%"
                    height="200"
                    style={{ border: 0, display: "block" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/542804290520"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brutal btn-primary neo-shadow"
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "center",
                    padding: "18px 12px", whiteSpace: "normal",
                    fontSize: "1.05rem",
                  }}
                  aria-label="Escribinos por WhatsApp al 280 429 0520"
                >
                  💬 ESCRIBINOS POR WHATSAPP
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FLOATING WHATSAPP BUTTON ─── */}
      <a
        href="https://wa.me/542804290520"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="whatsapp-float"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          style={{ width: 32, height: 32 }}
        >
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.906 15.906 0 0 0 16.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0Zm9.316 22.612c-.39 1.1-1.932 2.014-3.168 2.28-.846.18-1.95.324-5.666-1.218-4.756-1.972-7.816-6.8-8.054-7.114-.228-.314-1.918-2.554-1.918-4.872s1.214-3.456 1.644-3.928c.43-.472.94-.59 1.254-.59.314 0 .628.002.902.016.29.014.678-.11 1.06.808.39.94 1.332 3.258 1.45 3.494.116.236.194.512.038.826-.156.314-.234.51-.47.784-.234.274-.494.612-.706.822-.236.234-.482.49-.208.96.274.472 1.218 2.01 2.616 3.258 1.798 1.604 3.314 2.1 3.786 2.336.47.236.746.196 1.02-.118.274-.314 1.176-1.372 1.49-1.844.314-.472.628-.392 1.06-.236.43.156 2.748 1.296 3.218 1.532.472.236.784.354.902.55.116.194.116 1.138-.274 2.238l-.002.016Z" />
        </svg>
      </a>

      {/* ─── FOOTER ─── */}
      <footer
        className="relative z-10 py-8 sm:py-10 px-4 sm:px-6"
        style={{
          backgroundColor: "#0e0e0e",
          borderTop: "3px solid #fefefe",
        }}
        role="contentinfo"
      >
        <div className="w-9/15 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: "#e8601a",
                  border: "3px solid #fefefe",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.1rem",
                  color: "#0e0e0e",
                }}
              >
                GP
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 800,
                    fontSize: "0.8rem",
                    color: "#fefefe",
                    letterSpacing: "0.04em",
                  }}
                >
                  GYM Saiyans FITNESS
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "0.7rem",
                    color: "rgba(254,254,254,0.4)",
                  }}
                >
                  Puerto Madryn
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.75rem",
                color: "rgba(254,254,254,0.4)",
                textAlign: "center",
              }}
            >
              © 2026 GYM Saiyans FITNESS — TODOS LOS DERECHOS RESERVADOS - Creado por{" "}
              <a
                href="https://etercore.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#e8601a",
                  textDecoration: "none",
                  fontWeight: 700,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#ff8c42")}
                onMouseLeave={(e) => (e.target.style.color = "#e8601a")}
              >
                eterCore
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}