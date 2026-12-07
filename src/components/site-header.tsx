"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { LOCALES } from "@/lib/i18n";
import { useLanguage } from "./language-provider";

interface SiteHeaderProps {
    onOpenModal?: () => void;
}

export function SiteHeader({ onOpenModal }: SiteHeaderProps) {
    const [hidden, setHidden] = useState(false);
    const { locale, setLocale, t } = useLanguage();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setScrolled(currentScrollY > 24);

            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setHidden(true);
            } else {
                setHidden(false);
            }
            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 40,
                transform: hidden ? "translateY(-100%)" : "translateY(0)",
                transition: "transform 0.3s ease, background-color 0.2s ease",
                borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
                backgroundColor: scrolled
                    ? "color-mix(in srgb, var(--background) 85%, transparent)"
                    : "transparent",
                backdropFilter: scrolled ? "blur(12px)" : "none",
            }}
        >
            <div
                className="editorial-container"
                style={{
                    display: "flex",
                    height: "76px",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                }}
            >
                {/* اليسار: ELARABY Wordmark */}
                <a
                    href="#"
                    style={{
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        letterSpacing: "-0.03em",
                        color: "var(--foreground)",
                        textDecoration: "none",
                        flexShrink: 0,
                    }}
                >
                    ELARABY
                </a>

                {/* المنتصف: WORK و ABOUT (تظهر على Tablet و Desktop لمنع التزاحم على الهاتف) */}
                <nav aria-label="Main Navigation" className="header-nav">
                    <a
                        href="#work"
                        style={{
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "12px",
                            textTransform: "uppercase",
                            letterSpacing: "0.14em",
                            color: "var(--foreground)",
                            textDecoration: "none",
                        }}
                    >
                        {t.nav.work}
                    </a>
                    <a
                        href="#about"
                        style={{
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "12px",
                            textTransform: "uppercase",
                            letterSpacing: "0.14em",
                            color: "var(--foreground)",
                            textDecoration: "none",
                        }}
                    >
                        {t.nav.about}
                    </a>
                </nav>

                {/* اليمين: Theme Toggle + START A PROJECT */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexShrink: 0 }}>
                    <div
                        role="group"
                        aria-label="Language"
                        style={{ display: "flex", gap: "2px", border: "1px solid var(--border)", padding: "2px", flexShrink: 0 }}
                    >
                        {LOCALES.map((item) => (
                            <button
                                key={item.code}
                                type="button"
                                onClick={() => setLocale(item.code)}
                                aria-pressed={locale === item.code}
                                style={{
                                    border: "none",
                                    backgroundColor: locale === item.code ? "#C6A15B" : "transparent",
                                    color: locale === item.code ? "#11110F" : "var(--muted)",
                                    padding: "4px 7px",
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    fontSize: "10px",
                                    fontWeight: locale === item.code ? 700 : 400,
                                    cursor: "pointer",
                                }}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={onOpenModal}
                        style={{
                            border: "1px solid var(--foreground)",
                            backgroundColor: "var(--foreground)",
                            color: "var(--background)",
                            padding: "0.5rem 0.85rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "11px",
                            textTransform: "uppercase",
                            letterSpacing: "0.1em",
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {t.nav.start}
                    </button>
                </div>
            </div>
        </header>
    );
}