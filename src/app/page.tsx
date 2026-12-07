"use client";

import React, { useState } from "react";
import { HomeShell, StartProjectButton } from "@/components/home-shell";
import { ProjectEntry } from "@/components/project-entry";
import { ProjectFilters, type ProjectFilterValue } from "@/components/project-filters";
import { ScrollRail } from "@/components/scroll-rail";
import { SiteFooter } from "@/components/site-footer";
import { StudioPass } from "@/components/studio-pass";
import { CopyEmailButton } from "@/components/copy-email-button";
import { useLanguage } from "@/components/language-provider";
import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";

const CATEGORY_COUNTS: Record<ProjectFilterValue, number> = {
    ALL: projects.length,
    WEB: projects.filter((p) => p.category === "WEB").length,
    VISUAL: projects.filter((p) => p.category === "VISUAL").length,
    WILDCARD: projects.filter((p) => p.category === "WILDCARD").length,
    TOOLS: projects.filter((p) => p.category === "TOOLS").length,
};

export default function HomePage() {
    const { t, locale } = useLanguage();

    const [activeCategory, setActiveCategory] = useState<ProjectFilterValue>("ALL");

    const visibleProjects =
        activeCategory === "ALL"
            ? projects
            : projects.filter((project) => project.category === activeCategory);

    const handleProofClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (activeCategory === "ALL" || !href.startsWith("#")) return;

        e.preventDefault();
        const targetId = href.slice(1);
        setActiveCategory("ALL");

        const prefersReducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
                const target = document.getElementById(targetId);
                if (target) {
                    target.scrollIntoView({ behavior, block: "start" });
                }
            });
        });
    };

    const aboutMeta = [
        { label: t.about.metaLabels.name, value: "Youssef Ehab" },
        { label: t.about.metaLabels.field, value: t.about.metaValues.field },
        { label: t.about.metaLabels.university, value: t.about.metaValues.university },
        { label: t.about.metaLabels.year, value: t.about.metaValues.year },
        { label: t.about.metaLabels.focus, value: t.about.metaValues.focus },
    ];

    return (
        <HomeShell>
            <ScrollRail />
            <main>
                {/* 01 / HERO SECTION */}
                <section className="hero-section">
                    <div className="editorial-container">
                        <div className="editorial-grid">
                            <div className="col-2-to-12">
                                <p className="hero-reveal"
                                    style={{
                                        margin: "0 0 16px 0",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        fontWeight: 600,
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: "#C6A15B",
                                    }}
                                >
                                    {t.hero.eyebrow}
                                </p>
                                <h1 className="hero-reveal hero-reveal-delay-1"
                                    style={{
                                        margin: 0,
                                        textTransform: "uppercase",
                                        letterSpacing: "-0.04em",
                                        lineHeight: 0.95,
                                        fontSize: "clamp(2.5rem, 6.5vw, 5.5rem)",
                                        fontWeight: 620,
                                        color: "var(--foreground)",
                                    }}
                                >
                                    <span style={{ display: "block" }}>{t.hero.line1}</span>
                                    <span style={{ display: "block" }}>{t.hero.line2}</span>
                                    <span style={{ display: "block" }}>{t.hero.line3}</span>
                                </h1>
                                <p className="hero-reveal hero-reveal-delay-2"
                                    style={{
                                        margin: "18px 0 0 0",
                                        maxWidth: "640px",
                                        fontSize: "1.08rem",
                                        lineHeight: 1.7,
                                        color: "var(--muted)",
                                    }}
                                >
                                    {t.hero.intro}
                                </p>
                                <div className="hero-reveal hero-reveal-delay-3"
                                    style={{
                                        marginTop: "20px",
                                        display: "flex",
                                        flexWrap: "wrap",
                                        alignItems: "center",
                                        gap: "28px",
                                    }}
                                >
                                    <StartProjectButton />
                                    <a
                                        href="#work"
                                        style={{
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            fontWeight: 600,
                                            textTransform: "uppercase",
                                            letterSpacing: "0.14em",
                                            color: "var(--foreground)",
                                            textDecoration: "none",
                                            borderBottom: "1px solid var(--border)",
                                            paddingBottom: "4px",
                                        }}
                                    >
                                        {t.hero.viewWork}
                                    </a>
                                </div>
                                <div className="hero-reveal hero-reveal-delay-4"
                                    style={{
                                        marginTop: "24px",
                                        paddingTop: "10px",
                                        borderTop: "1px solid var(--border)",
                                        display: "flex",
                                        flexWrap: "wrap",
                                        justifyContent: "space-between",
                                        gap: "12px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: "var(--muted)",
                                    }}
                                >
                                    <span>{t.hero.meta1}</span>
                                    <span>{t.hero.meta2}</span>
                                    <span>{t.hero.meta3}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 02 / SELECTED WORK SECTION */}
                <section id="work" className="section">
                    <div className="editorial-container">
                        <div className="editorial-grid">
                            <div className="col-2-to-12">
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        justifyContent: "space-between",
                                        alignItems: "baseline",
                                        gap: "12px",
                                    }}
                                >
                                    <h2
                                        style={{
                                            margin: 0,
                                            fontSize: "clamp(1.75rem, 3.5vw, 3rem)",
                                            fontWeight: 620,
                                            letterSpacing: "-0.03em",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        {t.work.title}
                                    </h2>
                                    <span
                                        style={{
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            color: "var(--muted)",
                                            letterSpacing: "0.14em",
                                        }}
                                    >
                                        {t.work.list}
                                    </span>
                                </div>

                                <ProjectFilters
                                    active={activeCategory}
                                    counts={CATEGORY_COUNTS}
                                    onChange={setActiveCategory}
                                />
                            </div>
                        </div>

                        {visibleProjects.map((project) => (
                            <ProjectEntry key={project.id} item={project} />
                        ))}
                    </div>
                </section>

                {/* 03 / WHAT I ACTUALLY BUILD */}
                <section id="capabilities" className="section">
                    <div className="editorial-container">
                        <div className="editorial-grid">
                            <div
                                className="col-2-to-12"
                                style={{
                                    borderTop: "1px solid var(--border)",
                                    paddingTop: "24px",
                                    marginBottom: "16px",
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        color: "#C6A15B",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    {t.capabilities.label}
                                </span>
                                <h2
                                    style={{
                                        margin: "12px 0 0 0",
                                        fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                                        fontWeight: 620,
                                        letterSpacing: "-0.03em",
                                    }}
                                >
                                    {t.capabilities.heading}
                                </h2>
                            </div>

                            <div className="col-2-to-12" style={{ borderTop: "1px solid var(--border)" }}>
                                {siteConfig.capabilities.map((cap, index) => {
                                    const item = t.capabilities.items[index];
                                    return (
                                        <div key={cap.number} className="capability-row">
                                            <div
                                                style={{
                                                    fontFamily: "var(--font-geist-mono), monospace",
                                                    fontSize: "12px",
                                                    letterSpacing: "0.14em",
                                                }}
                                            >
                                                <span style={{ color: "#C6A15B", fontWeight: 600 }}>{cap.number}</span>
                                                <span style={{ color: "var(--muted)", margin: "0 8px" }}>/</span>
                                                <span style={{ fontWeight: 600 }}>{item.title}</span>
                                            </div>

                                            <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: 1.6, color: "var(--muted)" }}>
                                                {item.description}
                                            </p>

                                            <div>
                                                <a
                                                    href={cap.href}
                                                    onClick={(e) => handleProofClick(e, cap.href)}
                                                    className="capability-proof"
                                                    style={{
                                                        fontFamily: "var(--font-geist-mono), monospace",
                                                        fontSize: "11px",
                                                        color: "#C6A15B",
                                                        textTransform: "uppercase",
                                                        letterSpacing: "0.12em",
                                                        textDecoration: "none",
                                                    }}
                                                >
                                                    {item.proof} {locale === "ar" ? "←" : "→"}
                                                </a>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 04 / ABOUT SECTION */}
                <section id="about" className="section">
                    <div className="editorial-container">
                        <div className="editorial-grid">
                            <div
                                className="col-2-to-6"
                                style={{
                                    borderTop: "1px solid var(--border)",
                                    paddingTop: "24px",
                                }}
                            >
                                <h2
                                    style={{
                                        margin: "0 0 24px 0",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        fontWeight: 600,
                                        color: "#C6A15B",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    {t.about.label}
                                </h2>
                                <p
                                    style={{
                                        fontSize: "1.08rem",
                                        lineHeight: 1.7,
                                        color: "var(--foreground)",
                                        margin: "0 0 18px 0",
                                    }}
                                >
                                    {t.about.p1}
                                </p>
                                <p
                                    style={{
                                        fontSize: "1.03rem",
                                        lineHeight: 1.7,
                                        color: "var(--muted)",
                                        margin: 0,
                                    }}
                                >
                                    {t.about.p2}
                                </p>
                                <p
                                    style={{
                                        fontSize: "1.03rem",
                                        lineHeight: 1.7,
                                        color: "var(--muted)",
                                        margin: "18px 0 0 0",
                                    }}
                                >
                                    {t.about.p3}
                                </p>
                                <div
                                    style={{
                                        marginTop: "36px",
                                        borderTop: "1px solid var(--border)",
                                        paddingTop: "24px",
                                    }}
                                >
                                    <span
                                        style={{
                                            display: "block",
                                            marginBottom: "20px",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            color: "var(--muted)",
                                            letterSpacing: "0.14em",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        {t.about.metadataLabel}
                                    </span>

                                    <dl style={{ margin: 0, borderTop: "1px solid var(--border)" }}>
                                        {aboutMeta.map((item) => (
                                            <div
                                                key={item.label}
                                                style={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "baseline",
                                                    gap: "16px",
                                                    padding: "12px 0",
                                                    borderBottom: "1px solid var(--border)",
                                                    fontFamily: "var(--font-geist-mono), monospace",
                                                    fontSize: "12px",
                                                }}
                                            >
                                                <dt style={{ color: "var(--muted)", letterSpacing: "0.12em" }}>
                                                    {item.label}
                                                </dt>
                                                <dd style={{ margin: 0, color: "var(--foreground)", fontWeight: 500, textAlign: "end" }}>
                                                    {item.value}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            </div>

                            {/* STUDIO PASS */}
                            <div
                                className="col-7-to-12"
                                style={{
                                    borderTop: "1px solid var(--border)",
                                    paddingTop: "24px",
                                }}
                            >
                                <StudioPass />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 05 / CONTACT SECTION */}
                <section id="contact" className="section">
                    <div className="editorial-container">
                        <div className="editorial-grid">
                            <div
                                className="col-2-to-12"
                                style={{
                                    borderTop: "1px solid var(--border)",
                                    paddingTop: "32px",
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    alignItems: "flex-end",
                                    gap: "24px",
                                }}
                            >
                                <div style={{ maxWidth: "600px" }}>
                                    <span
                                        style={{
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            color: "#C6A15B",
                                            letterSpacing: "0.14em",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        {t.contact.label}
                                    </span>
                                    <h2
                                        style={{
                                            margin: "12px 0 12px 0",
                                            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                                            fontWeight: 620,
                                            letterSpacing: "-0.03em",
                                        }}
                                    >
                                        {t.contact.heading}
                                    </h2>
                                    <p
                                        style={{
                                            fontSize: "0.98rem",
                                            lineHeight: 1.65,
                                            color: "var(--muted)",
                                            margin: 0,
                                        }}
                                    >
                                        {t.contact.text}
                                    </p>
                                </div>

                                <div>
                                    <StartProjectButton />
                                    <div
                                        style={{
                                            marginTop: "14px",
                                            display: "flex",
                                            flexWrap: "wrap",
                                            alignItems: "center",
                                            gap: "8px",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "11px",
                                            color: "var(--muted)",
                                        }}
                                    >
                                        <span>{t.contact.direct}</span>
                                        <a
                                            href={`mailto:${siteConfig.email}`}
                                            style={{ color: "var(--foreground)", textDecoration: "underline" }}
                                        >
                                            {siteConfig.email}
                                        </a>
                                        <CopyEmailButton />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </HomeShell>
    );
}