import { describe, expect, it } from "vitest";
import { prepareWikiRow } from "../../supabase/functions/assistant-knowledge/wiki-structure";
const node = { page_id: "wiki:x", title: "Horário", url: null, parent_page_id: null, kind: "page", depth: 1, position: 1, module: "talent" };
describe("Wiki incremental batch structure", () => {
  it("keeps excluded sources excluded and preserves their audience and module", () => {
    const result = prepareWikiRow(node, "2026-12-03", { id: "old", status: "excluded", audience: "admin", module: null, chunk_count: 2, synced_edited_time: "2026-11-30" }, "new");
    expect(result.row.status).toBe("excluded");
    expect(result.row.audience).toBe("admin");
    expect(result.row.module).toBeNull();
    expect(result.checkpoint.synced_edited_time).toBe("2026-11-30");
    expect(result.checkpoint.chunk_count).toBe(2);
  });
  it("new accessible documents start approved for clients", () => {
    const result = prepareWikiRow(node, null, undefined, "new");
    expect(result.row.status).toBe("approved");
    expect(result.row.audience).toBe("clientes");
    expect(result.row.module).toBe("talent");
  });
  it("does not overwrite stored chunks or their synchronization time during an inventory update", () => {
    const row = prepareWikiRow(node, "2026-12-03", undefined, "new").row;
    expect(row).not.toHaveProperty("chunk_count");
    expect(row).not.toHaveProperty("synced_edited_time");
  });
});