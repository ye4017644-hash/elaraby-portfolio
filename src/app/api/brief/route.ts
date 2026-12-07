import { NextResponse } from "next/server";

const ALLOWED_TYPES = new Set([
    "Web",
    "Visual",
    "Interactive System",
    "Digital Product",
    "Not sure yet",
]);

const ALLOWED_BUDGETS = new Set([
    "< $1k",
    "$1k – $3k",
    "$3k – $5k",
    "$5k+",
    "Not sure yet",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort per-instance rate limiting (3 requests per 10 minutes per IP)
// supplemented by Honeypot validation and upstream Formspree spam protection.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 3;
const ipRequestLog = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): { limited: boolean; retryAfterSeconds: number } {
    const now = Date.now();

    // تنظيف السجلات المنتهية لمنع تراكم الذاكرة
    for (const [key, entry] of ipRequestLog.entries()) {
        if (now > entry.resetAt) {
            ipRequestLog.delete(key);
        }
    }

    const record = ipRequestLog.get(ip);

    if (!record || now > record.resetAt) {
        ipRequestLog.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return { limited: false, retryAfterSeconds: 0 };
    }

    if (record.count >= MAX_REQUESTS_PER_WINDOW) {
        const retryAfterSeconds = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
        return { limited: true, retryAfterSeconds };
    }

    record.count += 1;
    return { limited: false, retryAfterSeconds: 0 };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
    // 1. فحص معدل الإرسال (Rate Limit)
    const forwardedFor = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");
    const clientIp = forwardedFor
        ? forwardedFor.split(",")[0].trim()
        : realIp
            ? realIp.trim()
            : "local-client";

    const rateStatus = checkRateLimit(clientIp);
    if (rateStatus.limited) {
        return NextResponse.json(
            {
                error:
                    "Too many submissions in a short period (HTTP 429). Please wait a few minutes or send a direct email below.",
            },
            {
                status: 429,
                headers: { "Retry-After": String(rateStatus.retryAfterSeconds) },
            }
        );
    }

    // 2. قراءة الـ JSON والتحقق من أنه Object حقيقي
    let parsed: unknown;
    try {
        parsed = await request.json();
    } catch {
        return NextResponse.json(
            { error: "Invalid JSON payload (HTTP 400)." },
            { status: 400 }
        );
    }

    if (!isPlainObject(parsed)) {
        return NextResponse.json(
            { error: "Request body must be a valid JSON object (HTTP 400)." },
            { status: 400 }
        );
    }

    // 3. فحص حقل المصيدة (Honeypot) ضد البوتات
    const honeypot = typeof parsed.website === "string" ? parsed.website.trim() : "";
    if (honeypot.length > 0) {
        return NextResponse.json(
            { error: "Spam submission rejected." },
            { status: 400 }
        );
    }

    const projectType = typeof parsed.projectType === "string" ? parsed.projectType.trim() : "";
    const budget = typeof parsed.budget === "string" ? parsed.budget.trim() : "Not sure yet";
    const name = typeof parsed.name === "string" ? parsed.name.trim() : "";
    const email = typeof parsed.email === "string" ? parsed.email.trim() : "";
    const brief = typeof parsed.brief === "string" ? parsed.brief.trim() : "";

    // 4. التحقق الصارم من الحقول
    if (!ALLOWED_TYPES.has(projectType)) {
        return NextResponse.json(
            { error: "Please select a valid project direction." },
            { status: 400 }
        );
    }

    if (!ALLOWED_BUDGETS.has(budget)) {
        return NextResponse.json(
            { error: "Please select a valid budget range." },
            { status: 400 }
        );
    }

    if (name.length < 2 || name.length > 100) {
        return NextResponse.json(
            { error: "Please enter a valid name (2–100 characters)." },
            { status: 400 }
        );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
        return NextResponse.json(
            { error: "Please enter a valid email address." },
            { status: 400 }
        );
    }

    if (brief.length < 10 || brief.length > 3000) {
        return NextResponse.json(
            { error: "Project brief must be between 10 and 3000 characters." },
            { status: 400 }
        );
    }

    // 5. التأكد من وجود إعداد الخدمة على الخادم
    const endpoint = process.env.FORMSPREE_ENDPOINT;
    if (!endpoint) {
        return NextResponse.json(
            {
                error:
                    "Form submission service is not configured yet (HTTP 503). Please send your inquiry directly via email below.",
            },
            { status: 503 }
        );
    }

    // 6. الإرسال الفعلي مع فصل أخطاء الشبكة (502 / 503)
    try {
        const res = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                projectType,
                budget,
                name,
                email,
                brief,
            }),
            signal: AbortSignal.timeout(10000),
        });

        if (!res.ok) {
            return NextResponse.json(
                {
                    error:
                        "Upstream mail service rejected or failed to process the request (HTTP 502). Please use the direct email link below.",
                },
                { status: 502 }
            );
        }

        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json(
            {
                error:
                    "Could not reach the form delivery service due to a network timeout (HTTP 503). Please use the direct email link below.",
            },
            { status: 503 }
        );
    }
}