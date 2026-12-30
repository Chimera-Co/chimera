import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBook,
    faCodeBranch,
    faFolder,
    faPlay,
    faUpload,
} from "@fortawesome/free-solid-svg-icons";
import { DemoVideo } from "../DemoVideo.jsx";
import { GuideMap } from "../docs/figures.jsx";
import { ExposureHistory } from "../docs/charts.jsx";
import { PipelineDiagram } from "../docs/diagrams.jsx";
import { Picture } from "../docs/Picture.jsx";
import "../docs/docs.css";
import "./home.css";

export const REPO_URL = "https://github.com/Chimera-Co/chimera";

// What the guest offers to a program that looks around.
const FINDS = [
    ["Monitoring driver or agent", "None"],
    ["Analysis tools running", "None"],
    ["Computer and disk names", "An ordinary laptop"],
    ["Files, browser, history", "Someone uses this PC"],
    ["The internet", "Answers"],
    ["Timing and virtual hardware", "Still give signs"],
];

// Findings of one recorded run (AgentTesla, SHA-256 d86753e5…605341), with their real times and processes.
const EVENTS = [
    ["0:48", "Adds an antivirus exclusion", "setup.exe", true],
    ["0:48", "Starts a Microsoft program and replaces its code", "setup.exe"],
    ["0:49", "Sleeps for more than a minute in one call", "setup.exe"],
    ["0:53", "Asks for hardware details, as sandbox checks do", "RegSvcs.exe"],
    [
        "1:07",
        "Goes through the passwords of many browsers",
        "RegSvcs.exe",
        true,
    ],
    ["1:07", "Reads saved mail, FTP and chat accounts", "RegSvcs.exe", true],
    ["1:09", "Registers a task that starts it again", "Task Scheduler"],
    ["1:23", "Changes the antivirus settings", "powershell.exe", true],
];

function BothSides() {
    return (
        <div className="sides">
            <div>
                <h2>What the malware finds</h2>
                <p className="sides__note">
                    An AgentTesla password stealer looks around.
                </p>
                <dl className="sides__find">
                    {FINDS.map(([what, answer]) => (
                        <div key={what}>
                            <dt>{what}</dt>
                            <dd>{answer}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="sides__watch">
                <h2>What CHIMERA records</h2>
                <p className="sides__note">
                    The same run, read from below the operating system.
                </p>
                <ol className="sides__log" aria-label="Recorded events">
                    {EVENTS.map(([time, text, process, critical], i) => (
                        <li
                            key={text}
                            style={{ "--n": i }}
                            className={critical ? "is-critical" : undefined}
                        >
                            <time>{time}</time>
                            <b>{text}</b>
                            <span>{process}</span>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

/**
 * `site` renders the public documentation-site variant (GitHub Pages): no console links, a GitHub link instead,
 * and the same text, pictures, video and docs as the console's Home page.
 */
export default function HomePage({ site = false }) {
    const toDemo = () =>
        document.getElementById("home-demo")?.scrollIntoView({
            behavior: "smooth",
        });
    return (
        <div className="home">
            <section className="home__hero">
                <div className="home__inner">
                    <h1>Watch malware from outside its machine</h1>
                    <p className="home__hero-text">
                        CHIMERA runs a suspicious file in a throwaway computer
                        and records it from the hypervisor underneath, so there
                        is no monitor inside Windows or Linux for malware to
                        find. You get what it did, a verdict with reasons, and
                        the evidence.
                    </p>
                    <div className="home__actions">
                        {site ? (
                            <>
                                <Link className="btn btn-primary" to="/docs">
                                    <FontAwesomeIcon icon={faBook} />{" "}
                                    Documentation
                                </Link>
                                <button
                                    type="button"
                                    className="btn home__ghost"
                                    onClick={toDemo}
                                >
                                    <FontAwesomeIcon icon={faPlay} /> Watch the
                                    demo
                                </button>
                                <a className="btn home__ghost" href={REPO_URL}>
                                    <FontAwesomeIcon icon={faCodeBranch} />{" "}
                                    Source of v1.0
                                </a>
                            </>
                        ) : (
                            <>
                                <Link className="btn btn-primary" to="/upload">
                                    <FontAwesomeIcon icon={faUpload} /> Upload a
                                    sample
                                </Link>
                                <Link className="btn home__ghost" to="/">
                                    <FontAwesomeIcon icon={faFolder} /> Analyses
                                </Link>
                                <Link className="btn home__ghost" to="/docs">
                                    <FontAwesomeIcon icon={faBook} />{" "}
                                    Documentation
                                </Link>
                            </>
                        )}
                    </div>
                    {site ? (
                        <p className="home__edition">
                            These pages show the current version. The public
                            source is the earlier version 1.0;{" "}
                            <Link to="/docs/editions">see what differs</Link>.
                        </p>
                    ) : null}
                    <BothSides />
                </div>
            </section>

            <section className="home__band">
                <div className="home__inner home__shot">
                    <h2>One report, with the reasons in it</h2>
                    <p className="home__lead">
                        Four engines judge the file separately: a trained model,
                        written rules, measured evidence and threat
                        intelligence. The report shows each answer, says when
                        they disagree, and never calls a file clean when the
                        recording failed.
                    </p>
                    <Picture
                        eager
                        name="report.webp"
                        alt="Report of the AgentTesla run: verdict, engines, model score and intelligence"
                        caption="The report of the run above."
                    />
                </div>
            </section>

            <section className="home__band home__band--quiet">
                <div className="home__inner">
                    <h2>From a file to an answer</h2>
                    <p className="home__lead">
                        The file is read and run at the same time. Slower work
                        keeps improving the report after the run is over.
                    </p>
                    <PipelineDiagram />
                </div>
            </section>

            <section className="home__band">
                <div className="home__inner">
                    <div className="home__pair">
                        <div>
                            <h2>See how it happened</h2>
                            <p>
                                The behaviour graph links every process to what
                                it started, touched and triggered. Follow a
                                finding back to the exact events that prove it.
                            </p>
                            <Link className="home__more" to="/docs/reports">
                                Reading reports
                            </Link>
                        </div>
                        <Picture
                            name="graph.webp"
                            alt="Behaviour graph: processes, files and findings of one run"
                        />
                    </div>
                    <div className="home__pair home__pair--flip">
                        <div>
                            <h2>Keep an investigation together</h2>
                            <p>
                                A case holds the files, every run, the findings
                                and the decision. It has a verdict of its own
                                and shows how the files belong together.
                                Analysts see only their own and their team's
                                cases.
                            </p>
                            <Link className="home__more" to="/docs/cases">
                                Cases and evidence
                            </Link>
                        </div>
                        <Picture
                            name="case.webp"
                            alt="A demonstration case with 39 runs, its verdict and relationships"
                        />
                    </div>
                    <div className="home__pair">
                        <div>
                            <h2>Know what is coming in</h2>
                            <p>
                                Alerts, search over every past run, a map of the
                                servers malware called, and a dashboard that
                                says what needs attention. Results reach other
                                systems through a versioned API, TAXII, webhooks
                                or a SIEM feed.
                            </p>
                            <Link
                                className="home__more"
                                to="/docs/integration-api"
                            >
                                Connect other systems
                            </Link>
                        </div>
                        <Picture
                            name="dashboard.webp"
                            alt="Dashboard over 30 days: volume, verdicts and file formats"
                        />
                    </div>
                </div>
            </section>

            <section className="home__band home__band--quiet">
                <div className="home__inner">
                    <h2>Built to hold what it runs</h2>
                    <p className="home__lead">
                        The guest is treated as hostile from the first second.
                        These are test results, not intentions.
                    </p>
                    <dl className="home__facts">
                        <div>
                            <dt>No network path out</dt>
                            <dd>
                                Every containment test in October 2026 passed,
                                with forged addresses, IPv6 and a killed
                                firewall script among them. Guests reach a
                                simulated internet only.
                            </dd>
                        </div>
                        <div>
                            <dt>Nothing is reused</dt>
                            <dd>
                                Every run starts from a clean image and ends
                                with the machine destroyed. Restoring Windows
                                takes 3.5 seconds.
                            </dd>
                        </div>
                        <div>
                            <dt>Parsers are locked away</dt>
                            <dd>
                                Files can be taken apart in a virtual machine
                                with no network card and a throwaway disk.
                            </dd>
                        </div>
                        <div>
                            <dt>Your files stay yours</dt>
                            <dd>
                                Outside lookups are off by default and send
                                hashes, addresses and URLs, never the file.
                            </dd>
                        </div>
                    </dl>
                    <Link className="home__more" to="/docs/security-model">
                        Read the security model and the remaining risks
                    </Link>
                </div>
            </section>

            <section className="home__band">
                <div className="home__inner home__pair">
                    <div>
                        <h2>PERDEDOR measures the hiding place</h2>
                        <p>
                            Evasive malware stays quiet when a computer looks
                            like a sandbox. PERDEDOR runs more than a thousand
                            checks on five platforms, estimates how much of the
                            known evasive malware would still run, and says what
                            to fix first.
                        </p>
                        <p>
                            We publish our own score. It went from 23 to 61, and
                            61 is still a fail.
                        </p>
                        <p className="mb-0">
                            <Link className="home__more" to="/docs/perdedor">
                                How PERDEDOR works
                            </Link>
                            {site ? null : (
                                <>
                                    {" "}
                                    or{" "}
                                    <Link className="home__more" to="/evasion">
                                        run a verification scan
                                    </Link>
                                </>
                            )}
                        </p>
                    </div>
                    <ExposureHistory />
                </div>
            </section>

            <section
                id="home-demo"
                className="home__band home__band--quiet"
                aria-labelledby="home-demo-title"
            >
                <div className="home__inner">
                    <h2 id="home-demo-title">See it in action</h2>
                    <DemoVideo />
                </div>
            </section>

            <section className="home__band">
                <div className="home__inner">
                    <h2>Read on</h2>
                    <p className="home__lead">
                        Start with the{" "}
                        <Link to="/docs/tour">tour in pictures</Link>, or go
                        straight to a topic.
                    </p>
                    <GuideMap />
                </div>
            </section>
        </div>
    );
}
