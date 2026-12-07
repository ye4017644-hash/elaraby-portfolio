"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function subscribe(callback: () => void) {
    window.addEventListener("storage", callback);
    window.addEventListener("elaraby-theme-change", callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener("elaraby-theme-change", callback);
    };
}

// قراءة نقية تطابق ما طبقه سكربت التهيئة المبكر على documentElement
function getSnapshot(): Theme {
    if (typeof document !== "undefined") {
        if (document.documentElement.classList.contains("dark")) {
            return "dark";
        }
    }
    const saved = localStorage.getItem("elaraby-theme");
    if (saved === "light" || saved === "dark") {
        return saved;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getServerSnapshot(): Theme {
    return "dark";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    const toggleTheme = () => {
        const next: Theme = theme === "light" ? "dark" : "light";
        localStorage.setItem("elaraby-theme", next);
        document.documentElement.classList.toggle("dark", next === "dark");
        window.dispatchEvent(new Event("elaraby-theme-change"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
