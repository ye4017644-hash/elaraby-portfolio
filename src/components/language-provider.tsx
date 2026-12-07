"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, isLocale, type Dictionary, type Locale } from "@/lib/i18n";

interface LanguageContextType {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "elaraby-lang";

function readSavedLocale(): Locale {
    if (typeof window === "undefined") return "en";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isLocale(saved) ? saved : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    // Always start from the default ("en") so the server render and the
    // first client render match. The saved locale is applied in the effect
    // below, after mount. Reading localStorage in the initial state caused
    // a hydration mismatch: the server renders "WORK" while the client
    // renders "أعمالي", and React throws a hydration error.
    const [locale, setLocaleState] = useState<Locale>("en");

    useEffect(() => {
        // Sync React state with the browser-only external system (localStorage)
        // after mount. The Next.js "preventing flash before hydration" guide
        // lists useEffect deferral as the valid approach here: the server has
        // no localStorage, so the first render must use the default, and the
        // saved locale is applied once the client is mounted. The brief
        // English-first flash is acceptable: layout.tsx already sets
        // lang/dir pre-paint, so only the text swaps.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocaleState(readSavedLocale());
    }, []);

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, locale);
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    }, [locale]);

    const setLocale = (next: Locale) => setLocaleState(next);

    return (
        <LanguageContext.Provider value={{ locale, setLocale, t: dictionaries[locale] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within LanguageProvider");
    }
    return context;
}
