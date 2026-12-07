"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { CopyEmailButton } from "./copy-email-button";
import { useLanguage } from "./language-provider";

const moscowTimeFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Moscow",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
});

function formatMoscowTime(): string {
    return moscowTimeFormatter.format(new Date());
}

export function StudioPass() {
    const { t } = useLanguage();
    const [flipped, setFlipped] = useState(false);
    const [time, setTime] = useState<string | null>(null);
    const tiltRef = useRef<HTMLDivElement>(null);

    // Client-only live clock for Cheboksary (Europe/Moscow) — prevents hydration mismatch
    useEffect(() => {
        const updateTime = () => setTime(formatMoscowTime());
        const initialTimer = setTimeout(updateTime, 0);
        const interval = setInterval(updateTime, 1000);

        return () => {
            clearTimeout(initialTimer);
            clearInterval(interval);
        };
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = tiltRef.current;
        if (!el) return;
        if (
            typeof window !== "undefined" &&
            (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
                !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
        ) {
            return;
        }

        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const maxTilt = 5;
        const tiltY = (px - 0.5) * (maxTilt * 2);
        const tiltX = (0.5 - py) * (maxTilt * 2);

        el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
        el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    };

    const handleMouseLeave = () => {
        const el = tiltRef.current;
        if (!el) return;
        el.style.setProperty("--tilt-x", "0deg");
        el.style.setProperty("--tilt-y", "0deg");
    };

    const toggleFlip = () => setFlipped((prev) => !prev);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
        }
    };

    return (
        <div
            className="studio-pass-scene"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div ref={tiltRef} className="studio-pass-tilt">
                <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={flipped}
                    aria-label={t.studioPass.flipAria}
                    className="studio-pass-card"
                    data-flipped={flipped ? "true" : "false"}
                    onClick={toggleFlip}
                    onKeyDown={handleKeyDown}
                >
                    {/* FRONT FACE — Portrait + Name + Status */}
                    <div className="studio-pass-face studio-pass-front" aria-hidden={flipped}>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "12px",
                                padding: "12px 16px",
                                borderBottom: "1px solid var(--border)",
                                backgroundColor: "var(--background)",
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: "10px",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                            }}
                        >
                            <span style={{ color: "#C6A15B", fontWeight: 600 }}>
                                {t.studioPass.badgeLabel}
                            </span>
                            <span style={{ color: "var(--muted)" }}>
                                {t.studioPass.flipToBack}
                            </span>
                        </div>

                        <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
                            <Image
                                src="/portrait.jpg"
                                alt="Portrait of Youssef Ehab on the river embankment in Cheboksary, Russia, at night"
                                fill
                                sizes="(max-width: 1024px) 90vw, 45vw"
                                className="studio-pass-photo"
                                priority={false}
                            />
                        </div>

                        <div
                            style={{
                                padding: "14px 16px",
                                borderTop: "1px solid var(--border)",
                                backgroundColor: "var(--background)",
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "10px",
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        fontSize: "1rem",
                                        fontWeight: 600,
                                        letterSpacing: "-0.02em",
                                        color: "var(--foreground)",
                                    }}
                                >
                                    {siteConfig.name}
                                </div>
                                <div
                                    style={{
                                        marginTop: "2px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "10px",
                                        letterSpacing: "0.12em",
                                        textTransform: "uppercase",
                                        color: "var(--muted)",
                                    }}
                                >
                                    {t.about.caption}
                                </div>
                            </div>

                            <span
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    border: "1px solid rgba(198, 161, 91, 0.55)",
                                    backgroundColor: "rgba(198, 161, 91, 0.1)",
                                    color: "#C6A15B",
                                    padding: "5px 10px",
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    fontSize: "10px",
                                    fontWeight: 600,
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                }}
                            >
                                <span
                                    aria-hidden="true"
                                    style={{
                                        width: "6px",
                                        height: "6px",
                                        borderRadius: "50%",
                                        backgroundColor: "#C6A15B",
                                    }}
                                />
                                {t.studioPass.status}
                            </span>
                        </div>
                    </div>

                    {/* BACK FACE — Live Cheboksary Time + Status + Direct Email */}
                    <div className="studio-pass-face studio-pass-back" aria-hidden={!flipped}>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "12px",
                                padding: "12px 16px",
                                borderBottom: "1px solid var(--border)",
                                backgroundColor: "var(--background)",
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: "10px",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                            }}
                        >
                            <span style={{ color: "#C6A15B", fontWeight: 600 }}>
                                {siteConfig.brand}
                            </span>
                            <span style={{ color: "var(--muted)" }}>
                                {t.studioPass.flipToFront}
                            </span>
                        </div>

                        <div
                            style={{
                                flex: 1,
                                padding: "clamp(20px, 3vw, 28px)",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                gap: "20px",
                            }}
                        >
                            {/* 01 / Live Cheboksary Clock */}
                            <div
                                style={{
                                    borderBottom: "1px solid var(--border)",
                                    paddingBottom: "20px",
                                }}
                            >
                                <span
                                    style={{
                                        display: "block",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: "var(--muted)",
                                    }}
                                >
                                    {t.studioPass.timeLabel}
                                </span>
                                <div
                                    className="studio-pass-clock"
                                    style={{
                                        marginTop: "10px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "clamp(2rem, 4vw, 2.75rem)",
                                        fontWeight: 600,
                                        letterSpacing: "-0.02em",
                                        color: "var(--foreground)",
                                        lineHeight: 1.1,
                                    }}
                                >
                                    {time ?? "--:--:--"}
                                </div>
                                <span
                                    style={{
                                        display: "inline-block",
                                        marginTop: "6px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "10px",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: "#C6A15B",
                                    }}
                                >
                                    {t.studioPass.timeZoneNote}
                                </span>
                            </div>

                            {/* 02 / Current Status */}
                            <div
                                style={{
                                    borderBottom: "1px solid var(--border)",
                                    paddingBottom: "20px",
                                }}
                            >
                                <span
                                    style={{
                                        display: "block",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: "var(--muted)",
                                        marginBottom: "8px",
                                    }}
                                >
                                    {t.studioPass.statusLabel}
                                </span>
                                <span
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "13px",
                                        fontWeight: 600,
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase",
                                        color: "#C6A15B",
                                    }}
                                >
                                    <span
                                        aria-hidden="true"
                                        style={{
                                            width: "7px",
                                            height: "7px",
                                            borderRadius: "50%",
                                            backgroundColor: "#C6A15B",
                                        }}
                                    />
                                    {t.studioPass.status}
                                </span>
                            </div>

                            {/* 03 / Direct Email + Copy */}
                            <div
                                onClick={(e) => e.stopPropagation()}
                                onKeyDown={(e) => e.stopPropagation()}
                            >
                                <span
                                    style={{
                                        display: "block",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "11px",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: "var(--muted)",
                                        marginBottom: "10px",
                                    }}
                                >
                                    {t.studioPass.emailLabel}
                                </span>
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        gap: "10px",
                                    }}
                                >
                                    <a
                                        href={`mailto:${siteConfig.email}`}
                                        style={{
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            color: "var(--foreground)",
                                            textDecoration: "underline",
                                            wordBreak: "break-all",
                                        }}
                                    >
                                        {siteConfig.email}
                                    </a>
                                    <CopyEmailButton />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}