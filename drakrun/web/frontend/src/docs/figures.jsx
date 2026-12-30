import { Link } from "react-router-dom";
import { Arrow, Box, Figure, Label, Zone } from "./svg.jsx";
import { PAGES, groupPages } from "./pages.js";

export function ViewDiagram() {
    return (
        <Figure
            id="view"
            w={900}
            h={430}
            title="DRAKVUF in dom0 reads the guest through the Xen hypervisor; nothing runs inside the guest to watch it"
            caption="The sample shares a machine with Windows only. The observer sits on the other side of the hypervisor, where the guest has no address to look at."
        >
            <Zone x={12} y={10} w={420} h={290} label="Guest (vm-1)" hostile />
            <Zone x={468} y={10} w={420} h={290} label="dom0" />
            <Box
                x={40}
                y={50}
                w={364}
                title="Sample and its processes"
                sub="user mode"
                tone="is-hostile"
            />
            <Box
                x={40}
                y={134}
                w={364}
                title="Windows or Linux kernel"
                sub="processes, handles, files, sockets"
            />
            <Box
                x={40}
                y={218}
                w={364}
                title="Virtual CPU and memory"
                sub="what the guest believes is hardware"
            />
            <Arrow d="M222 110 L222 130" />
            <Arrow d="M222 194 L222 214" />
            <Box
                x={496}
                y={50}
                w={364}
                title="Event log"
                sub="API calls, files, registry, network, dumps"
            />
            <Box
                x={496}
                y={134}
                w={364}
                title="DRAKVUF plugins"
                sub="procmon, apimon, filetracer, regmon, …"
                tone="is-accent"
            />
            <Box
                x={496}
                y={218}
                w={364}
                title="LibVMI and kernel profile"
                sub="turn raw memory into kernel structures"
            />
            <Arrow d="M678 134 L678 114" />
            <Arrow d="M678 218 L678 198" />
            <rect
                x="12"
                y="330"
                width="876"
                height="84"
                rx="10"
                className="chimera-svg-xen"
            />
            <text x="450" y="366" className="chimera-svg-title">
                Xen hypervisor
            </text>
            <text x="450" y="388" className="chimera-svg-sub">
                EPT permissions and altp2m views stop the virtual CPU at chosen
                places
            </text>
            <Arrow d="M222 278 L222 326" />
            <Arrow d="M678 326 L678 282" />
            <Label x={234} y={318}>
                trap
            </Label>
            <Label x={690} y={318}>
                event, then resume
            </Label>
        </Figure>
    );
}

const LANES = [
    // [name, where, from, to, tone] in seconds of a two-minute run
    ["Fast static pass", "static VM", 0, 20, ""],
    ["Restore and start", "dom0", 0, 17, ""],
    ["Detonation", "guest + DRAKVUF", 17, 152, "is-accent"],
    ["Post-processing", "dom0", 152, 160, ""],
    ["Verdict and report", "dom0", 160, 170, "is-accent"],
    ["Deep static, memory scan", "static VM", 20, 215, ""],
    ["Online intelligence", "dom0", 160, 190, ""],
    ["Report settled", "all stages done", 215, 230, "is-accent"],
];

export function LifecycleDiagram() {
    const x = (t) => 250 + t * 2.7;
    return (
        <Figure
            id="lifecycle"
            w={900}
            h={400}
            title="Stages of a two-minute analysis over time, from upload to the settled report"
            caption="A run with a two-minute window. Restore and detonation use the averages of the ten-run series (17 s and 135 s); the lengths of the other bars are schematic."
        >
            {[0, 60, 120, 180].map((t) => (
                <g key={t}>
                    <line
                        x1={x(t)}
                        x2={x(t)}
                        y1="30"
                        y2="372"
                        className="chimera-chart-grid"
                    />
                    <text x={x(t)} y="20" className="chimera-svg-sub">
                        {t ? `${t / 60} min` : "upload"}
                    </text>
                </g>
            ))}
            {LANES.map(([name, where, from, to, tone], i) => (
                <g key={name}>
                    <text
                        x="12"
                        y={54 + i * 42}
                        className="chimera-chart-name"
                        fontWeight="700"
                    >
                        {name}
                    </text>
                    <text x="12" y={70 + i * 42} className="chimera-chart-tick">
                        {where}
                    </text>
                    <g className={`chimera-svg-box ${tone}`}>
                        <rect
                            x={x(from)}
                            y={42 + i * 42}
                            width={(to - from) * 2.7}
                            height="26"
                            rx="4"
                        />
                    </g>
                </g>
            ))}
        </Figure>
    );
}

export function TrustDiagram() {
    return (
        <Figure
            id="trust"
            w={940}
            h={500}
            title="Trust boundaries: untrusted guests and parsers, the trusted control domain, and the analyst"
            caption="Everything in a dashed red zone is assumed to be hostile. What crosses a boundary is data that the next side parses with limits, never code it runs."
        >
            <Zone x={12} y={10} w={916} h={96} label="People and systems" />
            <Box
                x={40}
                y={38}
                w={250}
                h={54}
                title="Analyst"
                sub="session, role, case access"
            />
            <Box
                x={345}
                y={38}
                w={250}
                h={54}
                title="Other systems"
                sub="scoped token, IP allowlist"
            />
            <Box
                x={650}
                y={38}
                w={250}
                h={54}
                title="Intelligence services"
                sub="opt-in, hashes and indicators only"
                tone="is-muted"
            />
            <Zone x={12} y={146} w={916} h={136} label="dom0, trusted" />
            <Box
                x={40}
                y={190}
                w={250}
                title="API and console"
                sub="audit log, quotas, loopback"
                tone="is-accent"
            />
            <Box
                x={345}
                y={190}
                w={250}
                title="Workers"
                sub="bounded parsing of guest output"
                tone="is-accent"
            />
            <Box
                x={650}
                y={190}
                w={250}
                title="Evidence store"
                sub="read-only, hashed, signed manifest"
                tone="is-accent"
            />
            <Arrow d="M165 92 L165 186" />
            <Arrow d="M470 92 L470 130 L230 130 L230 186" />
            <Arrow d="M540 190 L540 118 L775 118 L775 96" dashed />
            <Arrow d="M290 220 L341 220" />
            <Arrow d="M595 220 L646 220" />
            <Zone
                x={12}
                y={326}
                w={600}
                h={156}
                label="Guests, hostile"
                hostile
            />
            <Zone
                x={640}
                y={326}
                w={288}
                h={156}
                label="Static VM, hostile"
                hostile
            />
            <Box
                x={40}
                y={372}
                w={250}
                h={74}
                title="Detonation guest"
                sub="destroyed after every run"
                tone="is-hostile"
            />
            <Box
                x={345}
                y={372}
                w={240}
                h={74}
                title="Simulated network"
                sub="its own namespace, no route out"
                tone="is-hostile"
            />
            <Box
                x={664}
                y={372}
                w={240}
                h={74}
                title="Parsers"
                sub="no network card, throwaway disk"
                tone="is-hostile"
            />
            <Arrow d="M290 409 L341 409" />
            <Arrow d="M400 250 L200 368" dashed />
            <Arrow d="M560 250 L560 300 L850 300 L850 368" dashed />
            <Label x={196} y={310}>
                VMI, serial line
            </Label>
            <Label x={690} y={293}>
                virtual disks
            </Label>
        </Figure>
    );
}

export function VerdictDiagram() {
    const engines = [
        ["Classifier", "file and behaviour models"],
        ["Analyst rules", "expert rules over all evidence"],
        ["Evidence engine", "measured weight per finding"],
        ["Threat intelligence", "hash, address and family matches"],
    ];
    return (
        <Figure
            id="verdict"
            w={900}
            h={390}
            title="Four engines answer separately; run quality gates them and one reconciled verdict comes out"
            caption="Each engine keeps its own answer in the report. Without decisive evidence, two that disagree give “suspicious”, not an average. A broken run can never give “clean”."
        >
            {engines.map(([title, sub], i) => (
                <g key={title}>
                    <Box
                        x={12}
                        y={16 + i * 92}
                        w={270}
                        title={title}
                        sub={sub}
                    />
                    <Arrow
                        d={`M282 ${46 + i * 92} L330 ${46 + i * 92} L330 184 L372 184`}
                    />
                </g>
            ))}
            <Box
                x={376}
                y={142}
                w={220}
                h={84}
                title="Reconcile"
                sub="decisive evidence first"
                tone="is-accent"
            />
            <Box
                x={376}
                y={290}
                w={220}
                title="Run quality"
                sub="good, degraded or broken"
            />
            <Arrow d="M486 290 L486 230" />
            <Arrow d="M596 184 L650 184" />
            <Box
                x={654}
                y={106}
                w={230}
                h={156}
                title="Verdict"
                sub="word, score, colour, reasons"
                tone="is-accent"
            />
        </Figure>
    );
}

export function AlertFlow() {
    return (
        <Figure
            id="alerts"
            w={940}
            h={230}
            title="A finished analysis is checked by workflows, which raise alerts that people triage and that reach other systems"
            caption="Workflows run when an analysis finishes; late results may still follow. An alert has an owner, a priority and a closing reason."
        >
            <Box x={12} y={34} w={170} title="Analysis" sub="run finished" />
            <Box
                x={230}
                y={34}
                w={190}
                title="Workflows"
                sub="conditions, then actions"
                tone="is-accent"
            />
            <Box x={468} y={34} w={190} title="Alert" sub="priority, owner" />
            <Box
                x={706}
                y={34}
                w={222}
                title="Case"
                sub="evidence and decision"
            />
            <Arrow d="M182 64 L226 64" />
            <Arrow d="M420 64 L464 64" />
            <Arrow d="M658 64 L702 64" />
            <Box
                x={468}
                y={150}
                w={460}
                title="Webhook, SIEM, TAXII"
                sub="webhooks are signed; all are off until set up"
                tone="is-muted"
            />
            <Arrow d="M563 94 L563 146" dashed />
            <Arrow d="M817 94 L817 146" dashed />
            <Box
                x={12}
                y={150}
                w={408}
                title="Detection rules"
                sub="behaviour, YARA, Sigma, network; each can be switched off"
            />
            <Arrow d="M325 150 L325 98" />
        </Figure>
    );
}

export function PerdedorFlow() {
    return (
        <Figure
            id="pd-flow"
            w={940}
            h={300}
            title="PERDEDOR: an agent checks the guest, the host scores the findings and writes a plan, and the guest is scanned again"
            caption="The agent only observes. Scoring, the threat data and the plan stay on the host, so an old report can be scored again with a newer catalog."
        >
            <Zone x={12} y={10} w={250} h={150} label="Guest" hostile />
            <Box
                x={34}
                y={58}
                w={206}
                h={74}
                title="Agent"
                sub="runs the checks"
                tone="is-hostile"
            />
            <Zone x={300} y={10} w={628} h={150} label="Host" />
            <Box
                x={322}
                y={58}
                w={176}
                h={74}
                title="Report"
                sub="one JSON format"
            />
            <Box
                x={532}
                y={58}
                w={176}
                h={74}
                title="Assessment"
                sub="exposure, trust"
                tone="is-accent"
            />
            <Box
                x={742}
                y={58}
                w={166}
                h={74}
                title="Plan"
                sub="what to fix first"
            />
            <Arrow d="M240 95 L318 95" />
            <Arrow d="M498 95 L528 95" />
            <Arrow d="M708 95 L738 95" />
            <Box
                x={472}
                y={210}
                w={296}
                h={70}
                title="Catalog"
                sub="checks, techniques, malware families"
            />
            <Arrow d="M620 210 L620 136" />
            <Arrow d="M825 132 L825 262 L772 262" dashed />
            <path
                d="M470 262 L137 262"
                className="chimera-svg-arrow is-dashed"
            />
            <Arrow d="M137 262 L137 136" dashed />
            <Label x={160} y={252}>
                the operator changes the image and scans again
            </Label>
        </Figure>
    );
}

export function PerdedorModel() {
    return (
        <Figure
            id="pd-model"
            w={940}
            h={330}
            title="The catalog: checks implement techniques, techniques belong to classes and categories, malware families use techniques, fixes answer them"
            caption="Scores are computed on techniques, so ten checks for the same idea weigh as much as one."
        >
            <Box
                x={12}
                y={120}
                w={190}
                h={80}
                title="Check"
                sub="one probe, one platform"
            />
            <Box
                x={270}
                y={120}
                w={200}
                h={80}
                title="Technique"
                sub="the idea behind it"
                tone="is-accent"
            />
            <Box
                x={538}
                y={120}
                w={170}
                h={80}
                title="Class"
                sub="19 of them"
            />
            <Box x={776} y={120} w={152} h={80} title="Category" sub="four" />
            <Arrow d="M202 160 L266 160" />
            <Arrow d="M470 160 L534 160" />
            <Arrow d="M708 160 L772 160" />
            <Label x={206} y={150}>
                measures
            </Label>
            <Box
                x={250}
                y={12}
                w={240}
                title="Malware family"
                sub="sources, dates, weight"
            />
            <Arrow d="M370 72 L370 116" />
            <Label x={380} y={100}>
                uses
            </Label>
            <Box
                x={250}
                y={258}
                w={240}
                title="Fix"
                sub="layer, effort, recipe"
            />
            <Arrow d="M370 258 L370 204" />
            <Label x={380} y={238}>
                answers
            </Label>
            <Box
                x={12}
                y={258}
                w={190}
                title="Upstream name"
                sub="al-khaser, Pafish, …"
                tone="is-muted"
            />
            <Arrow d="M107 258 L107 204" dashed />
        </Figure>
    );
}

/** Every group of pages with one line about each page. */
export function GuideMap() {
    return (
        <div className="chimera-map">
            {groupPages(PAGES).map((group) => (
                <section key={group.title}>
                    <h3>{group.title}</h3>
                    <dl>
                        {group.pages.map((page) => (
                            <div key={page.slug}>
                                <dt>
                                    <Link to={`/docs/${page.slug}`}>
                                        {page.title}
                                    </Link>
                                </dt>
                                <dd>{page.summary}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
        </div>
    );
}
