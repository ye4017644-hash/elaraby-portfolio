"use client";

import { useState } from "react";
import type { WorkItem } from "@/data/projects";
import { DensityDemo } from "./density-demo";
import { useLanguage } from "./language-provider";

/* One text block for every project: title, summary, role, tools, link.
   Natural top-aligned flow — nothing is stretched to the bottom, so the
   text column and the visual column always start on the same line. */
function ProjectText({ item }: { item: WorkItem }) {
    const { t } = useLanguage();
    const strings = t.projects[item.id];
    const [caseOpen, setCaseOpen] = useState(false);
    return (
        <div>
            <h3
                style={{
                    margin: "0 0 12px 0",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.2,
                }}
            >
                {strings.title}
            </h3>
            <p style={{ margin: "0 0 20px 0", fontSize: "0.95rem", lineHeight: 1.6, color: "var(--muted)" }}>
                {strings.summary}
            </p>
            {/* Case study — Problem / Architecture / Technical Decisions / Verified Result */}
            <button
                type="button"
                onClick={() => setCaseOpen((v) => !v)}
                aria-expanded={caseOpen}
                style={{
                    display: "inline-block",
                    margin: "0 0 20px 0",
                    border: "1px solid #C6A15B",
                    backgroundColor: "transparent",
                    color: "#C6A15B",
                    padding: "8px 14px",
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "11px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    cursor: "pointer",
                }}
            >
                {caseOpen ? t.work.hideCaseStudy : t.work.viewCaseStudy}
            </button>
            {caseOpen && (
                <div style={{ margin: "0 0 20px 0" }}>
                    {(
                        [
                            ["01", "problem", strings.problem],
                            ["02", "architecture", strings.architecture],
                            ["03", "decisions", strings.decisions],
                            ["04", "result", strings.result],
                        ] as const
                    ).map(([num, key, text], i) => {
                        const isResult = key === "result";
                        return (
                            <div
                                key={key}
                                style={{
                                    borderTop: i === 0 ? "1px solid var(--border)" : undefined,
                                    borderBottom: "1px solid var(--border)",
                                    borderInlineStart: isResult ? "2px solid #C6A15B" : undefined,
                                    paddingTop: "12px",
                                    paddingBottom: "12px",
                                    paddingInlineStart: isResult ? "12px" : undefined,
                                }}
                            >
                                <p
                                    style={{
                                        margin: "0 0 6px 0",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        fontWeight: isResult ? 600 : 500,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.12em",
                                        color: "#C6A15B",
                                    }}
                                >
                                    {num} / {t.work.caseLabels[key]}
                                </p>
                                <p
                                    style={{
                                        margin: 0,
                                        fontSize: "0.95rem",
                                        lineHeight: 1.6,
                                        color: isResult ? "var(--foreground)" : "var(--muted)",
                                    }}
                                >
                                    {text}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
                <p
                    style={{
                        margin: "0 0 6px 0",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: "var(--muted)",
                    }}
                >
                    ROLE: {strings.role}
                </p>
                {item.tools && (
                    <p
                        style={{
                            margin: 0,
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "11px",
                            color: "#C6A15B",
                            letterSpacing: "0.08em",
                            lineHeight: 1.6,
                        }}
                    >
                        {item.tools.join(" · ")}
                    </p>
                )}
                {item.github && (
                    <a
                        href={item.github}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            display: "inline-block",
                            marginTop: "16px",
                            border: "1px solid #C6A15B",
                            backgroundColor: "#C6A15B",
                            color: "#11110F",
                            padding: "10px 20px",
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "11px",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.12em",
                            textDecoration: "none",
                        }}
                    >
                        {t.work.viewGithub}
                    </a>
                )}
            </div>
        </div>
    );
}

export function ProjectEntry({ item }: { item: WorkItem }) {
    const { t } = useLanguage();
    return (
        <article id={`work-${item.number}`} className="work-station-spacing">
            <div className="editorial-grid">
                {/* Header Rail */}
                <div
                    className={item.featured ? "col-2-to-12 project-entry-featured" : "col-2-to-12"}
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                        borderTop: "1px solid var(--border)",
                        paddingTop: "16px",
                        marginBottom: "24px",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "12px",
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                    }}
                >
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
                        <div>
                            <span style={{ color: "#C6A15B", fontWeight: 600 }}>{item.number}</span>
                            <span style={{ color: "var(--muted)", margin: "0 8px" }}>/</span>
                            <span style={{ color: "#C6A15B" }}>{t.categories[item.category]}</span>
                        </div>
                        {item.featured && (
                            <span className="project-featured-badge">{t.work.featured}</span>
                        )}
                    </div>
                    <div style={{ color: "var(--muted)" }}>
                        <span>{item.year}</span>
                        <span style={{ margin: "0 8px" }}>—</span>
                        <span>{t.labels[item.label]}</span>
                    </div>
                </div>

                {/* Body: same 4 + 7 split for every project, tops aligned */}
                <div className="col-2-to-12">
                    <div className="project-body">
                        <ProjectText item={item} />

                        {/* 01 / WEB — MONOLITH */}
                        {item.category === "WEB" && (
                            <div
                                role="img"
                                aria-label={item.visualAlt}
                                style={{
                                    border: "1px solid var(--border)",
                                    borderTopLeftRadius: "8px",
                                    borderTopRightRadius: "8px",
                                    overflow: "hidden",
                                    backgroundColor: "var(--card-bg)",
                                }}
                            >
                                {/* Outer Browser Chrome */}
                                <div
                                    style={{
                                        display: "flex",
                                        height: "34px",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        borderBottom: "1px solid var(--border)",
                                        padding: "0 14px",
                                    }}
                                >
                                    <div style={{ display: "flex", gap: "7px" }} aria-hidden="true">
                                        <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "var(--muted)", opacity: 0.45 }} />
                                        <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "var(--muted)", opacity: 0.45 }} />
                                        <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "var(--muted)", opacity: 0.45 }} />
                                    </div>
                                    <span
                                        style={{
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "11px",
                                            color: "var(--muted)",
                                            letterSpacing: "0.14em",
                                        }}
                                    >
                                        CONCEPT STUDY — DESKTOP & MOBILE VIEWPORTS
                                    </span>
                                    <div style={{ width: "24px" }} aria-hidden="true" />
                                </div>

                                {/* Desktop + Mobile Side-by-Side Showcase */}
                                <div className="monolith-showcase">
                                    {/* Desktop Viewport Frame */}
                                    <div
                                        style={{
                                            border: "1px solid rgba(255,255,255,0.12)",
                                            backgroundColor: "#1B1B18",
                                            padding: "20px",
                                            display: "flex",
                                            flexDirection: "column",
                                        }}
                                    >
                                        {/* Monolith Internal Navigation Bar */}
                                        <div
                                            style={{
                                                display: "flex",
                                                flexWrap: "wrap",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                gap: "12px",
                                                borderBottom: "1px solid rgba(255,255,255,0.1)",
                                                paddingBottom: "12px",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "10px",
                                                letterSpacing: "0.14em",
                                            }}
                                        >
                                            <span style={{ fontWeight: 700, color: "#F0EEE9" }}>MONOLITH®</span>
                                            <div style={{ display: "flex", gap: "14px", color: "rgba(255,255,255,0.6)" }}>
                                                <span>01 PROJECTS</span>
                                                <span>02 STUDIO</span>
                                                <span>03 JOURNAL</span>
                                            </div>
                                            <span
                                                style={{
                                                    border: "1px solid #C6A15B",
                                                    color: "#C6A15B",
                                                    padding: "3px 8px",
                                                }}
                                            >
                                                INQUIRE
                                            </span>
                                        </div>

                                        {/* Monolith Desktop Hero Grid */}
                                        <div style={{ margin: "28px 0" }}>
                                            <div
                                                style={{
                                                    fontFamily: "var(--font-geist-mono), monospace",
                                                    fontSize: "10px",
                                                    color: "#C6A15B",
                                                    letterSpacing: "0.14em",
                                                    marginBottom: "8px",
                                                }}
                                            >
                                                DESKTOP VIEWPORT · 12-COLUMN GRID
                                            </div>
                                            <div
                                                style={{
                                                    fontSize: "clamp(1.25rem, 2.2vw, 1.85rem)",
                                                    fontWeight: 600,
                                                    letterSpacing: "-0.03em",
                                                    lineHeight: 1.15,
                                                }}
                                            >
                                                SPATIAL ARCHITECTURE & BRUTALIST FORMS.
                                            </div>
                                        </div>

                                        {/* 12-Col Structural Preview */}
                                        <div
                                            style={{
                                                display: "grid",
                                                gridTemplateColumns: "2fr 1fr 1fr",
                                                gap: "10px",
                                                borderTop: "1px solid rgba(255,255,255,0.1)",
                                                paddingTop: "14px",
                                                marginTop: "auto",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "10px",
                                                color: "rgba(255,255,255,0.6)",
                                            }}
                                        >
                                            <div style={{ backgroundColor: "rgba(255,255,255,0.04)", padding: "10px" }}>
                                                ARCHIVE 01 / ZURICH PAVILION
                                            </div>
                                            <div style={{ backgroundColor: "rgba(255,255,255,0.04)", padding: "10px" }}>
                                                2026
                                            </div>
                                            <div style={{ backgroundColor: "rgba(255,255,255,0.04)", padding: "10px", color: "#C6A15B" }}>
                                                INDEX →
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mobile Viewport Frame */}
                                    <div
                                        style={{
                                            border: "1px solid rgba(255,255,255,0.16)",
                                            borderRadius: "12px",
                                            backgroundColor: "#1B1B18",
                                            padding: "16px",
                                            display: "flex",
                                            flexDirection: "column",
                                        }}
                                    >
                                        {/* Mobile Header */}
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                borderBottom: "1px solid rgba(255,255,255,0.1)",
                                                paddingBottom: "10px",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "10px",
                                            }}
                                        >
                                            <span style={{ fontWeight: 700 }}>MONOLITH</span>
                                            <span style={{ color: "#C6A15B" }}>MENU ≡</span>
                                        </div>

                                        {/* Mobile Stacked Content */}
                                        <div style={{ margin: "16px 0" }}>
                                            <span
                                                style={{
                                                    fontFamily: "var(--font-geist-mono), monospace",
                                                    fontSize: "9px",
                                                    color: "rgba(255,255,255,0.5)",
                                                    letterSpacing: "0.12em",
                                                }}
                                            >
                                                MOBILE 375PX
                                            </span>
                                            <p
                                                style={{
                                                    fontSize: "0.95rem",
                                                    fontWeight: 600,
                                                    lineHeight: 1.25,
                                                    margin: "6px 0 12px 0",
                                                }}
                                            >
                                                SINGLE-COLUMN ADAPTIVE FLOW
                                            </p>
                                            <div
                                                style={{
                                                    height: "64px",
                                                    backgroundColor: "rgba(198,161,91,0.12)",
                                                    border: "1px solid rgba(198,161,91,0.3)",
                                                    padding: "8px",
                                                    fontFamily: "var(--font-geist-mono), monospace",
                                                    fontSize: "9px",
                                                    color: "#C6A15B",
                                                }}
                                            >
                                                HERO VISUAL CARD
                                            </div>
                                        </div>

                                        <div
                                            style={{
                                                borderTop: "1px solid rgba(255,255,255,0.1)",
                                                paddingTop: "10px",
                                                marginTop: "auto",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "9px",
                                                color: "rgba(255,255,255,0.55)",
                                                display: "flex",
                                                justifyContent: "space-between",
                                            }}
                                        >
                                            <span>NAV: DRAWER</span>
                                            <span>1-COL</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 02 / VISUAL — KINETIX */}
                        {item.category === "VISUAL" && (
                            <div
                                role="img"
                                aria-label={item.visualAlt}
                                style={{
                                    border: "1px solid var(--border)",
                                    backgroundColor: "var(--card-bg)",
                                    padding: "clamp(20px, 4vw, 32px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "20px",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: "8px",
                                        borderBottom: "1px solid var(--border)",
                                        paddingBottom: "12px",
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "11px",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.14em",
                                            color: "var(--muted)",
                                        }}
                                    >
                                        BRAND IDENTITY STUDY — KINETIX LABS
                                    </span>
                                    <span
                                        style={{
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "11px",
                                            color: "#E85D04",
                                            fontWeight: 600,
                                        }}
                                    >
                                        LOGO · TYPE · SOCIAL ASSETS
                                    </span>
                                </div>

                                {/* Kinetix 4-Part Identity Grid — equal cells */}
                                <div className="kinetix-board" style={{ margin: 0 }}>
                                    {/* 1. Logo Mark & Construction */}
                                    <div
                                        style={{
                                            border: "1px solid var(--border)",
                                            backgroundColor: "#0F1115",
                                            color: "#F4F4F0",
                                            padding: "20px",
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "space-between",
                                            minHeight: "170px",
                                        }}
                                    >
                                        <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.5)" }}>
                                            01 / LOGO MARK & WORDMARK
                                        </span>
                                        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "20px 0" }}>
                                            <span
                                                style={{
                                                    display: "inline-flex",
                                                    width: "36px",
                                                    height: "36px",
                                                    backgroundColor: "#E85D04",
                                                    color: "#0F1115",
                                                    fontWeight: 800,
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    fontFamily: "var(--font-geist-mono), monospace",
                                                }}
                                            >
                                                KX
                                            </span>
                                            <span style={{ fontSize: "1.4rem", fontWeight: 700, letterSpacing: "-0.04em" }}>
                                                KINETIX™
                                            </span>
                                        </div>
                                        <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", color: "#E85D04" }}>
                                            CLEARSPACE: 2X MODULE GRID
                                        </span>
                                    </div>

                                    {/* 2. Dedicated Kinetix Color System */}
                                    <div
                                        style={{
                                            border: "1px solid var(--border)",
                                            backgroundColor: "var(--background)",
                                            padding: "20px",
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "space-between",
                                            minHeight: "170px",
                                        }}
                                    >
                                        <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", color: "var(--muted)" }}>
                                            02 / KINETIX PALETTE
                                        </span>
                                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", margin: "16px 0" }}>
                                            <div style={{ backgroundColor: "#E85D04", color: "#0F1115", padding: "12px 8px", fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", fontWeight: 600 }}>
                                                SIGNAL
                                                <br />
                                                #E85D04
                                            </div>
                                            <div style={{ backgroundColor: "#0F1115", color: "#F4F4F0", padding: "12px 8px", fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px" }}>
                                                CARBON
                                                <br />
                                                #0F1115
                                            </div>
                                            <div style={{ backgroundColor: "#D8D6D0", color: "#0F1115", padding: "12px 8px", fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px" }}>
                                                STONE
                                                <br />
                                                #D8D6D0
                                            </div>
                                        </div>
                                        <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", color: "var(--muted)" }}>
                                            INDUSTRIAL HIGH-CONTRAST SET
                                        </span>
                                    </div>

                                    {/* 3. Typography Hierarchy */}
                                    <div
                                        style={{
                                            border: "1px solid var(--border)",
                                            backgroundColor: "var(--background)",
                                            padding: "20px",
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "space-between",
                                            minHeight: "170px",
                                        }}
                                    >
                                        <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", color: "var(--muted)" }}>
                                            03 / TYPOGRAPHY SYSTEM
                                        </span>
                                        <div style={{ margin: "16px 0" }}>
                                            <div style={{ fontSize: "1.35rem", fontWeight: 700, letterSpacing: "-0.03em" }}>
                                                Aa Bb Cc — Display 700
                                            </div>
                                            <div style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "11px", color: "var(--muted)", marginTop: "6px" }}>
                                                0123456789 · Technical Mono Labels
                                            </div>
                                        </div>
                                        <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", color: "var(--muted)" }}>
                                            GEIST SANS · GEIST MONO
                                        </span>
                                    </div>

                                    {/* 4. Social / Application Card Asset */}
                                    <div
                                        style={{
                                            border: "1px solid var(--border)",
                                            backgroundColor: "#E85D04",
                                            color: "#0F1115",
                                            padding: "20px",
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "space-between",
                                            minHeight: "170px",
                                        }}
                                    >
                                        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", fontWeight: 700 }}>
                                            <span>04 / SOCIAL POST TEMPLATE</span>
                                            <span>1080×1350</span>
                                        </div>
                                        <div style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.02em", margin: "16px 0" }}>
                                            MOTION SYSTEMS FOR DIGITAL HARDWARE.
                                        </div>
                                        <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "10px", fontWeight: 700 }}>
                                            KINETIX LABS
                                        </span>
                                    </div>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        justifyContent: "space-between",
                                        alignItems: "baseline",
                                        gap: "12px",
                                        borderTop: "1px solid var(--border)",
                                        paddingTop: "12px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        color: "var(--muted)",
                                    }}
                                >
                                    <span>DELIVERABLES: LOGO · PALETTE · TYPE · SOCIAL TEMPLATES</span>
                                    <span>STATUS: VISUAL STUDY</span>
                                </div>
                            </div>
                        )}

                        {/* 03 / WILDCARD — TOKEN MATRIX */}
                        {item.category === "WILDCARD" && <DensityDemo />}

                        {/* 04 / TOOLS — CYBER TOOLS (Terminal Showcase) */}
                        {item.category === "TOOLS" && (
                            <div
                                role="img"
                                aria-label={item.visualAlt}
                                className="terminal-card"
                                style={{
                                    border: "1px solid var(--border)",
                                    backgroundColor: "#0F1115",
                                    color: "#F4F4F0",
                                    padding: "clamp(20px, 4vw, 32px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "20px",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: "8px",
                                        borderBottom: "1px solid rgba(255,255,255,0.12)",
                                        paddingBottom: "12px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.14em",
                                        color: "rgba(255,255,255,0.55)",
                                    }}
                                >
                                    <span>TERMINAL — UBUNTU (WSL)</span>
                                    <span style={{ color: "#C6A15B" }}>PYTHON · LIVE OUTPUT</span>
                                </div>

                                {/* Password Checker Session */}
                                <div
                                    style={{
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        lineHeight: 1.7,
                                    }}
                                >
                                    <div style={{ color: "#C6A15B" }}>$ python3 password_checker.py</div>
                                    <div style={{ color: "rgba(255,255,255,0.55)" }}>Name: alex &nbsp;·&nbsp; Year: 1990</div>
                                    <div>Password: **********</div>
                                    <div>
                                        Score: <span style={{ color: "#7BC47F", fontWeight: 700 }}>7/7 — STRONG</span>
                                    </div>
                                    <div>Entropy: 170.4 bits</div>
                                </div>

                                {/* Port Scanner Session */}
                                <div
                                    style={{
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        lineHeight: 1.7,
                                        borderTop: "1px solid rgba(255,255,255,0.12)",
                                        paddingTop: "16px",
                                    }}
                                >
                                    <div style={{ color: "#C6A15B" }}>$ python3 port_scanner.py</div>
                                    <div style={{ color: "rgba(255,255,255,0.55)" }}>Target: 127.0.0.1</div>
                                    <div>Ports scanned: 12 &nbsp;·&nbsp; Open: 0 &nbsp;·&nbsp; Closed: 12</div>
                                    <div style={{ color: "#7BC47F" }}>Result: no open ports found.</div>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        justifyContent: "space-between",
                                        alignItems: "baseline",
                                        gap: "12px",
                                        borderTop: "1px solid rgba(255,255,255,0.12)",
                                        paddingTop: "12px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        color: "rgba(255,255,255,0.55)",
                                    }}
                                >
                                    <span>TESTED LOCALLY · OWN MACHINE ONLY</span>
                                    <span>STATUS: OPEN SOURCE</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
