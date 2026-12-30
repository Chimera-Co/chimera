import { parseBlocks, parseFrontMatter, slugify } from "./markdown.jsx";

/**
 * The documentation pages: every src/docs/content/NN-slug.md, bundled at build time.
 * The NN prefix orders the pages, the rest of the file name is the URL slug (/docs/slug), and the front matter
 * gives the sidebar title and group. Adding a page means adding a file; nothing here needs to change.
 */

const FILES = import.meta.glob("./content/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
});

// A page's readable text by section, for search: Markdown marks, code fences' names and pictures left out.
function plainSections(body, title) {
    const sections = [{ heading: null, text: "" }];
    let fenced = false;
    for (const line of body.split("\n")) {
        if (/^```/.test(line)) {
            fenced = !fenced;
            continue;
        }
        const heading = fenced ? null : /^#{1,4}\s+(.*)$/.exec(line);
        if (heading) {
            const text = heading[1].trim();
            if (text !== title)
                sections.push({
                    heading: {
                        text: text.replace(/`/g, ""),
                        id: slugify(text),
                    },
                    text: "",
                });
            continue;
        }
        if (/^\s*\|?\s*:?-{3,}/.test(line)) continue;
        const plain = line
            .replace(/^!\[([^\]]+)\]\([^)]*\)/, "$1")
            .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
            .replace(/^\s*(>|[-*]|\d+\.)\s+/, "")
            .replace(/\[!\w+\]/g, "")
            .replace(/\*\*|`/g, "")
            .replace(/^\||\|$/g, "")
            .replace(/\s*\|\s*/g, " · ")
            .trim();
        if (plain) sections[sections.length - 1].text += ` ${plain}`;
    }
    return sections;
}

const around = (text, at, length) => {
    const from = Math.max(0, at - 45);
    const start = from ? text.indexOf(" ", from) + 1 : 0;
    const end = Math.min(text.length, at + length + 75);
    return `${start ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
};

/** Pages that contain the words: title matches first, then headings, then text, each with where it was found. */
export function searchPages(pages, query, limit = 20) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const found = [];
    for (const page of pages) {
        if (page.title.toLowerCase().includes(q)) {
            found.push({ page, rank: 0, heading: null, snippet: page.summary });
            continue;
        }
        const inHeading = page.sections.find((s) =>
            s.heading?.text.toLowerCase().includes(q),
        );
        if (inHeading) {
            found.push({
                page,
                rank: 1,
                heading: inHeading.heading,
                snippet: inHeading.heading.text,
            });
            continue;
        }
        const section = page.sections.find((s) =>
            s.text.toLowerCase().includes(q),
        );
        if (section)
            found.push({
                page,
                rank: 2,
                heading: section.heading,
                snippet: around(
                    section.text.trim(),
                    section.text.trim().toLowerCase().indexOf(q),
                    q.length,
                ),
            });
    }
    return found.sort((a, b) => a.rank - b.rank).slice(0, limit);
}

export function buildPages(files) {
    return Object.entries(files)
        .map(([path, source]) => {
            const name = path.split("/").pop().replace(/\.md$/, "");
            const { meta, body } = parseFrontMatter(source);
            const blocks = parseBlocks(body);
            const h1 = blocks.find(
                (b) => b.type === "heading" && b.level === 1,
            );
            return {
                order: name,
                slug: name.replace(/^\d+-/, ""),
                title: meta.title || h1?.text || name,
                group: meta.group || "Documentation",
                summary: meta.summary || "",
                blocks,
                toc: blocks.filter(
                    (b) => b.type === "heading" && b.level === 2,
                ),
                text: body.toLowerCase(),
                sections: plainSections(body, h1?.text || ""),
            };
        })
        .sort((a, b) => a.order.localeCompare(b.order));
}

export function groupPages(pages) {
    const groups = [];
    for (const page of pages) {
        let group = groups.find((g) => g.title === page.group);
        if (!group) {
            group = { title: page.group, pages: [] };
            groups.push(group);
        }
        group.pages.push(page);
    }
    return groups;
}

export const PAGES = buildPages(FILES);
