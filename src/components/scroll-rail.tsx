"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./language-provider";

type SectionKey = "hero" | "work" | "capabilities" | "about" | "contact";

const STATIONS: { key: SectionKey; number: string; targetId: string | null }[] = [
    { key: "hero", number: "01", targetId: null },
    { key: "work", number: "02", targetId: "work" },
    { key: "capabilities", number: "03", targetId: "capabilities" },
    { key: "about", number: "04", targetId: "about" },
    { key: "contact", number: "05", targetId: "contact" },
];

export function ScrollRail() {
    const { t, locale } = useLanguage();
    const [activeSection, setActiveSection] = useState<SectionKey>("hero");

    useEffect(() => {
        let rafId: number | null = null;

        const computeActiveSection = (): SectionKey => {
            if (window.scrollY < 40) {
                return "hero";
            }

            const docHeight = document.documentElement.scrollHeight;
            if (window.innerHeight + window.scrollY >= docHeight - 24) {
                return "contact";
            }

            const triggerY = window.innerHeight * 0.35;
            let current: SectionKey = "hero";

            for (const station of STATIONS) {
                if (!station.targetId) continue;
                const el = document.getElementById(station.targetId);
                if (!el) continue;

                if (el.getBoundingClientRect().top <= triggerY) {
                    current = station.key;
                }
            }

            return current;
        };

        const scheduleUpdate = () => {
            if (rafId !== null) return;
            rafId = window.requestAnimationFrame(() => {
                rafId = null;
                const next = computeActiveSection();
                setActiveSection((prev) => (prev === next ? prev : next));
            });
        };

        scheduleUpdate();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate, { passive: true });

        return () => {
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, [locale]);

    const scrollToStation = (targetId: string | null) => {
        const prefersReducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

        if (!targetId) {
            window.scrollTo({ top: 0, behavior });
            return;
        }

        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior, block: "start" });
        }
    };

    return (
        <nav className="scroll-rail" aria-label={t.scrollRail.ariaLabel}>
            <ol className="scroll-rail-list">
                {STATIONS.map((station) => {
                    const isActive = activeSection === station.key;
                    return (
                        <li key={station.key}>
                            <button
                                type="button"
                                className="scroll-rail-btn"
                                data-active={isActive ? "true" : "false"}
                                aria-current={isActive ? "location" : undefined}
                                onClick={() => scrollToStation(station.targetId)}
                            >
                                <span className="scroll-rail-num">{station.number}</span>
                                <span>{t.scrollRail.sections[station.key]}</span>
                            </button>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}