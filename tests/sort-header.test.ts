import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SortHeader } from "@/components/staff/SortHeader";

function renderHeaders(currentSort: string, currentDir: "asc" | "desc") {
  const sortProps = {
    basePath: "/loans",
    currentSort,
    currentDir,
    otherParams: { status: "active", q: "example item" },
  };

  return renderToStaticMarkup(
    createElement(
      "table",
      null,
      createElement(
        "thead",
        null,
        createElement(
          "tr",
          null,
          createElement(SortHeader, { ...sortProps, label: "Borrower", col: "borrower" }),
          createElement(SortHeader, { ...sortProps, label: "Collector", col: "collector" }),
        ),
      ),
    ),
  );
}

describe("SortHeader", () => {
  it.each([
    ["borrower", "asc", "ascending", "Borrower"],
    ["collector", "desc", "descending", "Collector"],
  ] as const)("exposes the current %s %s direction on just that column", (column, direction, order, label) => {
    const html = renderHeaders(column, direction);

    expect(html.match(/aria-sort="[^"]+"/g)).toEqual([`aria-sort="${order}"`]);
    expect(html).toMatch(new RegExp(`<th[^>]*aria-sort="${order}"[^>]*><a[^>]*>${label}<span[^>]* aria-hidden="true"`));
  });

  it("omits the sort state when the current ordering has no displayed column", () => {
    expect(renderHeaders("created", "desc")).not.toContain("aria-sort");
  });

  it("keeps the links' next direction and existing filters", () => {
    const html = renderHeaders("borrower", "asc");

    expect(html).toContain('href="/loans?status=active&amp;q=example+item&amp;sort=borrower&amp;dir=desc"');
    expect(html).toContain('href="/loans?status=active&amp;q=example+item&amp;sort=collector&amp;dir=asc"');
    expect(renderHeaders("borrower", "desc")).toContain(
      'href="/loans?status=active&amp;q=example+item&amp;sort=borrower&amp;dir=asc"',
    );
  });
});
