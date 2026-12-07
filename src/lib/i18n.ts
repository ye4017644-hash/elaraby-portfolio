/* i18n dictionaries for ELARABY — English, Arabic, Russian, Spanish.
   English is the source of truth; every other locale must provide every key
   (the Dictionary type enforces it at build time).
   Project mockup contents (Monolith screens, Kinetix board, terminal output)
   intentionally stay in English — they depict the real artifacts. */

export type Locale = "en" | "ar" | "ru" | "es";

export const LOCALES: { code: Locale; label: string; dir: "ltr" | "rtl" }[] = [
    { code: "en", label: "EN", dir: "ltr" },
    { code: "ar", label: "ع", dir: "rtl" },
    { code: "ru", label: "RU", dir: "ltr" },
    { code: "es", label: "ES", dir: "ltr" },
];

export function isLocale(value: string | null): value is Locale {
    return value === "en" || value === "ar" || value === "ru" || value === "es";
}

export interface ProjectStrings {
    title: string;
    summary: string;
    role: string;
    problem: string;
    architecture: string;
    decisions: string;
    result: string;
}

export interface Dictionary {
    nav: { work: string; about: string; start: string };
    scrollRail: {
        ariaLabel: string;
        sections: {
            hero: string;
            work: string;
            capabilities: string;
            about: string;
            contact: string;
        };
    };
    hero: {
        eyebrow: string;
        line1: string;
        line2: string;
        line3: string;
        intro: string;
        viewWork: string;
        meta1: string;
        meta2: string;
        meta3: string;
    };
    work: {
        title: string;
        list: string;
        all: string;
        filterAria: string;
        featured: string;
        viewGithub: string;
        viewCaseStudy: string;
        hideCaseStudy: string;
        caseLabels: {
            problem: string;
            architecture: string;
            decisions: string;
            result: string;
        };
    };
    categories: Record<"WEB" | "VISUAL" | "WILDCARD" | "TOOLS", string>;
    labels: Record<"CONCEPT" | "STUDY" | "CLIENT" | "TOOL", string>;
    projects: Record<string, ProjectStrings>;
    capabilities: {
        label: string;
        heading: string;
        items: { title: string; description: string; proof: string }[];
    };
    about: {
        label: string;
        p1: string;
        p2: string;
        p3: string;
        caption: string;
        metadataLabel: string;
        metaLabels: { name: string; field: string; university: string; year: string; focus: string };
        metaValues: { field: string; university: string; year: string; focus: string };
    };
    studioPass: {
        badgeLabel: string;
        statusLabel: string;
        status: string;
        timeLabel: string;
        timeZoneNote: string;
        emailLabel: string;
        flipToBack: string;
        flipToFront: string;
        flipAria: string;
    };
    contact: {
        label: string;
        heading: string;
        text: string;
        direct: string;
        copy: string;
        copied: string;
        copyAria: string;
    };
    footer: { work: string; capabilities: string; about: string; direct: string };
    modal: {
        title: string;
        stepOfTemplate: string;
        step1Label: string;
        step2Label: string;
        step3Label: string;
        types: Record<"Web" | "Visual" | "Interactive System" | "Digital Product" | "Not sure yet", string>;
        budgets: Record<string, string>;
        nextBudget: string;
        nextDetails: string;
        back: string;
        nameLabel: string;
        emailLabel: string;
        briefLabel: string;
        briefPlaceholder: string;
        privacy: string;
        validationError: string;
        submitError: string;
        send: string;
        sending: string;
        successLabel: string;
        successText: string;
        done: string;
        preferDirect: string;
        closeLabel: string;
    };
    demo: {
        label: string;
        modes: Record<"EDITORIAL" | "COMPACT" | "EXPANDED", string>;
        cells: [string, string, string];
        cell: string;
        desktopGrid: string;
        mobileGrid: string;
        gap: string;
        mode: string;
    };
}

export const dictionaries: Record<Locale, Dictionary> = {
    en: {
        nav: { work: "WORK", about: "ABOUT", start: "START A PROJECT" },
        scrollRail: {
            ariaLabel: "Page sections",
            sections: {
                hero: "Intro",
                work: "Work",
                capabilities: "Capabilities",
                about: "About",
                contact: "Contact",
            },
        },
        hero: {
            eyebrow: "YOUSSEF EHAB — FRONT-END · VISUAL DESIGN · RUSSIA",
            line1: "I DESIGN.",
            line2: "I BUILD.",
            line3: "I MAKE IDEAS REAL.",
            intro: "Design, code, and security as one craft. I'm a third-year Informatics student at Moscow Polytechnic University building responsive web interfaces, interactive tools, and Python security utilities that actually work.",
            viewWork: "VIEW SELECTED WORK ↓",
            meta1: "BASED IN CHEBOKSARY, RUSSIA",
            meta2: "04 PROJECTS — 2026",
            meta3: "SCROLL ↓",
        },
        work: {
            title: "SELECTED WORK",
            list: "MONOLITH · KINETIX · TOKEN MATRIX · CYBER TOOLS",
            all: "ALL",
            filterAria: "Filter projects by category",
            featured: "★ FEATURED",
            viewGithub: "VIEW ON GITHUB →",
            viewCaseStudy: "VIEW CASE STUDY ↓",
            hideCaseStudy: "HIDE CASE STUDY ↑",
            caseLabels: {
                problem: "PROBLEM",
                architecture: "ARCHITECTURE",
                decisions: "TECHNICAL DECISIONS",
                result: "VERIFIED RESULT",
            },
        },
        categories: { WEB: "WEB", VISUAL: "VISUAL", WILDCARD: "WILDCARD", TOOLS: "TOOLS" },
        labels: { CONCEPT: "CONCEPT", STUDY: "STUDY", CLIENT: "CLIENT", TOOL: "TOOL" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — Architectural Studio Web Concept",
                summary:
                    "Concept website for an architectural studio showcasing a structured top navigation bar, 12-column desktop editorial layout, and an adapted mobile viewport side-by-side.",
                role: "Web Design & Front-end Structure",
                problem:
                    "An architectural studio needs a website that feels structured and editorial on desktop, yet still works cleanly on a phone — without turning into a separate site.",
                architecture:
                    "A 12-column desktop editorial grid with a structured top navigation bar, paired side by side with an adapted 375px single-column mobile viewport and drawer navigation.",
                decisions:
                    "Kept both viewports visible side by side inside one concept study so layout hierarchy, spacing, and navigation behavior can be compared directly rather than designed in isolation.",
                result:
                    "One unified concept presenting the same studio identity across desktop and mobile, with navigation, hierarchy, and spacing intact.",
            },
            "brand-direction-study": {
                title: "Kinetix — Brand Identity & Visual Direction Study",
                summary:
                    "Independent visual identity study featuring a geometric logo mark, typographic hierarchy, dedicated industrial color palette, and social/application card assets.",
                role: "Visual Identity & Typography",
                problem:
                    "A brand needs one cohesive visual system that works everywhere — from the logo to a social post — instead of disconnected pieces.",
                architecture:
                    "A four-part identity board combining a geometric KX logo mark and wordmark, a dedicated industrial palette (Signal #E85D04, Carbon #0F1115, Stone #D8D6D0), a typography hierarchy, and 1080×1350 social card templates.",
                decisions:
                    "Paired Geist Sans Display 700 with Geist Mono technical labels and a high-contrast industrial palette on a 2x module clearspace grid so every asset follows the same visual rules.",
                result:
                    "A complete visual identity board where logo, palette, typography, and social templates speak one consistent visual language.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — Interactive Layout & Spacing Explorer",
                summary:
                    "Live front-end utility built with React state. Visitors can switch layout structures and spacing tokens directly inside the canvas to inspect real-time CSS Grid changes across desktop and mobile.",
                role: "Interactive Front-end Tool",
                problem:
                    "Grid columns and spacing tokens are abstract numbers — hard to judge until you see them change a real layout.",
                architecture:
                    "A client-side React state utility embedded directly in the page, switching between Editorial, Compact, and Expanded layout modes and updating live CSS Grid tracks and gap tokens.",
                decisions:
                    "Built with pure React state and native CSS Grid without external UI libraries so visitors can inspect desktop and mobile grid behavior directly inside the canvas with instant feedback.",
                result:
                    "A working live front-end utility where layout structures and spacing tokens can be inspected in real time instead of imagined from a static spec.",
            },
            "cyber-tools": {
                title: "Cyber Tools — Python Security Utilities",
                summary:
                    "Two real command-line security tools in Python, built and tested locally. A password strength checker that measures entropy and flags personal information inside passwords, and a port scanner that probes common ports on a target machine. Both are published open-source on GitHub.",
                role: "Python Security Tools",
                problem:
                    "Weak passwords and unknown open ports are invisible risks — people cannot see them, so they ignore them.",
                architecture:
                    "Two standalone Python command-line utilities built and tested locally on Ubuntu (WSL): a password strength checker measuring entropy and flagging personal data, and a port scanner probing common ports on localhost (127.0.0.1).",
                decisions:
                    "Kept both tools lightweight in Python CLI and restricted port-scanning tests strictly to the local machine (127.0.0.1) so they stay transparent, auditable, and safe as open-source utilities.",
                result:
                    "Verified local output — password scored 7/7 STRONG at 170.4 bits of entropy, and 12 ports scanned with 0 open. Both utilities are published open-source on GitHub.",
            },
        },
        capabilities: {
            label: "03 / CAPABILITIES",
            heading: "WHAT I ACTUALLY BUILD",
            items: [
                {
                    title: "WEB",
                    description: "Responsive websites, structured grids, and focused landing pages.",
                    proof: "01 / Monolith Concept",
                },
                {
                    title: "VISUAL",
                    description: "Visual direction, typography systems, and digital brand identity.",
                    proof: "02 / Kinetix Identity Study",
                },
                {
                    title: "INTERACTIVE SYSTEMS & TOOLS",
                    description: "Interactive web interfaces, live layout controls, and practical digital tools.",
                    proof: "03 / Token Matrix Explorer",
                },
                {
                    title: "SECURITY TOOLS",
                    description: "Practical Python security utilities — password strength analysis and port scanning.",
                    proof: "04 / Cyber Tools",
                },
            ],
        },
        about: {
            label: "ABOUT / YOUSSEF EHAB",
            p1: "I'm Youssef Ehab, an Egyptian Informatics student in my third year at Moscow Polytechnic University, Russia. I build websites and tools — front-end, design, and code — and I learn by building real things, not by memorizing.",
            p2: "I care about how a website feels when you use it: how it communicates, how you move through it, and how it behaves on every screen. For me, design and code are one job, not two.",
            p3: "Currently I'm stepping into the cybersecurity field, continuing on my journey of growth.",
            caption: "YOUSSEF EHAB — CHEBOKSARY, RUSSIA",
            metadataLabel: "PROFILE METADATA",
            metaLabels: { name: "NAME", field: "FIELD", university: "UNIVERSITY", year: "STUDY YEAR", focus: "FOCUS" },
            metaValues: {
                field: "Informatics",
                university: "Moscow Polytechnic University (Cheboksary Branch)",
                year: "Third Year",
                focus: "Front-end Development & Visual Design",
            },
        },
        studioPass: {
            badgeLabel: "ELARABY STUDIO PASS",
            statusLabel: "CURRENT STATUS",
            status: "STUDYING & BUILDING",
            timeLabel: "LOCAL TIME · CHEBOKSARY",
            timeZoneNote: "MSK · UTC+3",
            emailLabel: "DIRECT EMAIL",
            flipToBack: "FLIP FOR DETAILS ↻",
            flipToFront: "FLIP TO PORTRAIT ↻",
            flipAria: "Flip ELARABY Studio Pass card",
        },
        contact: {
            label: "05 / CONTACT",
            heading: "START A PROJECT OR SEND A DIRECT INQUIRY.",
            text: "Share your project direction in three short steps, or reach out directly via email.",
            direct: "DIRECT EMAIL:",
            copy: "COPY",
            copied: "COPIED ✓",
            copyAria: "Copy email address to clipboard",
        },
        footer: { work: "WORK", capabilities: "CAPABILITIES", about: "ABOUT", direct: "DIRECT EMAIL" },
        modal: {
            title: "START A PROJECT",
            stepOfTemplate: "STEP 0{step} OF 03",
            step1Label: "01 / SELECT PROJECT DIRECTION",
            step2Label: "02 / ESTIMATED BUDGET (OPTIONAL)",
            step3Label: "03 / PROJECT BRIEF & CONTACT",
            types: {
                Web: "Web",
                Visual: "Visual",
                "Interactive System": "Interactive System",
                "Digital Product": "Digital Product",
                "Not sure yet": "Not sure yet",
            },
            budgets: {
                "< $1k": "< $1k",
                "$1k – $3k": "$1k – $3k",
                "$3k – $5k": "$3k – $5k",
                "$5k+": "$5k+",
                "Not sure yet": "Not sure yet",
            },
            nextBudget: "NEXT: BUDGET →",
            nextDetails: "NEXT: DETAILS →",
            back: "← BACK",
            nameLabel: "YOUR NAME *",
            emailLabel: "YOUR EMAIL *",
            briefLabel: "PROJECT IDEA & TIMELINE *",
            briefPlaceholder: "What are we building, and what is the primary goal?",
            privacy:
                "Submissions are processed via Formspree and delivered to my inbox solely to respond to your project inquiry.",
            validationError:
                "Please enter your name, a valid email, and at least 10 characters for the project brief.",
            submitError: "Submission could not be verified. Please use the direct email below.",
            send: "SEND BRIEF",
            sending: "SENDING...",
            successLabel: "BRIEF RECEIVED",
            successText:
                "Thank you, {name}. Your project brief has been delivered. I will review the scope and reply to {email} shortly.",
            done: "DONE",
            preferDirect: "PREFER DIRECT EMAIL?",
            closeLabel: "Close project brief modal",
        },
        demo: {
            label: "LIVE INTERACTIVE TOOL — CLICK TO CHANGE LAYOUT",
            modes: { EDITORIAL: "EDITORIAL", COMPACT: "COMPACT", EXPANDED: "EXPANDED" },
            cells: ["PRIMARY COLUMN", "SECONDARY SLOT", "UTILITY MODULE"],
            cell: "CELL",
            desktopGrid: "DESKTOP GRID:",
            mobileGrid: "MOBILE GRID:",
            gap: "GAP:",
            mode: "MODE:",
        },
    },

    ar: {
        nav: { work: "أعمالي", about: "عنّي", start: "ابدأ مشروعًا" },
        scrollRail: {
            ariaLabel: "أقسام الصفحة",
            sections: {
                hero: "البداية",
                work: "الأعمال",
                capabilities: "القدرات",
                about: "عنّي",
                contact: "تواصل",
            },
        },
        hero: {
            eyebrow: "يوسف إيهاب — تطوير واجهات · تصميم بصري · روسيا",
            line1: "أصمّم.",
            line2: "أبني.",
            line3: "أحوّل الأفكار إلى واقع.",
            intro: "التصميم والبرمجة والأمن السيبراني حرفة واحدة. طالب معلوماتية في السنة الثالثة بجامعة موسكو بوليتكنيك، أبني واجهات ويب متجاوبة وأدوات تفاعلية وأدوات أمن سيبراني بلغة بايثون تعمل على أرض الواقع.",
            viewWork: "شاهد الأعمال المختارة ↓",
            meta1: "مقيم في تشيبوكساري، روسيا",
            meta2: "4 مشاريع — 2026",
            meta3: "مرّر للأسفل ↓",
        },
        work: {
            title: "أعمال مختارة",
            list: "MONOLITH · KINETIX · TOKEN MATRIX · CYBER TOOLS",
            all: "الكل",
            filterAria: "تصفية المشاريع حسب التصنيف",
            featured: "★ مميّز",
            viewGithub: "عرض على GitHub ←",
            viewCaseStudy: "عرض دراسة الحالة ↓",
            hideCaseStudy: "إخفاء دراسة الحالة ↑",
            caseLabels: {
                problem: "المشكلة",
                architecture: "المعمارية",
                decisions: "القرارات التقنية",
                result: "النتيجة الموثّقة",
            },
        },
        categories: { WEB: "ويب", VISUAL: "بصري", WILDCARD: "تجريبي", TOOLS: "أدوات" },
        labels: { CONCEPT: "مفهوم", STUDY: "دراسة", CLIENT: "عميل", TOOL: "أداة" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — مفهوم موقع ويب لاستوديو معماري",
                summary:
                    "مفهوم موقع ويب لاستوديو معماري يعرض شريط تنقّل علويًا منظمًا، وتخطيطًا تحريريًا من 12 عمودًا على سطح المكتب، وعرضًا متكيفًا للهاتف جنبًا إلى جنب.",
                role: "تصميم ويب وبنية الواجهة الأمامية",
                problem:
                    "استوديو معماري يحتاج موقعًا يبدو منظمًا وتحريريًا على شاشة سطح المكتب، ويعمل بسلاسة على الهاتف أيضًا — دون أن يتحوّل إلى موقع مختلف.",
                architecture:
                    "شبكة تحريرية من 12 عمودًا لسطح المكتب مع شريط تنقّل علوي منظم، معروضة جنبًا إلى جنب مع عرض هاتف متكيف بعمود واحد (375px) وقائمة تنقّل جانبية.",
                decisions:
                    "عُرض التخطيطان جنبًا إلى جنب داخل دراسة واحدة لمقارنة التسلسل الهرمي والمسافات وسلوك التنقّل مباشرة بدل تصميم كل شاشة بمعزل عن الأخرى.",
                result:
                    "مفهوم واحد متماسك يقدّم هوية الاستوديو نفسها على الشاشتين، مع بقاء التنقّل والتسلسل الهرمي والمسافات سليمة.",
            },
            "brand-direction-study": {
                title: "Kinetix — دراسة هوية بصرية واتجاه بصري",
                summary:
                    "دراسة هوية بصرية مستقلة تتضمن علامة شعار هندسية، وتسلسلًا هرميًا للخطوط، ولوحة ألوان صناعية مخصصة، وأصولًا لبطاقات التواصل الاجتماعي والتطبيقات.",
                role: "هوية بصرية وخطوط",
                problem:
                    "علامة تجارية تحتاج نظامًا بصريًا واحدًا متماسكًا يعمل في كل مكان — من الشعار إلى منشور التواصل الاجتماعي — بدلًا من قطع منفصلة.",
                architecture:
                    "لوحة هوية من أربعة أجزاء تجمع علامة شعار KX الهندسية، ولوحة ألوان صناعية مخصصة (Signal #E85D04 و Carbon #0F1115 و Stone #D8D6D0)، وتسلسلًا هرميًا للخطوط، وقوالب بطاقات اجتماعية بمقاس 1080×1350.",
                decisions:
                    "تم الجمع بين خط Geist Sans Display 700 وتسميات Geist Mono التقنية مع لوحة ألوان عالية التباين وشبكة فراغ أمان بمقدار 2x لتتبع جميع الأصول القواعد البصرية نفسها.",
                result:
                    "لوحة هوية بصرية كاملة يتحدث فيها الشعار ولوحة الألوان والخطوط وقوالب التواصل الاجتماعي لغة بصرية واحدة.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — مستكشف تفاعلي للتخطيط والمسافات",
                summary:
                    "أداة واجهة أمامية حيّة مبنية بحالة React. يستطيع الزائر تبديل بنى التخطيط ورموز المسافات مباشرة داخل اللوحة لمعاينة تغيّرات CSS Grid في الوقت الفعلي على سطح المكتب والهاتف.",
                role: "أداة واجهة أمامية تفاعلية",
                problem:
                    "أعمدة الشبكة ورموز المسافات أرقام مجردة — يصعب الحكم عليها حتى تراها تغيّر تخطيطًا حقيقيًا.",
                architecture:
                    "أداة React تعمل على جانب العميل مدمجة مباشرة داخل الصفحة، تبدّل بين أوضاع التخطيط التحريري والمضغوط والموسّع وتحدّث مسارات CSS Grid وقيم الفراغات لحظيًا.",
                decisions:
                    "بُنيت بحالة React الخالصة و CSS Grid الأصلي دون مكتبات واجهات خارجية ليعاين الزائر سلوك شبكتَي سطح المكتب والهاتف مباشرة داخل اللوحة باستجابة فورية.",
                result:
                    "أداة واجهة أمامية حيّة وعاملة تتيح معاينة بنى التخطيط ورموز المسافات في الوقت الفعلي بدلًا من تخيّلها من مواصفة ثابتة.",
            },
            "cyber-tools": {
                title: "Cyber Tools — أدوات أمن سيبراني بلغة بايثون",
                summary:
                    "أداتان حقيقيتان لسطر الأوامر في الأمن السيبراني بلغة بايثون، مبنيتان ومختبَرتان محليًا. فاحص قوّة كلمات المرور يقيس الإنتروبيا ويرصد المعلومات الشخصية داخل كلمات المرور، وماسح المنافذ يفحص المنافذ الشائعة على الجهاز المستهدف. كلاهما منشور مفتوح المصدر على GitHub.",
                role: "أدوات أمن سيبراني بلغة بايثون",
                problem:
                    "كلمات المرور الضعيفة والمنافذ المفتوحة غير المعروفة مخاطر غير مرئية — الناس لا تراها فتتجاهلها.",
                architecture:
                    "أداتان مستقلتان لسطر الأوامر بلغة بايثون مبنيتان ومختبَرتان محليًا على Ubuntu (WSL): فاحص قوّة كلمات المرور لقياس الإنتروبيا ورصد البيانات الشخصية، وماسح منافذ يفحص المنافذ الشائعة على الجهاز المحلي (127.0.0.1).",
                decisions:
                    "بُنيت الأداتان كأدوات سطر أوامر خفيفة بلغة بايثون مع قصر اختبارات فحص المنافذ على الجهاز المحلي فقط (127.0.0.1) لضمان الشفافية وسهولة المراجعة والأمان كمشاريع مفتوحة المصدر.",
                result:
                    "مخرجات محلية موثّقة — كلمة المرور سجّلت 7/7 STRONG بإنتروبيا 170.4 بت، وتم فحص 12 منفذًا منها 0 مفتوح. كلتا الأداتين منشورتان مفتوحتا المصدر على GitHub.",
            },
        },
        capabilities: {
            label: "03 / القدرات",
            heading: "ما الذي أبنيه فعلًا",
            items: [
                {
                    title: "ويب",
                    description: "مواقع متجاوبة، وشبكات منظمة، وصفحات هبوط مركّزة.",
                    proof: "01 / مفهوم Monolith",
                },
                {
                    title: "بصري",
                    description: "اتجاه بصري، وأنظمة خطوط، وهوية علامة رقمية.",
                    proof: "02 / دراسة هوية Kinetix",
                },
                {
                    title: "أنظمة وأدوات تفاعلية",
                    description: "واجهات ويب تفاعلية، وأدوات تحكم حيّة في التخطيط، وأدوات رقمية عملية.",
                    proof: "03 / مستكشف Token Matrix",
                },
                {
                    title: "أدوات أمنية",
                    description: "أدوات أمن سيبراني عملية بلغة بايثون — تحليل قوّة كلمات المرور وفحص المنافذ.",
                    proof: "04 / أدوات Cyber Tools",
                },
            ],
        },
        about: {
            label: "عنّي / يوسف إيهاب",
            p1: "أنا يوسف إيهاب، طالب معلوماتية مصري في السنة الثالثة بجامعة موسكو بوليتكنيك في روسيا. أبني مواقع وأدوات — واجهات أمامية وتصميمًا وبرمجة — وأتعلّم ببناء أشياء حقيقية، لا بالحفظ.",
            p2: "يهمني كيف يبدو الموقع عندما تستخدمه: كيف يتواصل معك، وكيف تتنقل فيه، وكيف يتصرف على كل شاشة. بالنسبة لي، التصميم والبرمجة عمل واحد، لا عملان.",
            p3: "وحاليًا أخطو في مجال الأمن السيبراني، مواصلًا رحلة التطوّر.",
            caption: "يوسف إيهاب — تشيبوكساري، روسيا",
            metadataLabel: "بيانات الملف الشخصي",
            metaLabels: { name: "الاسم", field: "المجال", university: "الجامعة", year: "السنة الدراسية", focus: "التركيز" },
            metaValues: {
                field: "المعلوماتية",
                university: "Moscow Polytechnic University (Cheboksary Branch)",
                year: "السنة الثالثة",
                focus: "تطوير الواجهات الأمامية والتصميم البصري",
            },
        },
        studioPass: {
            badgeLabel: "بطاقة ELARABY",
            statusLabel: "الحالة الحالية",
            status: "أدرس وأبني",
            timeLabel: "التوقيت المحلي · تشيبوكساري",
            timeZoneNote: "توقيت موسكو · UTC+3",
            emailLabel: "البريد المباشر",
            flipToBack: "اقلب للتفاصيل ↻",
            flipToFront: "العودة للصورة ↻",
            flipAria: "اقلب بطاقة ELARABY Studio Pass",
        },
        contact: {
            label: "05 / تواصل",
            heading: "ابدأ مشروعًا أو أرسل استفسارًا مباشرًا.",
            text: "شارك اتجاه مشروعك في ثلاث خطوات قصيرة، أو تواصل معي مباشرة عبر البريد الإلكتروني.",
            direct: "البريد المباشر:",
            copy: "نسخ",
            copied: "تم النسخ ✓",
            copyAria: "نسخ البريد الإلكتروني",
        },
        footer: { work: "الأعمال", capabilities: "القدرات", about: "عنّي", direct: "البريد المباشر" },
        modal: {
            title: "ابدأ مشروعًا",
            stepOfTemplate: "الخطوة 0{step} من 03",
            step1Label: "01 / اختر اتجاه المشروع",
            step2Label: "02 / الميزانية التقديرية (اختياري)",
            step3Label: "03 / ملخص المشروع والتواصل",
            types: {
                Web: "ويب",
                Visual: "بصري",
                "Interactive System": "نظام تفاعلي",
                "Digital Product": "منتج رقمي",
                "Not sure yet": "لست متأكدًا بعد",
            },
            budgets: {
                "< $1k": "أقل من 1000$",
                "$1k – $3k": "1000$ – 3000$",
                "$3k – $5k": "3000$ – 5000$",
                "$5k+": "أكثر من 5000$",
                "Not sure yet": "لست متأكدًا بعد",
            },
            nextBudget: "التالي: الميزانية ←",
            nextDetails: "التالي: التفاصيل ←",
            back: "رجوع →",
            nameLabel: "اسمك *",
            emailLabel: "بريدك الإلكتروني *",
            briefLabel: "فكرة المشروع والجدول الزمني *",
            briefPlaceholder: "ما الذي سنبنيه، وما الهدف الأساسي؟",
            privacy:
                "تُعالج الطلبات عبر Formspree وتُرسل إلى بريدي فقط للرد على استفسارك عن المشروع.",
            validationError:
                "يرجى إدخال اسمك وبريد إلكتروني صحيح وملخص للمشروع لا يقل عن 10 أحرف.",
            submitError: "تعذّر التحقق من الإرسال. يرجى استخدام البريد المباشر أدناه.",
            send: "أرسل الملخص",
            sending: "جارٍ الإرسال...",
            successLabel: "تم استلام الملخص",
            successText:
                "شكرًا لك يا {name}. تم تسليم ملخص مشروعك. سأراجع النطاق وأرد على {email} قريبًا.",
            done: "تم",
            preferDirect: "تفضّل البريد المباشر؟",
            closeLabel: "إغلاق نافذة ملخص المشروع",
        },
        demo: {
            label: "أداة تفاعلية حيّة — انقر لتغيير التخطيط",
            modes: { EDITORIAL: "تحريري", COMPACT: "مضغوط", EXPANDED: "موسّع" },
            cells: ["العمود الرئيسي", "الخانة الثانوية", "وحدة الأدوات"],
            cell: "خلية",
            desktopGrid: "شبكة سطح المكتب:",
            mobileGrid: "شبكة الهاتف:",
            gap: "الفراغ:",
            mode: "الوضع:",
        },
    },

    ru: {
        nav: { work: "Работы", about: "Обо мне", start: "Начать проект" },
        scrollRail: {
            ariaLabel: "Разделы страницы",
            sections: {
                hero: "Начало",
                work: "Работы",
                capabilities: "Возможности",
                about: "Обо мне",
                contact: "Контакты",
            },
        },
        hero: {
            eyebrow: "Юсеф Эхаб — Фронтенд · Визуальный дизайн · Россия",
            line1: "Проектирую.",
            line2: "Создаю.",
            line3: "Воплощаю идеи в жизнь.",
            intro: "Дизайн, код и безопасность как одно ремесло. Я студент третьего курса информатики Московского политеха — создаю адаптивные веб-интерфейсы, интерактивные инструменты и утилиты кибербезопасности на Python, которые реально работают.",
            viewWork: "Смотреть избранные работы ↓",
            meta1: "Чебоксары, Россия",
            meta2: "04 проекта — 2026",
            meta3: "Листайте ↓",
        },
        work: {
            title: "Избранные работы",
            list: "MONOLITH · KINETIX · TOKEN MATRIX · CYBER TOOLS",
            all: "Все",
            filterAria: "Фильтр проектов по категориям",
            featured: "★ Избранный",
            viewGithub: "Смотреть на GitHub →",
            viewCaseStudy: "Смотреть кейс ↓",
            hideCaseStudy: "Скрыть кейс ↑",
            caseLabels: {
                problem: "Проблема",
                architecture: "Архитектура",
                decisions: "Технические решения",
                result: "Проверенный результат",
            },
        },
        categories: { WEB: "Веб", VISUAL: "Визуал", WILDCARD: "Эксперимент", TOOLS: "Инструменты" },
        labels: { CONCEPT: "Концепт", STUDY: "Исследование", CLIENT: "Клиент", TOOL: "Инструмент" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — концепт сайта архитектурной студии",
                summary:
                    "Концепт сайта архитектурной студии: структурированная верхняя навигация, 12-колоночная редакционная раскладка для десктопа и адаптированный мобильный вид рядом.",
                role: "Веб-дизайн и фронтенд-структура",
                problem:
                    "Архитектурной студии нужен сайт, который выглядит структурированно и редакционно на десктопе и при этом удобно работает на телефоне — не превращаясь в другой сайт.",
                architecture:
                    "12-колоночная редакционная сетка для десктопа со структурированной верхней навигацией, показанная рядом с адаптированным одноколоночным мобильным видом (375px) и выдвижным меню.",
                decisions:
                    "Оба вьюпорта объединены в одной демонстрации, чтобы иерархию, отступы и поведение навигации можно было сравнивать напрямую, а не проектировать по отдельности.",
                result:
                    "Единый концепт, сохраняющий идентичность студии на обоих экранах с согласованной навигацией, иерархией и отступами.",
            },
            "brand-direction-study": {
                title: "Kinetix — исследование фирменного стиля и визуального направления",
                summary:
                    "Самостоятельное исследование фирменного стиля: геометрический логотип, типографическая иерархия, фирменная индустриальная палитра и карточки для соцсетей и приложений.",
                role: "Фирменный стиль и типографика",
                problem:
                    "Бренду нужна единая визуальная система, которая работает везде — от логотипа до поста в соцсетях — вместо разрозненных элементов.",
                architecture:
                    "Доска айдентики из четырёх частей: геометрический знак KX и текстовый логотип, индустриальная палитра (Signal #E85D04, Carbon #0F1115, Stone #D8D6D0), типографическая иерархия и шаблоны карточек 1080×1350.",
                decisions:
                    "Сочетание Geist Sans Display 700 с техническими подписями Geist Mono, контрастная индустриальная палитра и охранное поле 2x задают единые правила для всех носителей.",
                result:
                    "Цельная доска визуальной айдентики, где логотип, палитра, типографика и шаблоны для соцсетей говорят на одном визуальном языке.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — интерактивный исследователь раскладки и отступов",
                summary:
                    "Живой фронтенд-инструмент на React state. Посетитель может переключать структуры раскладки и токены отступов прямо на холсте и видеть изменения CSS Grid в реальном времени на десктопе и мобильном.",
                role: "Интерактивный фронтенд-инструмент",
                problem:
                    "Колонки сетки и токены отступов — абстрактные числа, которые трудно оценить, пока не увидишь их влияние на реальную раскладку.",
                architecture:
                    "Клиентский инструмент на React state, встроенный прямо в страницу: переключает режимы «Редакционный», «Компактный» и «Расширенный» и обновляет параметры CSS Grid и отступов в реальном времени.",
                decisions:
                    "Реализовано на чистом React state и нативном CSS Grid без сторонних UI-библиотек, чтобы сетки десктопа и мобильного можно было мгновенно проверять прямо на холсте.",
                result:
                    "Работающая живая фронтенд-утилита, в которой структуры раскладки и токены отступов проверяются в реальном времени, а не по статической спецификации.",
            },
            "cyber-tools": {
                title: "Cyber Tools — утилиты кибербезопасности на Python",
                summary:
                    "Две настоящие консольные утилиты кибербезопасности на Python, собранные и протестированные локально. Проверка надёжности паролей измеряет энтропию и находит личную информацию в паролях, а сканер портов проверяет распространённые порты на целевом компьютере. Обе опубликованы с открытым кодом на GitHub.",
                role: "Утилиты безопасности на Python",
                problem:
                    "Слабые пароли и неизвестные открытые порты — невидимые риски: люди их не видят, поэтому игнорируют.",
                architecture:
                    "Две самостоятельные консольные утилиты на Python, собранные и протестированные локально в Ubuntu (WSL): проверка надёжности паролей с расчётом энтропии и поиском личных данных, и сканер распространённых портов на локальной машине (127.0.0.1).",
                decisions:
                    "Обе утилиты сделаны лёгкими в формате CLI на Python, а тестирование сканера строго ограничено локальной машиной (127.0.0.1) ради прозрачности, проверяемости и безопасности открытого кода.",
                result:
                    "Проверенный локальный вывод — пароль оценён 7/7 STRONG при энтропии 170.4 бита, проверено 12 портов, открыто 0. Обе утилиты опубликованы с открытым кодом на GitHub.",
            },
        },
        capabilities: {
            label: "03 / Возможности",
            heading: "Что я на самом деле создаю",
            items: [
                {
                    title: "Веб",
                    description: "Адаптивные сайты, структурированные сетки и сфокусированные лендинги.",
                    proof: "01 / Концепт Monolith",
                },
                {
                    title: "Визуал",
                    description: "Визуальное направление, типографические системы и цифровая айдентика.",
                    proof: "02 / Исследование Kinetix",
                },
                {
                    title: "Интерактивные системы и инструменты",
                    description: "Интерактивные веб-интерфейсы, живые контролы раскладки и практичные цифровые инструменты.",
                    proof: "03 / Исследователь Token Matrix",
                },
                {
                    title: "Инструменты безопасности",
                    description: "Практичные утилиты безопасности на Python — анализ надёжности паролей и сканирование портов.",
                    proof: "04 / Cyber Tools",
                },
            ],
        },
        about: {
            label: "Обо мне / Юсеф Эхаб",
            p1: "Я Юсеф Эхаб, египетский студент-информатик, третий курс Московского политехнического университета в России. Создаю сайты и инструменты — фронтенд, дизайн и код — и учусь, создавая настоящие вещи, а не зубря.",
            p2: "Мне важно, как ощущается сайт, когда им пользуешься: как он общается, как ты по нему двигаешься и как он ведёт себя на каждом экране. Для меня дизайн и код — одна работа, а не две.",
            p3: "Сейчас я погружаюсь в кибербезопасность и продолжаю расти.",
            caption: "Юсеф Эхаб — Чебоксары, Россия",
            metadataLabel: "Данные профиля",
            metaLabels: { name: "Имя", field: "Направление", university: "Университет", year: "Курс", focus: "Фокус" },
            metaValues: {
                field: "Информатика",
                university: "Московский политехнический университет (Чебоксарский филиал)",
                year: "Третий курс",
                focus: "Фронтенд-разработка и визуальный дизайн",
            },
        },
        studioPass: {
            badgeLabel: "ELARABY STUDIO PASS",
            statusLabel: "ТЕКУЩИЙ СТАТУС",
            status: "Учусь и создаю",
            timeLabel: "МЕСТНОЕ ВРЕМЯ · ЧЕБОКСАРЫ",
            timeZoneNote: "МСК · UTC+3",
            emailLabel: "ПРЯМАЯ ПОЧТА",
            flipToBack: "ПЕРЕВЕРНУТЬ ↻",
            flipToFront: "К ПОРТРЕТУ ↻",
            flipAria: "Перевернуть карточку ELARABY Studio Pass",
        },
        contact: {
            label: "05 / Контакты",
            heading: "Начните проект или напишите напрямую.",
            text: "Опишите направление проекта в три коротких шага или свяжитесь напрямую по почте.",
            direct: "Почта:",
            copy: "КОПИРОВАТЬ",
            copied: "СКОПИРОВАНО ✓",
            copyAria: "Скопировать адрес электронной почты",
        },
        footer: { work: "Работы", capabilities: "Возможности", about: "Обо мне", direct: "Почта" },
        modal: {
            title: "Начать проект",
            stepOfTemplate: "Шаг 0{step} из 03",
            step1Label: "01 / Выберите направление проекта",
            step2Label: "02 / Примерный бюджет (необязательно)",
            step3Label: "03 / Описание проекта и контакты",
            types: {
                Web: "Веб",
                Visual: "Визуал",
                "Interactive System": "Интерактивная система",
                "Digital Product": "Цифровой продукт",
                "Not sure yet": "Пока не уверен",
            },
            budgets: {
                "< $1k": "< 1000 $",
                "$1k – $3k": "1000–3000 $",
                "$3k – $5k": "3000–5000 $",
                "$5k+": "5000+ $",
                "Not sure yet": "Пока не уверен",
            },
            nextBudget: "Далее: бюджет →",
            nextDetails: "Далее: детали →",
            back: "← Назад",
            nameLabel: "Ваше имя *",
            emailLabel: "Ваш email *",
            briefLabel: "Идея проекта и сроки *",
            briefPlaceholder: "Что мы создаём и какова главная цель?",
            privacy:
                "Заявки обрабатываются через Formspree и приходят мне на почту только для ответа на запрос о проекте.",
            validationError:
                "Введите имя, корректный email и описание проекта не короче 10 символов.",
            submitError: "Не удалось проверить отправку. Используйте прямую почту ниже.",
            send: "Отправить",
            sending: "Отправка...",
            successLabel: "Заявка получена",
            successText:
                "Спасибо, {name}. Описание проекта доставлено. Я изучу объём работ и вскоре отвечу на {email}.",
            done: "Готово",
            preferDirect: "Предпочитаете почту?",
            closeLabel: "Закрыть окно заявки на проект",
        },
        demo: {
            label: "Живой интерактивный инструмент — нажмите, чтобы сменить раскладку",
            modes: { EDITORIAL: "Редакционный", COMPACT: "Компактный", EXPANDED: "Расширенный" },
            cells: ["Основная колонка", "Вторичный слот", "Служебный модуль"],
            cell: "Ячейка",
            desktopGrid: "Сетка десктопа:",
            mobileGrid: "Сетка мобильного:",
            gap: "Зазор:",
            mode: "Режим:",
        },
    },

    es: {
        nav: { work: "Trabajos", about: "Sobre mí", start: "Empezar un proyecto" },
        scrollRail: {
            ariaLabel: "Secciones de la página",
            sections: {
                hero: "Inicio",
                work: "Trabajos",
                capabilities: "Capacidades",
                about: "Sobre mí",
                contact: "Contacto",
            },
        },
        hero: {
            eyebrow: "Youssef Ehab — Frontend · Diseño visual · Rusia",
            line1: "Diseño.",
            line2: "Construyo.",
            line3: "Hago realidad las ideas.",
            intro: "Diseño, código y seguridad como un solo oficio. Soy estudiante de tercer año de Informática en la Universidad Politécnica de Moscú; construyo interfaces web responsivas, herramientas interactivas y utilidades de seguridad en Python que realmente funcionan.",
            viewWork: "Ver trabajos seleccionados ↓",
            meta1: "Con base en Cheboksary, Rusia",
            meta2: "04 proyectos — 2026",
            meta3: "Desplázate ↓",
        },
        work: {
            title: "Trabajos seleccionados",
            list: "MONOLITH · KINETIX · TOKEN MATRIX · CYBER TOOLS",
            all: "Todos",
            filterAria: "Filtrar proyectos por categoría",
            featured: "★ Destacado",
            viewGithub: "Ver en GitHub →",
            viewCaseStudy: "Ver caso de estudio ↓",
            hideCaseStudy: "Ocultar caso de estudio ↑",
            caseLabels: {
                problem: "El problema",
                architecture: "Arquitectura",
                decisions: "Decisiones técnicas",
                result: "Resultado verificado",
            },
        },
        categories: { WEB: "Web", VISUAL: "Visual", WILDCARD: "Experimental", TOOLS: "Herramientas" },
        labels: { CONCEPT: "Concepto", STUDY: "Estudio", CLIENT: "Cliente", TOOL: "Herramienta" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — concepto web para un estudio de arquitectura",
                summary:
                    "Concepto de sitio web para un estudio de arquitectura con barra de navegación superior estructurada, diseño editorial de 12 columnas en escritorio y vista móvil adaptada lado a lado.",
                role: "Diseño web y estructura frontend",
                problem:
                    "Un estudio de arquitectura necesita un sitio web estructurado y editorial en escritorio que también funcione con claridad en el teléfono, sin convertirse en otro sitio.",
                architecture:
                    "Una rejilla editorial de 12 columnas para escritorio con navegación superior estructurada, presentada lado a lado con una vista móvil adaptada de una columna (375px) y menú desplegable.",
                decisions:
                    "Se mostraron ambas vistas juntas en un solo estudio para comparar directamente la jerarquía, el espaciado y la navegación en lugar de diseñarlos por separado.",
                result:
                    "Un único concepto que mantiene la misma identidad del estudio en ambas pantallas, con navegación, jerarquía y espaciado intactos.",
            },
            "brand-direction-study": {
                title: "Kinetix — estudio de identidad de marca y dirección visual",
                summary:
                    "Estudio independiente de identidad visual con marca geométrica, jerarquía tipográfica, paleta industrial propia y recursos para tarjetas sociales y de aplicación.",
                role: "Identidad visual y tipografía",
                problem:
                    "Una marca necesita un sistema visual cohesionado que funcione en todas partes, del logotipo a una publicación social, en lugar de piezas desconectadas.",
                architecture:
                    "Una tabla de identidad en cuatro partes: marca geométrica KX y logotipo, paleta industrial propia (Signal #E85D04, Carbon #0F1115, Stone #D8D6D0), jerarquía tipográfica y plantillas sociales de 1080×1350.",
                decisions:
                    "Se combinó Geist Sans Display 700 con etiquetas técnicas en Geist Mono, una paleta industrial de alto contraste y un margen de seguridad de 2x para que cada recurso siga las mismas reglas.",
                result:
                    "Una tabla de identidad visual completa donde logotipo, paleta, tipografía y plantillas sociales hablan el mismo lenguaje visual.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — explorador interactivo de diseño y espaciado",
                summary:
                    "Utilidad frontend en vivo construida con estado de React. Los visitantes pueden cambiar estructuras de diseño y tokens de espaciado directamente en el lienzo para ver cambios de CSS Grid en tiempo real en escritorio y móvil.",
                role: "Herramienta frontend interactiva",
                problem:
                    "Las columnas de la rejilla y los tokens de espaciado son números abstractos: difíciles de juzgar hasta verlos cambiar un diseño real.",
                architecture:
                    "Una utilidad en React del lado del cliente integrada directamente en la página, que alterna entre los modos Editorial, Compacto y Expandido y actualiza en vivo las pistas de CSS Grid y los espacios.",
                decisions:
                    "Construida con estado puro de React y CSS Grid nativo sin librerías externas de interfaz, permitiendo inspeccionar al instante el comportamiento de las rejillas de escritorio y móvil dentro del lienzo.",
                result:
                    "Una utilidad frontend en vivo y funcional donde el diseño y el espaciado se inspeccionan en tiempo real en lugar de imaginarlos desde una especificación estática.",
            },
            "cyber-tools": {
                title: "Cyber Tools — utilidades de seguridad en Python",
                summary:
                    "Dos utilidades reales de seguridad en línea de comandos en Python, construidas y probadas localmente. Un verificador de contraseñas que mide la entropía y detecta información personal dentro de las contraseñas, y un escáner de puertos que examina los puertos comunes de un equipo. Ambas publicadas como código abierto en GitHub.",
                role: "Herramientas de seguridad en Python",
                problem:
                    "Las contraseñas débiles y los puertos abiertos desconocidos son riesgos invisibles: la gente no los ve, así que los ignora.",
                architecture:
                    "Dos utilidades independientes de línea de comandos en Python construidas y probadas localmente en Ubuntu (WSL): un verificador de contraseñas que mide la entropía y detecta datos personales, y un escáner de puertos comunes en localhost (127.0.0.1).",
                decisions:
                    "Se mantuvieron ligeras en formato CLI con Python y las pruebas de escaneo se limitaron estrictamente al equipo local (127.0.0.1) para que sean transparentes, auditables y seguras como código abierto.",
                result:
                    "Salida local verificada: la contraseña obtuvo 7/7 STRONG con 170.4 bits de entropía, y 12 puertos escaneados con 0 abiertos. Ambas utilidades están publicadas como código abierto en GitHub.",
            },
        },
        capabilities: {
            label: "03 / Capacidades",
            heading: "Lo que realmente construyo",
            items: [
                {
                    title: "Web",
                    description: "Sitios web responsivos, rejillas estructuradas y páginas de destino enfocadas.",
                    proof: "01 / Concepto Monolith",
                },
                {
                    title: "Visual",
                    description: "Dirección visual, sistemas tipográficos e identidad de marca digital.",
                    proof: "02 / Estudio de identidad Kinetix",
                },
                {
                    title: "Sistemas y herramientas interactivas",
                    description: "Interfaces web interactivas, controles de diseño en vivo y herramientas digitales prácticas.",
                    proof: "03 / Explorador Token Matrix",
                },
                {
                    title: "Herramientas de seguridad",
                    description: "Utilidades prácticas de seguridad en Python: análisis de fortaleza de contraseñas y escaneo de puertos.",
                    proof: "04 / Cyber Tools",
                },
            ],
        },
        about: {
            label: "Sobre mí / Youssef Ehab",
            p1: "Soy Youssef Ehab, estudiante egipcio de Informática en tercer año en la Universidad Politécnica de Moscú, Rusia. Creo sitios web y herramientas — frontend, diseño y código — y aprendo construyendo cosas reales, no memorizando.",
            p2: "Me importa cómo se siente un sitio web cuando lo usas: cómo comunica, cómo te mueves por él y cómo se comporta en cada pantalla. Para mí, el diseño y el código son un solo trabajo, no dos.",
            p3: "Actualmente estoy entrando en el campo de la ciberseguridad, continuando mi camino de crecimiento.",
            caption: "Youssef Ehab — Cheboksary, Rusia",
            metadataLabel: "Datos del perfil",
            metaLabels: { name: "Nombre", field: "Campo", university: "Universidad", year: "Año de estudio", focus: "Enfoque" },
            metaValues: {
                field: "Informática",
                university: "Moscow Polytechnic University (Cheboksary Branch)",
                year: "Tercer año",
                focus: "Desarrollo frontend y diseño visual",
            },
        },
        studioPass: {
            badgeLabel: "ELARABY STUDIO PASS",
            statusLabel: "ESTADO ACTUAL",
            status: "Estudiando y construyendo",
            timeLabel: "HORA LOCAL · CHEBOKSARY",
            timeZoneNote: "MSK · UTC+3",
            emailLabel: "CORREO DIRECTO",
            flipToBack: "GIRAR PARA DETALLES ↻",
            flipToFront: "VOLVER AL RETRATO ↻",
            flipAria: "Girar la tarjeta ELARABY Studio Pass",
        },
        contact: {
            label: "05 / Contacto",
            heading: "Empieza un proyecto o envía una consulta directa.",
            text: "Comparte la dirección de tu proyecto en tres pasos cortos, o escríbeme directamente por correo.",
            direct: "Correo directo:",
            copy: "COPIAR",
            copied: "COPIADO ✓",
            copyAria: "Copiar correo electrónico",
        },
        footer: { work: "Trabajos", capabilities: "Capacidades", about: "Sobre mí", direct: "Correo directo" },
        modal: {
            title: "Empezar un proyecto",
            stepOfTemplate: "Paso 0{step} de 03",
            step1Label: "01 / Elige la dirección del proyecto",
            step2Label: "02 / Presupuesto estimado (opcional)",
            step3Label: "03 / Resumen del proyecto y contacto",
            types: {
                Web: "Web",
                Visual: "Visual",
                "Interactive System": "Sistema interactivo",
                "Digital Product": "Producto digital",
                "Not sure yet": "Aún no lo sé",
            },
            budgets: {
                "< $1k": "< 1000 $",
                "$1k – $3k": "1000–3000 $",
                "$3k – $5k": "3000–5000 $",
                "$5k+": "Más de 5000 $",
                "Not sure yet": "Aún no lo sé",
            },
            nextBudget: "Siguiente: presupuesto →",
            nextDetails: "Siguiente: detalles →",
            back: "← Atrás",
            nameLabel: "Tu nombre *",
            emailLabel: "Tu correo *",
            briefLabel: "Idea del proyecto y plazos *",
            briefPlaceholder: "¿Qué vamos a construir y cuál es el objetivo principal?",
            privacy:
                "Los envíos se procesan con Formspree y llegan a mi bandeja de entrada solo para responder a tu consulta.",
            validationError:
                "Introduce tu nombre, un correo válido y un resumen del proyecto de al menos 10 caracteres.",
            submitError: "No se pudo verificar el envío. Usa el correo directo de abajo.",
            send: "Enviar resumen",
            sending: "Enviando...",
            successLabel: "Resumen recibido",
            successText:
                "Gracias, {name}. Tu resumen llegó. Revisaré el alcance y te responderé a {email} en breve.",
            done: "Listo",
            preferDirect: "¿Prefieres el correo directo?",
            closeLabel: "Cerrar la ventana del resumen del proyecto",
        },
        demo: {
            label: "Herramienta interactiva en vivo: haz clic para cambiar el diseño",
            modes: { EDITORIAL: "Editorial", COMPACT: "Compacto", EXPANDED: "Expandido" },
            cells: ["Columna principal", "Espacio secundario", "Módulo de utilidad"],
            cell: "Celda",
            desktopGrid: "Rejilla de escritorio:",
            mobileGrid: "Rejilla móvil:",
            gap: "Espacio:",
            mode: "Modo:",
        },
    },
};
