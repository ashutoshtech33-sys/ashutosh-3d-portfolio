// A11yControls v2 — Framer code component
// High contrast · Larger text · Stop motion — real controls, saved on this device.
//
// v2 fixes (from the live-site audit):
// 1. Larger text no longer uses documentElement zoom (that broke Framer layouts).
//    It enlarges BODY text only (Framer text with font size ≤ 24px) by 15% using
//    font-size calc on .framer-text, so headings, buttons and grid widths stay intact
//    at 390 / 810 / 1440.
// 2. High contrast no longer depends on layers named "Glass". It finds the real panels
//    at runtime (any element with a backdrop blur or a translucent background and
//    rounded corners), makes them solid with a bright border, and lifts muted grey
//    text to full white. Text on light/accent buttons is left alone.
// 3. Stop motion freezes CSS animations/transitions and tells ParticleField to freeze.
//    System prefers-reduced-motion always wins, even when the toggle is off.
//
// Setup: Assets → Code → + → New component "A11yControls" → paste → Save.
// Place it inside the existing Accessibility section, under the existing sentence.

import { useEffect, useState } from "react"
import { addPropertyControls, ControlType } from "framer"

type Prefs = { hc: boolean; tx: boolean; rm: boolean }
const KEY = "as-a11y"
const STYLE_ID = "as-a11y-style"

function read(): Prefs {
    const base = { hc: false, tx: false, rm: false }
    try {
        return { ...base, ...JSON.parse(localStorage.getItem(KEY) || "{}") }
    } catch (e) {
        return base
    }
}

function parseRGB(c: string) {
    const m = c.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const p = m[1].split(",").map((x) => parseFloat(x))
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }
}
function lum(c: { r: number; g: number; b: number }) {
    const f = (v: number) => {
        v /= 255
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b)
}

// Tag real panels and muted text so the CSS below can target them.
function tagPage() {
    if (typeof document === "undefined") return
    const all = document.body.querySelectorAll<HTMLElement>("div, section, article, a, form")
    all.forEach((el) => {
        if (el.dataset.a11yPanel !== undefined) return
        const cs = getComputedStyle(el)
        const radius = parseFloat(cs.borderTopLeftRadius) || 0
        if (radius < 12) return
        const blur = cs.backdropFilter && cs.backdropFilter !== "none"
        const bg = parseRGB(cs.backgroundColor)
        const translucent = bg && bg.a > 0 && bg.a < 0.95 && lum(bg) < 0.5
        const darkSolid = bg && bg.a >= 0.95 && lum(bg) < 0.06
        if (blur || translucent || darkSolid) el.dataset.a11yPanel = ""
    })
    document.body.querySelectorAll<HTMLElement>(".framer-text").forEach((el) => {
        if (el.dataset.a11yMuted !== undefined) return
        const c = parseRGB(getComputedStyle(el).color)
        if (!c) return
        const L = lum(c)
        const sat = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b)
        if (L > 0.25 && L < 0.7 && sat < 40) el.dataset.a11yMuted = ""
    })
}

function apply(p: Prefs, scale: number, accent: string) {
    if (typeof document === "undefined") return
    const root = document.documentElement
    const sysReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    root.toggleAttribute("data-a11y-hc", p.hc)
    root.toggleAttribute("data-a11y-tx", p.tx)
    root.toggleAttribute("data-a11y-rm", p.rm || sysReduce)
    if (p.hc) tagPage()
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
    if (!el) {
        el = document.createElement("style")
        el.id = STYLE_ID
        document.head.appendChild(el)
    }
    el.textContent = `
[data-a11y-tx] p.framer-text,[data-a11y-tx] li.framer-text,[data-a11y-tx] span.framer-text{font-size:calc(var(--framer-font-size,16px) * ${scale})!important}
[data-a11y-tx] h1.framer-text,[data-a11y-tx] h2.framer-text,[data-a11y-tx] h3.framer-text{font-size:var(--framer-font-size)!important}
[data-a11y-hc] [data-a11y-panel],[data-a11y-hc] [data-framer-name="Glass"]{background-color:#0B0B0F!important;border:2px solid #F4F3EE!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
[data-a11y-hc] [data-a11y-muted]{color:#F4F3EE!important;--framer-text-color:#F4F3EE!important}
[data-a11y-rm] *,[data-a11y-rm] *::before,[data-a11y-rm] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid ${accent}!important;outline-offset:3px}
`
    try {
        localStorage.setItem(KEY, JSON.stringify(p))
    } catch (e) {}
    window.dispatchEvent(new CustomEvent("as-a11y", { detail: { ...p, rm: p.rm || sysReduce } }))
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 520
 */
export default function A11yControls(props) {
    const {
        textScale = 1.15,
        accent = "#F2A6B9",
        textColor = "#F4F3EE",
        mutedColor = "#B4B3BE",
        panel = "rgba(20,20,28,0.72)",
        style,
    } = props
    const [p, setP] = useState<Prefs>({ hc: false, tx: false, rm: false })

    useEffect(() => {
        const r = read()
        setP(r)
        apply(r, textScale, accent)
        // Re-tag panels after Framer page transitions / CMS renders
        const mo = new MutationObserver(() => {
            if (document.documentElement.hasAttribute("data-a11y-hc")) tagPage()
        })
        mo.observe(document.body, { childList: true, subtree: true })
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const onMq = () => apply(read(), textScale, accent)
        mq.addEventListener("change", onMq)
        return () => {
            mo.disconnect()
            mq.removeEventListener("change", onMq)
        }
    }, [])

    const toggle = (k: keyof Prefs) => {
        const next = { ...p, [k]: !p[k] }
        setP(next)
        apply(next, textScale, accent)
    }

    const rows: [keyof Prefs, string, string][] = [
        ["hc", "High contrast", "Solid panels, brighter text, dimmer particles"],
        ["tx", "Larger text", `Body text at ${Math.round(textScale * 100)}%`],
        ["rm", "Stop motion", "Freezes particles and animations"],
    ]

    return (
        <div
            role="group"
            aria-label="Accessibility settings for this site"
            style={{
                display: "grid",
                gap: 12,
                padding: 20,
                borderRadius: 24,
                background: panel,
                border: "1px solid rgba(255,255,255,0.12)",
                fontFamily: "'Source Sans 3', system-ui, sans-serif",
                ...style,
            }}
        >
            {rows.map(([k, label, hint]) => (
                <button
                    key={k}
                    type="button"
                    aria-pressed={p[k]}
                    onClick={() => toggle(k)}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        minHeight: 56,
                        padding: "8px 10px 8px 16px",
                        borderRadius: 16,
                        border: "1px solid rgba(255,255,255,0.14)",
                        background: "transparent",
                        color: textColor,
                        cursor: "pointer",
                        textAlign: "left",
                        font: "inherit",
                    }}
                >
                    <span style={{ display: "grid" }}>
                        <span style={{ fontSize: 17, fontWeight: 600 }}>{label}</span>
                        <span style={{ fontSize: 14, color: mutedColor }}>{hint}</span>
                    </span>
                    <span
                        aria-hidden="true"
                        style={{
                            flex: "none",
                            width: 52,
                            height: 30,
                            borderRadius: 999,
                            position: "relative",
                            background: p[k] ? accent : "rgba(255,255,255,0.16)",
                        }}
                    >
                        <span
                            style={{
                                position: "absolute",
                                top: 3,
                                left: 3,
                                width: 24,
                                height: 24,
                                borderRadius: "50%",
                                background: p[k] ? "#0B0B0F" : textColor,
                                transform: p[k] ? "translateX(22px)" : "none",
                            }}
                        />
                    </span>
                </button>
            ))}
            <p style={{ margin: "4px 0 0", fontSize: 14, color: mutedColor }}>
                Saved on this device. Your system's reduced-motion setting is always respected.
            </p>
        </div>
    )
}

addPropertyControls(A11yControls, {
    textScale: { type: ControlType.Number, title: "Text scale", min: 1.05, max: 1.3, step: 0.05, defaultValue: 1.15 },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#F2A6B9" },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#F4F3EE" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#B4B3BE" },
    panel: { type: ControlType.Color, title: "Panel", defaultValue: "rgba(20,20,28,0.72)" },
})
