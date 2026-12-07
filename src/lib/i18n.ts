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
    challenge: string;
    solution: string;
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
        caseLabels: { challenge: string; solution: string; result: string };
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
            caseLabels: { challenge: "CHALLENGE", solution: "SOLUTION", result: "RESULT" },
        },
        categories: { WEB: "WEB", VISUAL: "VISUAL", WILDCARD: "WILDCARD", TOOLS: "TOOLS" },
        labels: { CONCEPT: "CONCEPT", STUDY: "STUDY", CLIENT: "CLIENT", TOOL: "TOOL" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — Architectural Studio Web Concept",
                summary:
                    "Concept website for an architectural studio showcasing a structured top navigation bar, 12-column desktop editorial layout, and an adapted mobile viewport side-by-side.",
                role: "Web Design & Front-end Structure",
                challenge:
                    "An architectural studio needs a website that feels structured and editorial on a desktop screen, yet still works on a phone — without becoming a different site.",
                solution:
                    "A 12-column editorial grid with a structured top navigation, shown side by side in desktop and mobile viewports so both layouts stay consistent.",
                result:
                    "One concept that presents the same studio identity on both screens, with navigation, hierarchy, and spacing intact.",
            },
            "brand-direction-study": {
                title: "Kinetix — Brand Identity & Visual Direction Study",
                summary:
                    "Independent visual identity study featuring a geometric logo mark, typographic hierarchy, dedicated industrial color palette, and social/application card assets.",
                role: "Visual Identity & Typography",
                challenge:
                    "A brand needs one visual system that works everywhere — from the logo to a social post — instead of disconnected pieces.",
                solution:
                    "A geometric logo mark, a dedicated industrial palette, a typographic hierarchy, and social/application card templates built as one system.",
                result:
                    "A complete identity board: logo, palette, type, and social assets that all speak the same visual language.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — Interactive Layout & Spacing Explorer",
                summary:
                    "Live front-end utility built with React state. Visitors can switch layout structures and spacing tokens directly inside the canvas to inspect real-time CSS Grid changes across desktop and mobile.",
                role: "Interactive Front-end Tool",
                challenge:
                    "Grid columns and spacing tokens are abstract numbers — hard to judge until you see them change a real layout.",
                solution:
                    "A live React tool: visitors switch layout structures and spacing tokens directly inside the canvas and watch the CSS Grid update instantly.",
                result:
                    "A working utility where desktop and mobile grids can be inspected in real time, instead of imagined from a spec.",
            },
            "cyber-tools": {
                title: "Cyber Tools — Python Security Utilities",
                summary:
                    "Two real command-line security tools in Python, built and tested locally. A password strength checker that measures entropy and flags personal information inside passwords, and a port scanner that probes common ports on a target machine. Both are published open-source on GitHub.",
                role: "Python Security Tools",
                challenge:
                    "Weak passwords and unknown open ports are invisible risks — people cannot see them, so they ignore them.",
                solution:
                    "Two Python command-line tools: a password checker that measures entropy and flags personal information inside passwords, and a port scanner that probes common ports on a target machine.",
                result:
                    "Verified real output — password scored 7/7 STRONG at 170.4 bits of entropy, and 12 ports scanned with 0 open. Published open-source on GitHub.",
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
            caseLabels: { challenge: "التحدي", solution: "الحل", result: "النتيجة" },
        },
        categories: { WEB: "ويب", VISUAL: "بصري", WILDCARD: "تجريبي", TOOLS: "أدوات" },
        labels: { CONCEPT: "مفهوم", STUDY: "دراسة", CLIENT: "عميل", TOOL: "أداة" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — مفهوم موقع ويب لاستوديو معماري",
                summary:
                    "مفهوم موقع ويب لاستوديو معماري يعرض شريط تنقّل علويًا منظمًا، وتخطيطًا تحريريًا من 12 عمودًا على سطح المكتب، وعرضًا متكيفًا للهاتف جنبًا إلى جنب.",
                role: "تصميم ويب وبنية الواجهة الأمامية",
                challenge:
                    "استوديو معماري يحتاج موقعًا يبدو منظمًا وتحريريًا على شاشة سطح المكتب، ويعمل أيضًا على الهاتف — دون أن يتحوّل إلى موقع مختلف.",
                solution:
                    "شبكة تحريرية من 12 عمودًا مع شريط تنقّل علوي منظم، معروضة جنبًا إلى جنب في عرضَي سطح المكتب والهاتف ليبقى التخطيطان متسقين.",
                result:
                    "مفهوم واحد يقدّم هوية الاستوديو نفسها على الشاشتين، مع بقاء التنقّل والتسلسل الهرمي والمسافات سليمة.",
            },
            "brand-direction-study": {
                title: "Kinetix — دراسة هوية بصرية واتجاه بصري",
                summary:
                    "دراسة هوية بصرية مستقلة تتضمن علامة شعار هندسية، وتسلسلًا هرميًا للخطوط، ولوحة ألوان صناعية مخصصة، وأصولًا لبطاقات التواصل الاجتماعي والتطبيقات.",
                role: "هوية بصرية وخطوط",
                challenge:
                    "علامة تجارية تحتاج نظامًا بصريًا واحدًا يعمل في كل مكان — من الشعار إلى منشور التواصل الاجتماعي — بدلًا من قطع منفصلة.",
                solution:
                    "علامة شعار هندسية، ولوحة ألوان صناعية مخصصة، وتسلسل هرمي للخطوط، وقوالب لبطاقات التواصل الاجتماعي والتطبيقات، مبنية كنظام واحد.",
                result:
                    "لوحة هوية كاملة: شعار ولوحة ألوان وخطوط وأصول اجتماعية، كلها تتحدث اللغة البصرية نفسها.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — مستكشف تفاعلي للتخطيط والمسافات",
                summary:
                    "أداة واجهة أمامية حيّة مبنية بحالة React. يستطيع الزائر تبديل بنى التخطيط ورموز المسافات مباشرة داخل اللوحة لمعاينة تغيّرات CSS Grid في الوقت الفعلي على سطح المكتب والهاتف.",
                role: "أداة واجهة أمامية تفاعلية",
                challenge:
                    "أعمدة الشبكة ورموز المسافات أرقام مجردة — يصعب الحكم عليها حتى تراها تغيّر تخطيطًا حقيقيًا.",
                solution:
                    "أداة حيّة مبنية بـ React: يبدّل الزائر بنى التخطيط ورموز المسافات مباشرة داخل اللوحة ويشاهد تحديث CSS Grid فورًا.",
                result:
                    "أداة عاملة يمكن فيها معاينة شبكتَي سطح المكتب والهاتف في الوقت الفعلي، بدلًا من تخيّلها من مواصفة.",
            },
            "cyber-tools": {
                title: "Cyber Tools — أدوات أمن سيبراني بلغة بايثون",
                summary:
                    "أداتان حقيقيتان لسطر الأوامر في الأمن السيبراني بلغة بايثون، مبنيتان ومختبَرتان محليًا. فاحص قوّة كلمات المرور يقيس الإنتروبيا ويرصد المعلومات الشخصية داخل كلمات المرور، وماسح المنافذ يفحص المنافذ الشائعة على الجهاز المستهدف. كلاهما منشور مفتوح المصدر على GitHub.",
                role: "أدوات أمن سيبراني بلغة بايثون",
                challenge:
                    "كلمات المرور الضعيفة والمنافذ المفتوحة غير المعروفة مخاطر غير مرئية — الناس لا تراها فتتجاهلها.",
                solution:
                    "أداتان لسطر الأوامر بلغة بايثون: فاحص كلمات مرور يقيس الإنتروبيا ويرصد المعلومات الشخصية داخل كلمات المرور، وماسح منافذ يفحص المنافذ الشائعة على الجهاز المستهدف.",
                result:
                    "مخرجات حقيقية موثّقة — كلمة المرور سجّلت 7/7 قوية بإنتروبيا 170.4 بت، و12 منفذًا تم فحصها ولا منفذ مفتوح. منشورة مفتوحة المصدر على GitHub.",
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
            caseLabels: { challenge: "Задача", solution: "Решение", result: "Результат" },
        },
        categories: { WEB: "Веб", VISUAL: "Визуал", WILDCARD: "Эксперимент", TOOLS: "Инструменты" },
        labels: { CONCEPT: "Концепт", STUDY: "Исследование", CLIENT: "Клиент", TOOL: "Инструмент" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — концепт сайта архитектурной студии",
                summary:
                    "Концепт сайта архитектурной студии: структурированная верхняя навигация, 12-колоночная редакционная раскладка для десктопа и адаптированный мобильный вид рядом.",
                role: "Веб-дизайн и фронтенд-структура",
                challenge:
                    "Архитектурной студии нужен сайт, который выглядит структурированно и редакционно на десктопе, но при этом работает на телефоне — не превращаясь в другой сайт.",
                solution:
                    "12-колоночная редакционная сетка со структурированной верхней навигацией, показанная рядом в десктопном и мобильном вьюпортах, чтобы обе раскладки оставались согласованными.",
                result:
                    "Один концепт, представляющий ту же идентичность студии на обоих экранах, с сохранённой навигацией, иерархией и отступами.",
            },
            "brand-direction-study": {
                title: "Kinetix — исследование фирменного стиля и визуального направления",
                summary:
                    "Самостоятельное исследование фирменного стиля: геометрический логотип, типографическая иерархия, фирменная индустриальная палитра и карточки для соцсетей и приложений.",
                role: "Фирменный стиль и типографика",
                challenge:
                    "Бренду нужна единая визуальная система, работающая везде — от логотипа до поста в соцсетях — вместо разрозненных частей.",
                solution:
                    "Геометрический логотип, фирменная индустриальная палитра, типографическая иерархия и шаблоны карточек для соцсетей и приложений, собранные в единую систему.",
                result:
                    "Полная доска айдентики: логотип, палитра, типографика и социальные активы, говорящие на одном визуальном языке.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — интерактивный исследователь раскладки и отступов",
                summary:
                    "Живой фронтенд-инструмент на React state. Посетитель может переключать структуры раскладки и токены отступов прямо на холсте и видеть изменения CSS Grid в реальном времени на десктопе и мобильном.",
                role: "Интерактивный фронтенд-инструмент",
                challenge:
                    "Колонки сетки и токены отступов — абстрактные числа, их трудно оценить, пока не увидишь, как они меняют реальную раскладку.",
                solution:
                    "Живой инструмент на React: посетитель переключает структуры раскладки и токены отступов прямо на холсте и видит, как CSS Grid обновляется мгновенно.",
                result:
                    "Рабочая утилита, где сетки десктопа и мобильного можно проверять в реальном времени, а не представлять по спецификации.",
            },
            "cyber-tools": {
                title: "Cyber Tools — утилиты кибербезопасности на Python",
                summary:
                    "Две настоящие консольные утилиты кибербезопасности на Python, собранные и протестированные локально. Проверка надёжности паролей измеряет энтропию и находит личную информацию в паролях, а сканер портов проверяет распространённые порты на целевом компьютере. Обе опубликованы с открытым кодом на GitHub.",
                role: "Утилиты безопасности на Python",
                challenge:
                    "Слабые пароли и неизвестные открытые порты — невидимые риски: люди их не видят, поэтому игнорируют.",
                solution:
                    "Две консольные утилиты на Python: проверка паролей, измеряющая энтропию и находящая личную информацию в паролях, и сканер портов, проверяющий распространённые порты на целевом компьютере.",
                result:
                    "Проверенный реальный вывод — пароль оценён 7/7 STRONG при энтропии 170.4 бита, 12 портов проверено, 0 открыто. Опубликовано с открытым кодом на GitHub.",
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
            caseLabels: { challenge: "El reto", solution: "La solución", result: "El resultado" },
        },
        categories: { WEB: "Web", VISUAL: "Visual", WILDCARD: "Experimental", TOOLS: "Herramientas" },
        labels: { CONCEPT: "Concepto", STUDY: "Estudio", CLIENT: "Cliente", TOOL: "Herramienta" },
        projects: {
            "editorial-web-concept": {
                title: "Monolith — concepto web para un estudio de arquitectura",
                summary:
                    "Concepto de sitio web para un estudio de arquitectura con barra de navegación superior estructurada, diseño editorial de 12 columnas en escritorio y vista móvil adaptada lado a lado.",
                role: "Diseño web y estructura frontend",
                challenge:
                    "Un estudio de arquitectura necesita un sitio web que se sienta estructurado y editorial en escritorio, y que además funcione en el teléfono, sin convertirse en otro sitio.",
                solution:
                    "Una rejilla editorial de 12 columnas con navegación superior estructurada, mostrada lado a lado en vistas de escritorio y móvil para que ambos diseños se mantengan coherentes.",
                result:
                    "Un solo concepto que presenta la misma identidad del estudio en ambas pantallas, con navegación, jerarquía y espaciado intactos.",
            },
            "brand-direction-study": {
                title: "Kinetix — estudio de identidad de marca y dirección visual",
                summary:
                    "Estudio independiente de identidad visual con marca geométrica, jerarquía tipográfica, paleta industrial propia y recursos para tarjetas sociales y de aplicación.",
                role: "Identidad visual y tipografía",
                challenge:
                    "Una marca necesita un solo sistema visual que funcione en todas partes, del logotipo a la publicación social, en lugar de piezas desconectadas.",
                solution:
                    "Una marca geométrica, una paleta industrial propia, una jerarquía tipográfica y plantillas para tarjetas sociales y de aplicación, construidas como un solo sistema.",
                result:
                    "Una tabla de identidad completa: logotipo, paleta, tipografía y recursos sociales que hablan el mismo lenguaje visual.",
            },
            "interactive-interface-study": {
                title: "Token Matrix — explorador interactivo de diseño y espaciado",
                summary:
                    "Utilidad frontend en vivo construida con estado de React. Los visitantes pueden cambiar estructuras de diseño y tokens de espaciado directamente en el lienzo para ver cambios de CSS Grid en tiempo real en escritorio y móvil.",
                role: "Herramienta frontend interactiva",
                challenge:
                    "Las columnas de la rejilla y los tokens de espaciado son números abstractos: difíciles de juzgar hasta verlos cambiar un diseño real.",
                solution:
                    "Una herramienta en vivo con React: los visitantes cambian estructuras de diseño y tokens de espaciado directamente en el lienzo y ven cómo CSS Grid se actualiza al instante.",
                result:
                    "Una utilidad funcional donde las rejillas de escritorio y móvil se pueden inspeccionar en tiempo real, en lugar de imaginarlas desde una especificación.",
            },
            "cyber-tools": {
                title: "Cyber Tools — utilidades de seguridad en Python",
                summary:
                    "Dos utilidades reales de seguridad en línea de comandos en Python, construidas y probadas localmente. Un verificador de contraseñas que mide la entropía y detecta información personal dentro de las contraseñas, y un escáner de puertos que examina los puertos comunes de un equipo. Ambas publicadas como código abierto en GitHub.",
                role: "Herramientas de seguridad en Python",
                challenge:
                    "Las contraseñas débiles y los puertos abiertos desconocidos son riesgos invisibles: la gente no los ve, así que los ignora.",
                solution:
                    "Dos utilidades de línea de comandos en Python: un verificador de contraseñas que mide la entropía y detecta información personal dentro de las contraseñas, y un escáner de puertos que examina los puertos comunes de un equipo.",
                result:
                    "Salida real verificada: la contraseña obtuvo 7/7 FUERTE con 170.4 bits de entropía, y 12 puertos escaneados con 0 abiertos. Publicado como código abierto en GitHub.",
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
