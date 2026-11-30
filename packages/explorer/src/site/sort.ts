// Sortable tables in a full document. A click on a column header cycles:
// ascending, descending, and back to the order of the document.

export type SortDir = "ascending" | "descending" | "none";

/** The next state of a column header after a click. */
export function nextDir(dir: SortDir): SortDir {
  return dir === "none" ? "ascending" : dir === "ascending" ? "descending" : "none";
}

/**
 * The row order for the values of one column. A column with repeated values,
 * such as a level or a kind, groups rows in the order in which each value
 * first appears. A column of unique values sorts by text, with numbers in
 * numeric order. Equal values keep the order of the document.
 */
export function sortedIndexes(values: string[], dir: SortDir): number[] {
  const indexes = values.map((_, i) => i);
  if (dir === "none") return indexes;
  const first = new Map<string, number>();
  values.forEach((v, i) => {
    if (!first.has(v)) first.set(v, i);
  });
  const grouped = first.size < values.length;
  const compare = (a: number, b: number) => {
    const va = values[a] ?? "";
    const vb = values[b] ?? "";
    return grouped
      ? (first.get(va) ?? 0) - (first.get(vb) ?? 0)
      : va.localeCompare(vb, "en", { numeric: true, sensitivity: "base" });
  };
  const sign = dir === "ascending" ? 1 : -1;
  return indexes.sort((a, b) => sign * compare(a, b) || a - b);
}

/** Makes every table with a header row in `root` sortable by column. */
export function makeSortable(root: HTMLElement): void {
  for (const table of root.querySelectorAll("table")) {
    const body = table.tBodies[0];
    const headers = table.tHead?.rows[0]?.cells;
    if (!body || !headers || body.rows.length < 2) continue;
    const rows = Array.from(body.rows);
    const cells = Array.from(headers);
    cells.forEach((th, column) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sort";
      button.append(...Array.from(th.childNodes));
      th.append(button);
      th.setAttribute("aria-sort", "none");
      button.addEventListener("click", () => {
        const dir = nextDir((th.getAttribute("aria-sort") as SortDir) ?? "none");
        for (const other of cells) other.setAttribute("aria-sort", "none");
        th.setAttribute("aria-sort", dir);
        const values = rows.map((r) => r.cells[column]?.textContent?.trim() ?? "");
        body.append(...sortedIndexes(values, dir).map((i) => rows[i] as HTMLTableRowElement));
      });
    });
  }
}
