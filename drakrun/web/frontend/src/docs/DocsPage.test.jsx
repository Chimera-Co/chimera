import { beforeEach, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import DocsPage from "./DocsPage.jsx";
import { DIAGRAMS } from "./diagrams.jsx";
import { IMAGES } from "./images.js";
import { PAGES, buildPages, searchPages } from "./pages.js";

const at = (path) =>
    render(
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route path="/docs" element={<DocsPage />} />
                <Route path="/docs/:slug" element={<DocsPage />} />
            </Routes>
        </MemoryRouter>,
    );

// jsdom has no scrolling; the page scrolls to the top or to the #anchor on navigation.
beforeEach(() => {
    window.scrollTo = vi.fn();
});

// Every block of every page, including those nested in quotes.
function* allBlocks(blocks) {
    for (const block of blocks) {
        yield block;
        if (block.type === "quote") yield* allBlocks(block.blocks);
    }
}

it("orders pages by file prefix and takes the slug and title from the file", () => {
    const pages = buildPages({
        "./content/02-second.md": "# Second page\n",
        "./content/01-first.md":
            "---\ntitle: First\ngroup: Start\n---\n# Ignored\n",
    });
    expect(pages.map((p) => [p.slug, p.title, p.group])).toEqual([
        ["first", "First", "Start"],
        ["second", "Second page", "Documentation"],
    ]);
});

it("bundles the documentation with a title, a group and a unique slug per page", () => {
    expect(PAGES.length).toBeGreaterThanOrEqual(10);
    const slugs = PAGES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const page of PAGES) {
        expect(page.title, page.slug).toBeTruthy();
        expect(page.group, page.slug).not.toBe("Documentation");
        expect(page.summary, page.slug).toBeTruthy();
        expect(page.blocks[0], page.slug).toMatchObject({
            type: "heading",
            level: 1,
        });
    }
});

it("links only to pages, sections, diagrams and pictures that exist", () => {
    const slugs = new Set(PAGES.map((p) => p.slug));
    for (const page of PAGES) {
        for (const [, target] of page.text.matchAll(
            /\]\(([a-z0-9-]+)\.md[#)]/g,
        ))
            expect(slugs.has(target), `${page.slug} -> ${target}.md`).toBe(
                true,
            );
        for (const [, target, anchor] of page.text.matchAll(
            /\]\(([a-z0-9-]+)\.md#([\w-]+)\)/g,
        ))
            expect(
                PAGES.find((p) => p.slug === target).blocks.some(
                    (b) => b.id === anchor,
                ),
                `${page.slug} -> ${target}.md#${anchor}`,
            ).toBe(true);
        for (const block of allBlocks(page.blocks))
            if (block.type === "picture")
                expect(
                    IMAGES[block.name],
                    `${page.slug}: ${block.name}`,
                ).toBeDefined();
            else if (block.type === "diagram")
                expect(
                    DIAGRAMS[block.name],
                    `${page.slug}: ${block.name}`,
                ).toBeDefined();
    }
});

it("opens the first page at /docs with the page list and the outline", () => {
    at("/docs");
    expect(
        screen.getByRole("heading", {
            level: 1,
            name: "CHIMERA documentation",
        }),
    ).toBeInTheDocument();
    const nav = screen.getByRole("complementary", { name: "Documentation" });
    expect(within(nav).getByRole("link", { name: "Overview" })).toHaveClass(
        "active",
    );
    // only the group being read is open; the others open on a click
    expect(
        within(nav).queryByRole("link", { name: "VMI, Xen and DRAKVUF" }),
    ).toBeNull();
    fireEvent.click(within(nav).getByRole("button", { name: "Concepts" }));
    expect(
        within(nav).getByRole("link", { name: "VMI, Xen and DRAKVUF" }),
    ).toHaveAttribute("href", "/docs/concepts-vmi");
    expect(
        screen.getByRole("navigation", { name: "On this page" }),
    ).toBeInTheDocument();
});

it("renders a page by slug with its diagram and previous/next links", () => {
    at("/docs/architecture");
    expect(
        screen.getByRole("heading", { level: 1, name: "Architecture" }),
    ).toBeInTheDocument();
    expect(
        screen.getByRole("img", { name: /CHIMERA components/ }),
    ).toBeInTheDocument();
    const pager = screen.getByRole("navigation", {
        name: "Previous and next page",
    });
    expect(
        within(pager).getByRole("link", { name: /Life of an analysis/ }),
    ).toHaveAttribute("href", "/docs/analysis-lifecycle");
});

it("says so for an unknown page", () => {
    at("/docs/no-such-page");
    expect(
        screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
    expect(
        screen.getByRole("link", { name: "Go to the first page" }),
    ).toHaveAttribute("href", "/docs");
});

it("searches titles, headings and text, and says where the words are", () => {
    at("/docs");
    const nav = screen.getByRole("complementary", { name: "Documentation" });
    fireEvent.change(within(nav).getByRole("searchbox"), {
        target: { value: "link-local" },
    });
    const links = within(nav).getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    expect(nav.querySelector("mark")).toHaveTextContent(/link-local/i);
    fireEvent.change(within(nav).getByRole("searchbox"), {
        target: { value: "zzzz-not-there" },
    });
    expect(within(nav).getByText(/No page mentions/)).toBeInTheDocument();
});

it("ranks a title match above a match in the text and links to the section", () => {
    const pages = buildPages({
        "./content/01-a.md": "# Alpha\n\n## Rules\n\nAbout **beta** here.\n",
        "./content/02-b.md": "# Beta\n\nText.\n",
    });
    expect(
        searchPages(pages, "beta").map((r) => [r.page.slug, r.heading?.id]),
    ).toEqual([
        ["b", undefined],
        ["a", "rules"],
    ]);
});

it("section links stay on the page, so they also work with hash addresses", () => {
    at("/docs/architecture");
    const outline = screen.getByRole("navigation", { name: "On this page" });
    for (const a of within(outline).getAllByRole("link"))
        expect(a.getAttribute("href")).toMatch(/^\/docs\/architecture#/);
});

it("puts the cursor in the search box on /", () => {
    at("/docs");
    fireEvent.keyDown(document.body, { key: "/" });
    expect(screen.getByRole("searchbox")).toHaveFocus();
});
