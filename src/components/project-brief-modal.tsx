"use client";

import React, { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";
import { useLanguage } from "./language-provider";
import { CopyEmailButton } from "./copy-email-button";

interface ProjectBriefModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const PROJECT_TYPES = [
    "Web",
    "Visual",
    "Interactive System",
    "Digital Product",
    "Not sure yet",
] as const;

const BUDGET_RANGES = [
    "< $1k",
    "$1k – $3k",
    "$3k – $5k",
    "$5k+",
    "Not sure yet",
] as const;

export function ProjectBriefModal({ isOpen, onClose }: ProjectBriefModalProps) {
    const { t } = useLanguage();
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [projectType, setProjectType] = useState<string>("Web");
    const [budget, setBudget] = useState<string>("Not sure yet");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [brief, setBrief] = useState("");
    const [website, setWebsite] = useState(""); // Honeypot field against bots
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const successBeforeName = t.modal.successText.split("{name}")[0];
    const successAfterName = t.modal.successText.split("{name}")[1]?.split("{email}")[0] ?? "";
    const successAfterEmail = t.modal.successText.split("{name}")[1]?.split("{email}")[1] ?? "";

    const modalRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (isOpen) {
            previousFocusRef.current = document.activeElement as HTMLElement;
            document.body.style.overflow = "hidden";

            setTimeout(() => {
                const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
                    'button, [href], input:not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                firstFocusable?.focus();
            }, 10);
        } else {
            document.body.style.overflow = "";
            previousFocusRef.current?.focus();
        }

        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isOpen) return;
            if (e.key === "Escape") {
                onClose();
            }
            if (e.key === "Tab" && modalRef.current) {
                const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
                    'button, [href], input:not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (focusableElements.length === 0) return;
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const submitBrief = async () => {
        if (formRef.current && !formRef.current.reportValidity()) {
            return;
        }

        if (!name.trim() || !email.trim() || brief.trim().length < 10) {
            setStatus("error");
            setErrorMessage(
                t.modal.validationError
            );
            return;
        }

        setStatus("loading");
        setErrorMessage("");

        try {
            const response = await fetch("/api/brief", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    projectType,
                    budget,
                    name,
                    email,
                    brief,
                    website,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.error || t.modal.submitError
                );
            }

            setStatus("success");
        } catch (err: unknown) {
            setStatus("error");
            setErrorMessage(
                err instanceof Error
                    ? err.message
                    : t.modal.submitError
            );
        }
    };

    const resetAndClose = () => {
        setStep(1);
        setStatus("idle");
        setErrorMessage("");
        onClose();
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="brief-modal-title"
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 50,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(17, 17, 15, 0.78)",
                backdropFilter: "blur(6px)",
                padding: "16px",
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) resetAndClose();
            }}
        >
            <div
                ref={modalRef}
                style={{
                    width: "100%",
                    maxWidth: "560px",
                    maxHeight: "90vh",
                    overflowY: "auto",
                    backgroundColor: "var(--background)",
                    color: "var(--foreground)",
                    border: "1px solid var(--border)",
                    padding: "clamp(20px, 4vw, 32px)",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.35)",
                }}
            >
                {/* Modal Header */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderBottom: "1px solid var(--border)",
                        paddingBottom: "16px",
                        marginBottom: "24px",
                    }}
                >
                    <div>
                        <span
                            style={{
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: "11px",
                                color: "#C6A15B",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                            }}
                        >
                            {t.modal.stepOfTemplate.replace("{step}", String(step))}
                        </span>
                        <h2
                            id="brief-modal-title"
                            style={{
                                margin: "4px 0 0 0",
                                fontSize: "1.25rem",
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            {t.modal.title}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={resetAndClose}
                        aria-label={t.modal.closeLabel}
                        style={{
                            border: "1px solid var(--border)",
                            backgroundColor: "transparent",
                            color: "var(--foreground)",
                            width: "34px",
                            height: "34px",
                            cursor: "pointer",
                            fontFamily: "var(--font-geist-mono), monospace",
                        }}
                    >
                        ✕
                    </button>
                </div>

                {status === "success" ? (
                    <div style={{ padding: "24px 0" }}>
                        <p
                            style={{
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: "12px",
                                color: "#C6A15B",
                                textTransform: "uppercase",
                                letterSpacing: "0.14em",
                            }}
                        >
                            {t.modal.successLabel}
                        </p>
                        <p style={{ fontSize: "1.05rem", lineHeight: 1.6, margin: "12px 0 24px 0" }}>
                            {successBeforeName}
                            {name}
                            {successAfterName}
                            <strong>{email}</strong>
                            {successAfterEmail}
                        </p>
                        <button
                            type="button"
                            onClick={resetAndClose}
                            style={{
                                border: "1px solid var(--foreground)",
                                backgroundColor: "var(--foreground)",
                                color: "var(--background)",
                                padding: "10px 20px",
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: "12px",
                                textTransform: "uppercase",
                                letterSpacing: "0.12em",
                                cursor: "pointer",
                            }}
                        >
                            {t.modal.done}
                        </button>
                    </div>
                ) : (
                    <>
                        {/* STEP 1: Project Type */}
                        {step === 1 && (
                            <div>
                                <p
                                    style={{
                                        margin: "0 0 16px 0",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.12em",
                                        color: "var(--muted)",
                                    }}
                                >
                                    {t.modal.step1Label}
                                </p>
                                <div style={{ display: "grid", gap: "10px", marginBottom: "28px" }}>
                                    {PROJECT_TYPES.map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setProjectType(type)}
                                            style={{
                                                padding: "14px 16px",
                                                border:
                                                    projectType === type
                                                        ? "1px solid #C6A15B"
                                                        : "1px solid var(--border)",
                                                backgroundColor:
                                                    projectType === type
                                                        ? "rgba(198, 161, 91, 0.1)"
                                                        : "transparent",
                                                color: "var(--foreground)",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "12px",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.12em",
                                                cursor: "pointer",
                                                display: "flex",
                                                justifyContent: "space-between",
                                            }}
                                        >
                                            <span>{t.modal.types[type]}</span>
                                            {projectType === type && <span style={{ color: "#C6A15B" }}>●</span>}
                                        </button>
                                    ))}
                                </div>
                                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        style={{
                                            border: "1px solid var(--foreground)",
                                            backgroundColor: "var(--foreground)",
                                            color: "var(--background)",
                                            padding: "10px 22px",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.12em",
                                            cursor: "pointer",
                                        }}
                                    >
                                        {t.modal.nextBudget}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Budget */}
                        {step === 2 && (
                            <div>
                                <p
                                    style={{
                                        margin: "0 0 16px 0",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.12em",
                                        color: "var(--muted)",
                                    }}
                                >
                                    {t.modal.step2Label}
                                </p>
                                <div style={{ display: "grid", gap: "10px", marginBottom: "28px" }}>
                                    {BUDGET_RANGES.map((range) => (
                                        <button
                                            key={range}
                                            type="button"
                                            onClick={() => setBudget(range)}
                                            style={{
                                                padding: "14px 16px",
                                                border:
                                                    budget === range
                                                        ? "1px solid #C6A15B"
                                                        : "1px solid var(--border)",
                                                backgroundColor:
                                                    budget === range
                                                        ? "rgba(198, 161, 91, 0.1)"
                                                        : "transparent",
                                                color: "var(--foreground)",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "12px",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.12em",
                                                cursor: "pointer",
                                                display: "flex",
                                                justifyContent: "space-between",
                                            }}
                                        >
                                            <span>{t.modal.budgets[range]}</span>
                                            {budget === range && <span style={{ color: "#C6A15B" }}>●</span>}
                                        </button>
                                    ))}
                                </div>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        style={{
                                            border: "1px solid var(--border)",
                                            backgroundColor: "transparent",
                                            color: "var(--foreground)",
                                            padding: "10px 18px",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.12em",
                                            cursor: "pointer",
                                        }}
                                    >
                                        {t.modal.back}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        style={{
                                            border: "1px solid var(--foreground)",
                                            backgroundColor: "var(--foreground)",
                                            color: "var(--background)",
                                            padding: "10px 22px",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.12em",
                                            cursor: "pointer",
                                        }}
                                    >
                                        {t.modal.nextDetails}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Brief & Contact */}
                        {step === 3 && (
                            <form ref={formRef} action={submitBrief}>
                                <p
                                    style={{
                                        margin: "0 0 16px 0",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "12px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.12em",
                                        color: "var(--muted)",
                                    }}
                                >
                                    {t.modal.step3Label}
                                </p>

                                {/* Honeypot hidden field */}
                                <div
                                    aria-hidden="true"
                                    style={{
                                        position: "absolute",
                                        left: "-9999px",
                                        width: "1px",
                                        height: "1px",
                                        overflow: "hidden",
                                    }}
                                >
                                    <label htmlFor="brief-website">Website</label>
                                    <input
                                        id="brief-website"
                                        name="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={website}
                                        onChange={(e) => setWebsite(e.target.value)}
                                    />
                                </div>

                                <div style={{ display: "grid", gap: "14px", marginBottom: "16px" }}>
                                    <div>
                                        <label
                                            htmlFor="brief-name"
                                            style={{
                                                display: "block",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "11px",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.12em",
                                                marginBottom: "6px",
                                            }}
                                        >
                                            {t.modal.nameLabel}
                                        </label>
                                        <input
                                            id="brief-name"
                                            name="name"
                                            type="text"
                                            required
                                            minLength={2}
                                            maxLength={100}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            style={{
                                                width: "100%",
                                                padding: "10px 12px",
                                                border: "1px solid var(--border)",
                                                backgroundColor: "transparent",
                                                color: "var(--foreground)",
                                                fontSize: "0.95rem",
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="brief-email"
                                            style={{
                                                display: "block",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "11px",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.12em",
                                                marginBottom: "6px",
                                            }}
                                        >
                                            {t.modal.emailLabel}
                                        </label>
                                        <input
                                            id="brief-email"
                                            name="email"
                                            type="email"
                                            required
                                            maxLength={160}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            style={{
                                                width: "100%",
                                                padding: "10px 12px",
                                                border: "1px solid var(--border)",
                                                backgroundColor: "transparent",
                                                color: "var(--foreground)",
                                                fontSize: "0.95rem",
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="brief-summary"
                                            style={{
                                                display: "block",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "11px",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.12em",
                                                marginBottom: "6px",
                                            }}
                                        >
                                            {t.modal.briefLabel}
                                        </label>
                                        <textarea
                                            id="brief-summary"
                                            name="brief"
                                            rows={4}
                                            required
                                            minLength={10}
                                            maxLength={3000}
                                            value={brief}
                                            onChange={(e) => setBrief(e.target.value)}
                                            placeholder={t.modal.briefPlaceholder}
                                            style={{
                                                width: "100%",
                                                padding: "10px 12px",
                                                border: "1px solid var(--border)",
                                                backgroundColor: "transparent",
                                                color: "var(--foreground)",
                                                fontSize: "0.95rem",
                                                resize: "vertical",
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Transparent Privacy Note */}
                                <p
                                    style={{
                                        margin: "0 0 16px 0",
                                        fontSize: "0.78rem",
                                        lineHeight: 1.5,
                                        color: "var(--muted)",
                                    }}
                                >
                                    {t.modal.privacy}
                                </p>

                                {status === "error" && (
                                    <p
                                        role="alert"
                                        style={{
                                            color: "#E57373",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "11px",
                                            lineHeight: 1.5,
                                            marginBottom: "16px",
                                        }}
                                    >
                                        {errorMessage}
                                    </p>
                                )}

                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: "12px",
                                    }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        style={{
                                            border: "1px solid var(--border)",
                                            backgroundColor: "transparent",
                                            color: "var(--foreground)",
                                            padding: "10px 18px",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.12em",
                                            cursor: "pointer",
                                        }}
                                    >
                                        {t.modal.back}
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={status === "loading"}
                                        style={{
                                            border: "1px solid #C6A15B",
                                            backgroundColor: "#C6A15B",
                                            color: "#11110F",
                                            padding: "10px 24px",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "12px",
                                            fontWeight: 600,
                                            textTransform: "uppercase",
                                            letterSpacing: "0.12em",
                                            cursor: status === "loading" ? "wait" : "pointer",
                                        }}
                                    >
                                        {status === "loading" ? t.modal.sending : t.modal.send}
                                    </button>
                                </div>
                            </form>
                        )}
                    </>
                )}

                {/* Fallback Direct Email */}
                <div
                    style={{
                        marginTop: "24px",
                        borderTop: "1px solid var(--border)",
                        paddingTop: "14px",
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "11px",
                        color: "var(--muted)",
                    }}
                >
                    <span>{t.modal.preferDirect}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <a
                            href={`mailto:${siteConfig.email}?subject=Project%20Inquiry%20—%20ELARABY`}
                            style={{
                                color: "#C6A15B",
                                textDecoration: "none",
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
    );
}