"use client";

import { useLanguage } from "./language-provider";

export type ProjectCategory = "WEB" | "VISUAL" | "WILDCARD" | "TOOLS";
export type ProjectFilterValue = "ALL" | ProjectCategory;

const FILTER_ORDER: ProjectFilterValue[] = [
    "ALL",
    "WEB",
    "VISUAL",
    "WILDCARD",
    "TOOLS",
];

interface ProjectFiltersProps {
    active: ProjectFilterValue;
    counts: Record<ProjectFilterValue, number>;
    onChange: (value: ProjectFilterValue) => void;
}

function formatCount(count: number): string {
    return String(count).padStart(2, "0");
}

export function ProjectFilters({ active, counts, onChange }: ProjectFiltersProps) {
    const { t } = useLanguage();

    return (
        <div
            className="project-filters"
            role="group"
            aria-label={t.work.filterAria}
        >
            {FILTER_ORDER.map((value) => {
                const isActive = active === value;
                const label = value === "ALL" ? t.work.all : t.categories[value];

                return (
                    <button
                        key={value}
                        type="button"
                        className="project-filter-btn"
                        data-active={isActive ? "true" : "false"}
                        aria-pressed={isActive}
                        onClick={() => onChange(value)}
                    >
                        <span>{label}</span>
                        <span className="project-filter-count">
                            {formatCount(counts[value])}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
