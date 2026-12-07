"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";
import { useLanguage } from "./language-provider";

function fallbackCopy(text: string): boolean {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    let copied = false;
    try {
        copied = document.execCommand("copy");
    } catch {
        copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
}

export function CopyEmailButton() {
    const { t } = useLanguage();
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleCopy = async () => {
        let success = false;

        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(siteConfig.email);
                success = true;
            } catch {
                success = fallbackCopy(siteConfig.email);
            }
        } else {
            success = fallbackCopy(siteConfig.email);
        }

        if (!success) return;

        setCopied(true);
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
            setCopied(false);
            timeoutRef.current = null;
        }, 2000);
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={t.contact.copyAria}
            style={{
                border: copied ? "1px solid #C6A15B" : "1px solid var(--border)",
                backgroundColor: copied ? "rgba(198, 161, 91, 0.14)" : "transparent",
                color: copied ? "#C6A15B" : "var(--foreground)",
                padding: "3px 8px",
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "10px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease",
            }}
        >
            {copied ? t.contact.copied : t.contact.copy}
        </button>
    );
}