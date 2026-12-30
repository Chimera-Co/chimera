import { Figure } from "./svg.jsx";

/**
 * Charts of measured results. Numbers are written next to the marks and repeated in the tables of the pages that
 * show them, so nothing depends on colour or on hovering.
 */

// full-profile scans with DRAKVUF attached: the first scan after each change that moved the score
const EXPOSURE = {
    windows: [
        ["2026-11-09T02:42", 22.8],
        ["2026-11-09T06:18", 24.6],
        ["2026-11-09T08:18", 38.6],
        ["2026-11-26T15:47", 39.7],
        ["2026-12-04T06:55", 61.3],
        ["2026-12-04T15:18", 61.3],
    ],
    linux: [
        ["2026-11-22T09:01", 19.1],
        ["2026-11-26T16:06", 32.5],
        ["2026-12-03T16:08", 38.0],
        ["2026-12-03T17:55", 50.7],
        ["2026-12-03T21:30", 52.9],
    ],
};
const day = (iso) =>
    new Date(`${iso}Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
    });

export function ExposureHistory() {
    const t0 = Date.UTC(2026, 10, 7);
    const t1 = Date.UTC(2026, 11, 8);
    const x = (iso) => 60 + ((Date.parse(`${iso}Z`) - t0) / (t1 - t0)) * 720;
    const y = (v) => 310 - v * 2.8;
    return (
        <Figure
            id="exposure"
            w={900}
            h={360}
            title="PERDEDOR exposure score of the Windows and Linux guests from 9 November to 4 December 2026"
            caption="Share of known evasive malware expected to run normally, by date. Both guests are still below the warning line of 70; that is the honest state, and the reason the plan exists."
        >
            {[0, 25, 50, 75, 100].map((v) => (
                <g key={v}>
                    <line
                        x1="60"
                        x2="790"
                        y1={y(v)}
                        y2={y(v)}
                        className="chimera-chart-grid"
                    />
                    <text
                        x="50"
                        y={y(v) + 4}
                        textAnchor="end"
                        className="chimera-chart-tick"
                    >
                        {v}
                    </text>
                </g>
            ))}
            {[
                [70, "warn below 70"],
                [90, "pass at 90"],
            ].map(([v, text]) => (
                <g key={v}>
                    <line
                        x1="60"
                        x2="790"
                        y1={y(v)}
                        y2={y(v)}
                        className="chimera-svg-arrow is-dashed"
                    />
                    <text x="66" y={y(v) - 5} className="chimera-chart-tick">
                        {text}
                    </text>
                </g>
            ))}
            {[
                "2026-11-09T00:00",
                "2026-11-16T00:00",
                "2026-11-23T00:00",
                "2026-11-30T00:00",
                "2026-12-07T00:00",
            ].map((d) => (
                <text
                    key={d}
                    x={x(d)}
                    y="334"
                    textAnchor="middle"
                    className="chimera-chart-tick"
                >
                    {day(d)}
                </text>
            ))}
            {Object.entries(EXPOSURE).map(([os, points]) => (
                <g key={os}>
                    <path
                        className={`chimera-chart-line is-${os}`}
                        d={points
                            .map(([d, v], i) =>
                                i
                                    ? `H${x(d).toFixed(1)} V${y(v).toFixed(1)}`
                                    : `M${x(d).toFixed(1)} ${y(v).toFixed(1)}`,
                            )
                            .join(" ")}
                    />
                    {points.map(([d, v]) => (
                        <g key={d}>
                            <circle
                                cx={x(d)}
                                cy={y(v)}
                                r="13"
                                className="chimera-chart-hit"
                            >
                                <title>{`${os === "windows" ? "Windows" : "Linux"}, ${day(d)}: ${v}`}</title>
                            </circle>
                            <circle
                                cx={x(d)}
                                cy={y(v)}
                                r="4"
                                pointerEvents="none"
                                className={`chimera-chart-dot is-${os}`}
                            />
                        </g>
                    ))}
                    <text
                        x="726"
                        y={y(points.at(-1)[1]) + (os === "windows" ? -8 : 20)}
                        className="chimera-chart-value"
                    >
                        {os === "windows" ? "Windows" : "Linux"}{" "}
                        {points.at(-1)[1]}
                    </text>
                </g>
            ))}
        </Figure>
    );
}

const RELIABILITY = [
    ["Short hook list, registry reads", [2, 6], [10, 10]],
    ["276 API hooks", [11, 13], [10, 10]],
    ["Full default hook list", [12, 17], [20, 20]],
];

export function ReliabilityChart() {
    const width = (n, of) => (n / of) * 480;
    return (
        <Figure
            id="reliability"
            w={900}
            h={280}
            title="Complete runs before and after the Xen and DRAKVUF fixes for three monitoring configurations"
            caption="Runs that finished with complete telemetry. The first two rows are the Xen fix, the third is the DRAKVUF fix on top of it."
        >
            {RELIABILITY.map(([name, before, after], i) => (
                <g key={name}>
                    <text
                        x="12"
                        y={44 + i * 82}
                        className="chimera-chart-name"
                        fontWeight="700"
                    >
                        {name}
                    </text>
                    {[
                        ["Before", before, "is-before"],
                        ["After", after, ""],
                    ].map(([label, [n, of], tone], j) => (
                        <g key={label}>
                            <text
                                x="318"
                                y={36 + i * 82 + j * 24}
                                textAnchor="end"
                                className="chimera-chart-tick"
                            >
                                {label}
                            </text>
                            <rect
                                x="330"
                                y={24 + i * 82 + j * 24}
                                width={width(n, of)}
                                height="16"
                                rx="3"
                                className={`chimera-chart-bar ${tone}`}
                            />
                            <text
                                x={340 + width(n, of)}
                                y={37 + i * 82 + j * 24}
                                className="chimera-chart-value"
                            >
                                {n}/{of}
                            </text>
                        </g>
                    ))}
                </g>
            ))}
        </Figure>
    );
}

const PLATFORMS = [
    ["Windows", 513],
    ["Android", 206],
    ["Linux", 195],
    ["macOS", 116],
    ["iOS", 73],
];

export function PlatformChart() {
    return (
        <Figure
            id="platforms"
            w={760}
            h={210}
            title="Implemented PERDEDOR checks per platform"
            caption="Implemented checks in the catalog of version 2.4.0, including the legacy fallback checks."
        >
            {PLATFORMS.map(([name, n], i) => (
                <g key={name}>
                    <text
                        x="92"
                        y={30 + i * 38}
                        textAnchor="end"
                        className="chimera-chart-name"
                    >
                        {name}
                    </text>
                    <rect
                        x="104"
                        y={16 + i * 38}
                        width={n * 1.1}
                        height="20"
                        rx="4"
                        className="chimera-chart-bar"
                    />
                    <text
                        x={112 + n * 1.1}
                        y={31 + i * 38}
                        className="chimera-chart-value"
                    >
                        {n}
                    </text>
                </g>
            ))}
        </Figure>
    );
}
