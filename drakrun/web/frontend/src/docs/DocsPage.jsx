import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft,
    faArrowRight,
    faBars,
    faChevronDown,
    faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { Markdown } from "./markdown.jsx";
import { DIAGRAMS } from "./diagrams.jsx";
import { PAGES, groupPages, searchPages } from "./pages.js";
import { setPageTitle } from "../shell/title.js";
import "./docs.css";

function Marked({ text, query }) {
    const at = text.toLowerCase().indexOf(query);
    if (at < 0) return text;
    return (
        <>
            {text.slice(0, at)}
            <mark>{text.slice(at, at + query.length)}</mark>
            {text.slice(at + query.length)}
        </>
    );
}

function Results({ pages, query, onPick }) {
    const results = searchPages(pages, query);
    const q = query.trim().toLowerCase();
    if (!results.length)
        return (
            <p className="chimera-docs__empty">
                No page mentions “{query.trim()}”. Try a shorter word.
            </p>
        );
    return (
        <ul className="chimera-docs__results">
            {results.map(({ page, heading, snippet }) => (
                <li key={page.slug}>
                    <Link
                        to={`/docs/${page.slug}${heading ? `#${heading.id}` : ""}`}
                        onClick={onPick}
                    >
                        <span className="chimera-docs__result-title">
                            <Marked text={page.title} query={q} />
                        </span>
                        {snippet ? (
                            <span className="chimera-docs__result-text">
                                <Marked text={snippet} query={q} />
                            </span>
                        ) : null}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

function Group({ group, current, onPick }) {
    const holdsCurrent = group.pages.some((p) => p.slug === current);
    const [toggled, setToggled] = useState(null);
    const open = toggled ?? holdsCurrent;
    const id = `docs-group-${group.pages[0].slug}`;
    return (
        <div className="chimera-docs__group">
            <button
                type="button"
                className="chimera-docs__group-toggle"
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setToggled(!open)}
            >
                {group.title}
                <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" />
            </button>
            <ul id={id} hidden={!open}>
                {group.pages.map((page) => (
                    <li key={page.slug}>
                        <NavLink
                            to={`/docs/${page.slug}`}
                            className={
                                page.slug === current ? "active" : undefined
                            }
                            onClick={onPick}
                        >
                            {page.title}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function DocsNav({ pages, current, onPick }) {
    const [query, setQuery] = useState("");
    const input = useRef(null);
    const groups = useMemo(() => groupPages(pages), [pages]);
    const currentGroup = pages.find((p) => p.slug === current)?.group;
    // "/" puts the cursor in the search box, as on most documentation sites
    useEffect(() => {
        const onKey = (e) => {
            const typing = e.target.closest?.(
                "input, textarea, select, [contenteditable]",
            );
            if (e.key !== "/" || typing || e.ctrlKey || e.metaKey || e.altKey)
                return;
            e.preventDefault();
            input.current?.focus();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);
    const pick = () => {
        setQuery("");
        onPick();
    };
    return (
        <>
            <label className="chimera-docs__search">
                <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
                <input
                    ref={input}
                    type="search"
                    className="form-control form-control-sm"
                    placeholder="Search the docs"
                    aria-label="Search the docs"
                    aria-keyshortcuts="/"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Escape" && setQuery("")}
                />
                <kbd aria-hidden="true">/</kbd>
            </label>
            {query.trim().length > 1 ? (
                <Results pages={pages} query={query} onPick={pick} />
            ) : (
                groups.map((group) => (
                    // a new key when the reader enters or leaves the group, so it opens by itself on arrival
                    <Group
                        key={`${group.title}-${group.title === currentGroup}`}
                        group={group}
                        current={current}
                        onPick={onPick}
                    />
                ))
            )}
        </>
    );
}

/** The outline of the page, with the section being read marked. */
function Outline({ toc }) {
    const [active, setActive] = useState(null);
    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") return undefined;
        const observer = new IntersectionObserver(
            (entries) => {
                const seen = entries.find((e) => e.isIntersecting);
                if (seen) setActive(seen.target.id);
            },
            { rootMargin: "-80px 0px -70% 0px" },
        );
        for (const h of toc) {
            const el = document.getElementById(h.id);
            if (el) observer.observe(el);
        }
        return () => observer.disconnect();
    }, [toc]);
    return (
        <nav className="chimera-docs__toc" aria-label="On this page">
            <div className="chimera-docs__toc-title">On this page</div>
            <ul>
                {toc.map((h) => (
                    <li key={h.id}>
                        <Link
                            to={`#${h.id}`}
                            aria-current={active === h.id ? "true" : undefined}
                        >
                            {h.text.replace(/`/g, "")}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

// On the public site these groups describe a newer version than the source a reader can download.
const CURRENT_ONLY = [
    "Concepts",
    "Architecture",
    "Using the console",
    "Administration and integration",
];

export default function DocsPage({ pages = PAGES, site = false }) {
    const { slug } = useParams();
    const { hash } = useLocation();
    const [navOpen, setNavOpen] = useState(false);
    const index = slug ? pages.findIndex((p) => p.slug === slug) : 0;
    const page = pages[index];
    const prev = index > 0 ? pages[index - 1] : null;
    const next =
        index >= 0 && index < pages.length - 1 ? pages[index + 1] : null;
    const article = useMemo(
        () =>
            page ? <Markdown blocks={page.blocks} diagrams={DIAGRAMS} /> : null,
        [page],
    );

    useEffect(() => {
        const target = hash ? document.getElementById(hash.slice(1)) : null;
        if (target) target.scrollIntoView?.();
        else window.scrollTo?.(0, 0);
    }, [slug, hash]);

    useEffect(() => {
        if (page) setPageTitle(`${page.title} · CHIMERA docs`);
        return () => {
            setPageTitle("CHIMERA");
        };
    }, [page]);

    return (
        <div className="container-fluid chimera-docs">
            <div className="chimera-docs__layout">
                <aside className="chimera-docs__nav" aria-label="Documentation">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary chimera-docs__nav-toggle"
                        aria-expanded={navOpen}
                        aria-controls="chimera-docs-pages"
                        onClick={() => setNavOpen(!navOpen)}
                    >
                        <FontAwesomeIcon icon={faBars} /> Contents and search
                    </button>
                    <div
                        id="chimera-docs-pages"
                        className={`chimera-docs__pages ${navOpen ? "is-open" : ""}`}
                    >
                        <DocsNav
                            pages={pages}
                            current={page?.slug}
                            onPick={() => setNavOpen(false)}
                        />
                    </div>
                </aside>

                <article className="chimera-docs__article">
                    {page ? (
                        <>
                            <div className="chimera-docs__crumb">
                                {page.group}
                            </div>
                            <div className="chimera-doc" key={page.slug}>
                                {article}
                            </div>
                            {site && CURRENT_ONLY.includes(page.group) ? (
                                <p className="chimera-docs__edition">
                                    This page describes the current version.
                                    Parts of it are not in the public v1.0
                                    source; see{" "}
                                    <Link to="/docs/editions">
                                        Editions and source
                                    </Link>
                                    .
                                </p>
                            ) : null}
                            <nav
                                className="chimera-docs__pager"
                                aria-label="Previous and next page"
                            >
                                {prev ? (
                                    <Link to={`/docs/${prev.slug}`} rel="prev">
                                        <FontAwesomeIcon icon={faArrowLeft} />
                                        <span>{prev.title}</span>
                                    </Link>
                                ) : (
                                    <span />
                                )}
                                {next ? (
                                    <Link to={`/docs/${next.slug}`} rel="next">
                                        <span>{next.title}</span>
                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </Link>
                                ) : null}
                            </nav>
                        </>
                    ) : (
                        <div className="chimera-doc">
                            <h1>Page not found</h1>
                            <p>
                                There is no documentation page called “{slug}”.{" "}
                                <Link to="/docs">Go to the first page</Link>.
                            </p>
                        </div>
                    )}
                </article>

                {page && page.toc.length > 1 ? (
                    <Outline key={page.slug} toc={page.toc} />
                ) : null}
            </div>
        </div>
    );
}
