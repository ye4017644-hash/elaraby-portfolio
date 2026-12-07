"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { SiteHeader } from "./site-header";
import { ProjectBriefModal } from "./project-brief-modal";
import { useLanguage } from "./language-provider";

const BriefModalContext = createContext<(() => void) | undefined>(undefined);

export function HomeShell({ children }: { children: React.ReactNode }) {
    const [isBriefOpen, setIsBriefOpen] = useState(false);
    const openModal = useCallback(() => setIsBriefOpen(true), []);
    const closeModal = useCallback(() => setIsBriefOpen(false), []);

    return (
        <BriefModalContext.Provider value={openModal}>
            <SiteHeader onOpenModal={openModal} />
            {children}
            <ProjectBriefModal isOpen={isBriefOpen} onClose={closeModal} />
        </BriefModalContext.Provider>
    );
}

export function StartProjectButton() {
    const openModal = useContext(BriefModalContext);
    const { t } = useLanguage();

    return (
        <button
            type="button"
            onClick={openModal}
            style={{
                border: "1px solid #C6A15B",
                backgroundColor: "#C6A15B",
                color: "#11110F",
                padding: "14px 28px",
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "12px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                cursor: "pointer",
            }}
        >
            {t.nav.start}
        </button>
    );
}