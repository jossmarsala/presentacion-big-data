import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { deck, sectionHref } from "../data";
import VisualPlaceholder from "../components/VisualPlaceholder/VisualPlaceholder";

export default function Home() {
  const { cover, labels, sections } = deck;
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSections = (behavior: ScrollBehavior = "smooth") => {
    document
      .getElementById("sections-list")
      ?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    const state = location.state as { scrollToIndex?: boolean } | null;
    if (state?.scrollToIndex) {
      requestAnimationFrame(() => scrollToSections("instant"));
    }
  }, [location.state]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const isNext =
        (event.code === "Space" && !event.shiftKey) ||
        event.key === "ArrowDown" ||
        event.key === "ArrowRight";
      const isPrev =
        (event.code === "Space" && event.shiftKey) ||
        event.key === "ArrowUp" ||
        event.key === "ArrowLeft";

      if (!isNext && !isPrev) {
        return;
      }

      const indexEl = document.getElementById("sections-list");
      const inIndex = indexEl
        ? indexEl.getBoundingClientRect().top <= window.innerHeight * 0.45
        : false;

      if (isNext) {
        event.preventDefault();
        if (inIndex) {
          if (sections[0]) {
            navigate(sectionHref(sections[0]));
          }
        } else {
          scrollToSections();
        }
      } else if (isPrev && inIndex) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate, sections]);

  return (
    <div>
      {/* ── Hero Section ────────────────────────── */}
      <section
        style={{
          borderBottom: "var(--border-mid)",
          background: "var(--color-bg)",
          position: "relative",
        }}
      >
        {/* ── Discrete Dark Rectangle (Visual Slot) ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            position: "relative",
            width: "100%",
            height: "clamp(320px, 52vh, 520px)",
            background: "#0B0B0B",
            overflow: "hidden",
          }}
        >
          {cover.visual?.prompt ? (
            <video
              src={cover.visual.prompt}
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              disablePictureInPicture
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.85,
                pointerEvents: "none",
              }}
            />
          ) : (
            <VisualPlaceholder style={{ position: "absolute", inset: 0 }} />
          )}

          {/* Aesthetic location/subject stamp */}
          <div
            style={{
              position: "absolute",
              top: "2.5rem",
              left: "clamp(1rem, 4vw, 4rem)",
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              color: "rgba(255, 255, 255, 0.4)",
              userSelect: "none",
              textTransform: "uppercase",
            }}
          >
            {cover.stamp}
          </div>
        </motion.div>

        {/* ── Content Grid below dark rectangle ── */}
        <div
          className="editorial-container"
          style={{ paddingBlock: "4rem 3.5rem" }}
        >
          <div
            className="editorial-grid"
            style={{
              alignItems: "start",
            }}
          >
            {/* Left Column: Massive Bold Swiss Title */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-8"
            >
              <h1
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 800,
                  fontSize: "clamp(2rem, 5.8vw, 6.2rem)",
                  lineHeight: 0.9,
                  maxWidth: "850px",
                  color: "var(--color-ink)",
                  letterSpacing: "-0.04em",
                  margin: 0,
                  textTransform: "lowercase",
                }}
              >
                {cover.title}
              </h1>
            </motion.div>

            {/* Right Column: Red Accent Dot & Project Intro Paragraph */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="col-4"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                paddingTop: "0.5rem",
              }}
            >
              {/* Pitch copy */}
              <p
                style={{
                  fontSize: "0.875rem",
                  lineHeight: 1.6,
                  color: "var(--color-muted)",
                  margin: 0,
                  maxWidth: "38ch",
                }}
              >
                {cover.body}
              </p>

              <div style={{ width: "100%" }}>
                <div
                  style={{
                    width: "100%",
                    height: "1px",
                    background: "var(--color-ink)",
                    opacity: 0.12,
                    marginTop: "3.5rem",
                    marginBottom: "1rem",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    width: "100%",
                  }}
                >
                  <button
                    onClick={() => scrollToSections()}
                    className="nav-link"
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      textDecoration: "none",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {labels.startExploration}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <style>{`
        .sections-index-slide {
          height: 100vh;
          min-height: 620px;
          padding-block: clamp(1rem, 2.5vh, 2rem);
          display: flex;
          flex-direction: column;
        }
        .sections-index-container {
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .sections-index-item {
          flex: 1;
          display: flex;
          min-height: 0;
        }
        .problem-row {
          display: grid;
          grid-template-columns: 5rem 1fr minmax(240px, 38ch);
          align-items: center;
          gap: clamp(1rem, 2.5vw, 2.5rem);
          width: 100%;
          height: 100%;
          padding: clamp(0.45rem, 1vh, 1rem) 0;
          border-bottom: 1px solid rgba(17,17,17,0.1);
          transition: background 300ms var(--ease-editorial);
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .mobile-text-left {
            text-align: left !important;
          }
          .mobile-mt-8 {
            margin-top: 3rem !important;
          }
          .sections-index-slide {
            height: auto;
            min-height: 100vh;
            padding-block: 1.5rem 2rem;
          }
          .sections-index-container {
            height: auto;
          }
          .sections-index-item {
            flex: none;
          }
          .problem-row {
            grid-template-columns: 3.5rem 1fr;
            align-items: start;
            gap: 0.75rem 1rem;
            padding: 1.25rem 0;
          }
          .problem-row-meta {
            grid-column: 2;
          }
        }
      `}</style>

      <section id="sections-list" className="sections-index-slide">
        <div className="editorial-container sections-index-container">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              className="sections-index-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.07,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <Link
                to={sectionHref(section)}
                style={{
                  textDecoration: "none",
                  display: "flex",
                  width: "100%",
                }}
              >
                <div
                  className="problem-row"
                  onMouseEnter={(event) => {
                    (event.currentTarget as HTMLElement).style.background =
                      "rgba(17,17,17,0.018)";
                  }}
                  onMouseLeave={(event) => {
                    (event.currentTarget as HTMLElement).style.background =
                      "transparent";
                  }}
                >
                  {/* Left — italic slash number */}
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontStyle: "italic",
                        fontWeight: 400,
                        fontSize: "0.9rem",
                        color: "var(--color-muted)",
                        letterSpacing: "0.02em",
                      }}
                    >
                      /{section.number}
                    </span>
                  </div>

                  {/* Center — large title */}
                  <div>
                    <h2
                      style={{
                        fontFamily: "var(--font-body)",
                        fontWeight: 800,
                        fontSize: "clamp(2.35rem, min(3.6vh, 4.6vh), 3.65rem)",
                        lineHeight: 0.98,
                        color: "var(--color-ink)",
                        letterSpacing: "-0.03em",
                        margin: 0,
                      }}
                    >
                      {section.name}
                    </h2>
                  </div>

                  {/* Right — accent dot + tag + description + CTA */}
                  <div
                    className="problem-row-meta"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: "0.3rem",
                      maxWidth: "38ch",
                    }}
                  >
                    {/* Accent dot + category tag */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                      }}
                    >
                      <div
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: section.accent,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.65rem",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: section.accent,
                        }}
                      >
                        {section.keywords[0] ?? section.name}
                      </span>
                    </div>

                    {/* Short description */}
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        lineHeight: 1.4,
                        maxWidth: "300px",
                        color: "var(--color-muted)",
                        margin: 0,
                      }}
                    >
                      {section.subtitle}
                    </p>

                    {/* VER ——— SECCIÓN */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        marginTop: "0.15rem",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.625rem",
                          fontWeight: 600,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "var(--color-ink)",
                        }}
                      >
                        {labels.view}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: "1px",
                          background: "var(--color-ink)",
                          minWidth: "1.75rem",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.625rem",
                          fontWeight: 600,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "var(--color-ink)",
                        }}
                      >
                        {labels.section}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
