"use client";

import { siteConfig } from "@/lib/site";
import { useLanguage } from "./language-provider";

export function SiteFooter() {
    const { t } = useLanguage();
    return (
        <footer
            style={{
                borderTop: "1px solid var(--border)",
                padding: "48px 0",
                marginTop: "120px",
            }}
        >
            <div className="editorial-container">
                <div className="editorial-grid" style={{ alignItems: "center" }}>
                    <div
                        className="col-2-to-7"
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "16px",
                        }}
                    >
                        <span style={{ fontWeight: 600, letterSpacing: "-0.03em" }}>
                            {siteConfig.brand}
                        </span>
                    </div>

                    <div
                        className="col-7-to-12"
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "flex-end",
                            gap: "24px",
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "11px",
                            textTransform: "uppercase",
                            letterSpacing: "0.14em",
                        }}
                    >
                        <a href="#work" style={{ color: "var(--muted)", textDecoration: "none" }}>
                            {t.footer.work}
                        </a>
                        <a href="#capabilities" style={{ color: "var(--muted)", textDecoration: "none" }}>
                            {t.footer.capabilities}
                        </a>
                        <a href="#about" style={{ color: "var(--muted)", textDecoration: "none" }}>
                            {t.footer.about}
                        </a>
                        <a
                            href={`mailto:${siteConfig.email}`}
                            style={{ color: "#C6A15B", textDecoration: "none" }}
                        >
                            {t.footer.direct}
                        </a>
                        <span style={{ color: "var(--muted)" }}>© 2026</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}