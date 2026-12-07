export type WorkItem = {
    id: string;
    number: string;
    category: "WEB" | "VISUAL" | "WILDCARD" | "TOOLS";
    title: string;
    label: "CONCEPT" | "STUDY" | "CLIENT" | "TOOL";
    year: string;
    role: string;
    summary: string;
    visualAlt: string;
    tools?: string[];
    github?: string;
    featured?: boolean;
};

export const projects: WorkItem[] = [
    {
        id: "editorial-web-concept",
        number: "01",
        category: "WEB",
        title: "Monolith — Architectural Studio Web Concept",
        label: "CONCEPT",
        year: "2026",
        role: "Web Design & Front-end Structure",
        summary:
            "Concept website for an architectural studio showcasing a structured top navigation bar, 12-column desktop editorial layout, and an adapted mobile viewport side-by-side.",
        visualAlt:
            "Desktop and mobile interface preview for Monolith Architectural Studio showing navigation and project index.",
        tools: ["Responsive Grid", "Navigation Design", "Desktop & Mobile"],
    },
    {
        id: "brand-direction-study",
        number: "02",
        category: "VISUAL",
        title: "Kinetix — Brand Identity & Visual Direction Study",
        label: "STUDY",
        year: "2026",
        role: "Visual Identity & Typography",
        summary:
            "Independent visual identity study featuring a geometric logo mark, typographic hierarchy, dedicated industrial color palette, and social/application card assets.",
        visualAlt:
            "Brand board for Kinetix showing logo mark, typography rules, color tokens, and application assets.",
        tools: ["Logo System", "Typography", "Social & Brand Assets"],
    },
    {
        id: "interactive-interface-study",
        number: "03",
        category: "WILDCARD",
        title: "Token Matrix — Interactive Layout & Spacing Explorer",
        label: "STUDY",
        year: "2026",
        role: "Interactive Front-end Tool",
        summary:
            "Live front-end utility built with React state. Visitors can switch layout structures and spacing tokens directly inside the canvas to inspect real-time CSS Grid changes across desktop and mobile.",
        visualAlt:
            "Interactive layout control panel allowing users to switch grid columns and spacing live.",
        tools: ["React State", "Live CSS Grid", "Interactive UI"],
    },
    {
        id: "cyber-tools",
        number: "04",
        category: "TOOLS",
        title: "Cyber Tools — Python Security Utilities",
        label: "TOOL",
        year: "2026",
        role: "Python Security Tools",
        summary:
            "Two real command-line security tools in Python, built and tested locally. A password strength checker that measures entropy and flags personal information inside passwords, and a port scanner that probes common ports on a target machine. Both are published open-source on GitHub.",
        visualAlt:
            "Terminal output of the Cyber Tools: password checker scoring 7 out of 7 Strong with 170.4 bits of entropy, and port scanner reporting 12 ports scanned with none open.",
        tools: ["Python", "Entropy Analysis", "Socket Scanning"],
        github: "https://github.com/ye4017644-hash/cyber-tools",
        featured: true,
    },
];
