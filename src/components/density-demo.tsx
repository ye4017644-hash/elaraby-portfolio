"use client";

import { useState } from "react";
import { useLanguage } from "./language-provider";

type LayoutMode = "EDITORIAL" | "COMPACT" | "EXPANDED";
type GapSize = "8px" | "16px" | "24px";

export function DensityDemo() {
    const { t } = useLanguage();
    const [density, setDensity] = useState<LayoutMode>("EDITORIAL");
    const [gapSize, setGapSize] = useState<GapSize>("16px");

    const desktopTemplate =
        density === "COMPACT"
            ? "repeat(3, 1fr)"
            : density === "EDITORIAL"
                ? "2fr 1fr 1fr"
                : "1fr 1fr";

    const mobileTemplate =
        density === "COMPACT"
            ? "repeat(3, 1fr)"
            : density === "EDITORIAL"
                ? "1fr (top) + 1fr 1fr"
                : "1fr (stacked)";

    return (
        <div
            style={{
                border: "1px solid var(--border)",
                backgroundColor: "var(--card-bg)",
                padding: "clamp(20px, 4vw, 32px)",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
            }}
        >
            {/* شريط التحكم التفاعلي */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    borderBottom: "1px solid var(--border)",
                    paddingBottom: "16px",
                }}
            >
                <div>
                    <span
                        style={{
                            display: "block",
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "11px",
                            textTransform: "uppercase",
                            letterSpacing: "0.14em",
                            color: "#C6A15B",
                        }}
                    >
                        {t.demo.label}
                    </span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
                    {/* Layout Mode Controls */}
                    <div
                        style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}
                        role="group"
                        aria-label="Layout structure controls"
                    >
                        {(["EDITORIAL", "COMPACT", "EXPANDED"] as const).map((mode) => (
                            <button
                                key={mode}
                                type="button"
                                onClick={() => setDensity(mode)}
                                style={{
                                    padding: "5px 10px",
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    fontSize: "11px",
                                    letterSpacing: "0.1em",
                                    border: "1px solid var(--border)",
                                    backgroundColor: density === mode ? "#C6A15B" : "transparent",
                                    color: density === mode ? "#11110F" : "var(--foreground)",
                                    fontWeight: density === mode ? 600 : 400,
                                    cursor: "pointer",
                                }}
                            >
                                {t.demo.modes[mode]}
                            </button>
                        ))}
                    </div>

                    {/* Spacing Gap Controls */}
                    <div
                        style={{ display: "flex", gap: "4px" }}
                        role="group"
                        aria-label="Grid gap controls"
                    >
                        {(["8px", "16px", "24px"] as const).map((g) => (
                            <button
                                key={g}
                                type="button"
                                onClick={() => setGapSize(g)}
                                style={{
                                    padding: "5px 8px",
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    fontSize: "10px",
                                    border: "1px solid var(--border)",
                                    backgroundColor: gapSize === g ? "var(--foreground)" : "transparent",
                                    color: gapSize === g ? "var(--background)" : "var(--muted)",
                                    cursor: "pointer",
                                }}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* منطقة المعاينة الحية */}
            <div
                className="density-grid"
                data-density={density}
                style={{ gap: gapSize }}
            >
                {[
                    { id: "01", name: t.demo.cells[0], span: density === "EDITORIAL" ? "2fr / full" : "1fr" },
                    { id: "02", name: t.demo.cells[1], span: "1fr" },
                    { id: "03", name: t.demo.cells[2], span: "1fr" },
                ].map((block) => (
                    <div
                        key={block.id}
                        style={{
                            border: "1px solid var(--border)",
                            backgroundColor: "var(--background)",
                            padding: density === "COMPACT" ? "14px" : "20px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            minHeight: "120px",
                            transition: "all 0.2s ease",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: "10px",
                                color: "#C6A15B",
                            }}
                        >
                            <span>{t.demo.cell} {block.id}</span>
                            <span>{block.span}</span>
                        </div>
                        <div>
                            <div style={{ fontSize: "0.92rem", fontWeight: 600, marginTop: "12px" }}>
                                {block.name}
                            </div>
                            <div
                                style={{
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    fontSize: "10px",
                                    color: "var(--muted)",
                                    marginTop: "4px",
                                }}
                            >
                                {t.demo.gap} {gapSize} · {t.demo.mode} {density}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* شريط مخرجات الـ CSS الحية يوضح الديسكتوب والموبايل بدقة */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "12px",
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "11px",
                    color: "var(--muted)",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "14px",
                }}
            >
                <span style={{ whiteSpace: "nowrap" }}>{t.demo.desktopGrid} {desktopTemplate}</span>
                <span style={{ whiteSpace: "nowrap" }}>{t.demo.mobileGrid} {mobileTemplate}</span>
                <span style={{ color: "#C6A15B", whiteSpace: "nowrap" }}>{t.demo.gap} {gapSize}</span>
            </div>
        </div>
    );
}