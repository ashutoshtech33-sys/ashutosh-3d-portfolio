// SkipLink — Framer code component
// A "Skip to content" link that is invisible until it receives keyboard focus.
// Place it as the FIRST layer at the top of the page (above the nav) so it is the
// first focusable element. Point "target" at the id of your main content section
// (e.g. "work"). Does not change the nav's look.

import { addPropertyControls, ControlType } from "framer"

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function SkipLink(props) {
    const { target = "work", label = "Skip to content", accent = "#F5B971" } = props
    return (
        <a
            href={`#${target}`}
            onClick={(e) => {
                const el = document.getElementById(target)
                if (!el) return
                e.preventDefault()
                el.setAttribute("tabindex", "-1")
                el.focus({ preventScroll: false })
                el.scrollIntoView({ block: "start" })
            }}
            style={{
                position: "fixed",
                left: 16,
                top: 16,
                zIndex: 9999,
                padding: "12px 18px",
                minHeight: 44,
                borderRadius: 999,
                background: accent,
                color: "#0B0B0F",
                font: "600 16px Outfit, system-ui, sans-serif",
                textDecoration: "none",
                transform: "translateY(-200%)",
                transition: "transform .2s",
            }}
            onFocus={(e) => (e.currentTarget.style.transform = "none")}
            onBlur={(e) => (e.currentTarget.style.transform = "translateY(-200%)")}
        >
            {label}
        </a>
    )
}

addPropertyControls(SkipLink, {
    target: { type: ControlType.String, title: "Target id", defaultValue: "work" },
    label: { type: ControlType.String, title: "Label", defaultValue: "Skip to content" },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#F5B971" },
})
