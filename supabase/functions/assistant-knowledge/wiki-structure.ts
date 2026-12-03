interface WikiNode {
  page_id: string; title: string; url: string | null; parent_page_id: string | null;
  kind: string; depth: number; position: number; module: string | null;
}
interface ExistingSource {
  id: string; status: string; audience: string; module: string | null;
  chunk_count: number; synced_edited_time: string | null;
}
/** Batch upserts must preserve every existing review decision and content checkpoint. */
export function prepareWikiRow(node: WikiNode, edited: string | null, existing: ExistingSource | undefined, newId: string) {
  return {
    row: { id: existing?.id ?? newId, page_id: node.page_id, provider: "wiki", title: node.title, url: node.url,
      parent_page_id: node.parent_page_id, kind: node.kind, depth: node.depth, position: node.position,
      notion_last_edited: edited, removed_at: null, status: existing?.status ?? "approved",
      audience: existing?.audience ?? "clientes", module: existing ? existing.module : node.module },
    checkpoint: { id: existing?.id ?? newId, status: existing?.status ?? "approved",
      chunk_count: existing?.chunk_count ?? 0, synced_edited_time: existing?.synced_edited_time ?? null },
  };
}