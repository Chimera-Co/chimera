/** The pieces every diagram is made of. Colours come from docs.css classes, so every theme works. */

export function Box({ x, y, w, h = 60, title, sub, tone = "" }) {
    return (
        <g className={`chimera-svg-box ${tone}`}>
            <rect x={x} y={y} width={w} height={h} rx="6" />
            <text
                x={x + w / 2}
                y={y + (sub ? h / 2 - 5 : h / 2 + 5)}
                className="chimera-svg-title"
            >
                {title}
            </text>
            {sub ? (
                <text
                    x={x + w / 2}
                    y={y + h / 2 + 14}
                    className="chimera-svg-sub"
                >
                    {sub}
                </text>
            ) : null}
        </g>
    );
}

export function Zone({ x, y, w, h, label, hostile = false }) {
    return (
        <>
            <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx="10"
                className={`chimera-svg-zone ${hostile ? "is-hostile" : ""}`}
            />
            <text x={x + 14} y={y + 22} className="chimera-svg-zone-label">
                {label}
            </text>
        </>
    );
}

export function Arrow({ d, dashed = false, blocked = false }) {
    return (
        <path
            d={d}
            className={`chimera-svg-arrow ${dashed ? "is-dashed" : ""} ${blocked ? "is-blocked" : ""}`}
            markerEnd={blocked ? undefined : "url(#chimera-arrowhead)"}
        />
    );
}

export function Label({ x, y, children, blocked = false, anchor }) {
    return (
        <text
            x={x}
            y={y}
            textAnchor={anchor}
            className={`chimera-svg-label ${blocked ? "is-blocked" : ""}`}
        >
            {children}
        </text>
    );
}

export function ArrowMarker() {
    return (
        <defs>
            <marker
                id="chimera-arrowhead"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
            >
                <path d="M0 0 L10 5 L0 10 z" className="chimera-svg-head" />
            </marker>
        </defs>
    );
}

/** A figure with a title for screen readers and a caption that says what to take from it. */
export function Figure({ id, w, h, title, caption, narrow, children }) {
    return (
        <figure className="chimera-figure">
            <div className="chimera-figure__scroll">
                <svg
                    viewBox={`0 0 ${w} ${h}`}
                    role="img"
                    aria-labelledby={`chimera-${id}-title`}
                    className={`chimera-svg ${narrow ? "chimera-svg--narrow" : ""}`}
                >
                    <title id={`chimera-${id}-title`}>{title}</title>
                    <ArrowMarker />
                    {children}
                </svg>
            </div>
            {caption ? <figcaption>{caption}</figcaption> : null}
        </figure>
    );
}
