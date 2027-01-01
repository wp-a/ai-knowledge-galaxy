import { nodes } from "@/content/ai-knowledge.nodes";
import type { LearningResource, ResourceType } from "@/lib/graph/schema";
import { getStageForCluster } from "@/lib/graph/tracks";

export type LibraryCategory = "all" | "paper" | "blog" | "course" | "docs";
export type ConcreteLibraryCategory = Exclude<LibraryCategory, "all">;

export type LibraryResourceItem = {
  resource: LearningResource;
  category: ConcreteLibraryCategory;
  nodeIds: string[];
  clusters: string[];
  stageIds: string[];
};

export function classifyResourceCategory(type: ResourceType): ConcreteLibraryCategory {
  if (type === "paper") return "paper";
  if (type === "technical_blog" || type === "visual_blog" || type === "newsletter") return "blog";
  if (type === "official_course" || type === "video" || type === "book") return "course";
  return "docs";
}

function normalizeUrlKey(url: string) {
  return url.trim().replace(/\/+$/, "").toLowerCase();
}

let cachedCatalog: LibraryResourceItem[] | null = null;

export function getLibraryCatalog(): LibraryResourceItem[] {
  if (cachedCatalog) return cachedCatalog;

  const byUrl = new Map<string, LibraryResourceItem>();

  for (const node of nodes) {
    const stageId = getStageForCluster(node.cluster).id;

    for (const resource of node.resources) {
      const key = normalizeUrlKey(resource.url);
      const existing = byUrl.get(key);

      if (!existing) {
        byUrl.set(key, {
          resource,
          category: classifyResourceCategory(resource.type),
          nodeIds: [node.id],
          clusters: [node.cluster],
          stageIds: [stageId],
        });
      } else {
        if (!existing.nodeIds.includes(node.id)) existing.nodeIds.push(node.id);
        if (!existing.clusters.includes(node.cluster)) existing.clusters.push(node.cluster);
        if (!existing.stageIds.includes(stageId)) existing.stageIds.push(stageId);

        // Prefer richer metadata (featured, year/authors/venue, higher quality score)
        const currentScore =
          (existing.resource.featured ? 4 : 0) +
          (existing.resource.year ? 2 : 0) +
          (existing.resource.authors ? 2 : 0) +
          (existing.resource.whyZh ? 2 : 0) +
          existing.resource.qualityScore;
        const candidateScore =
          (resource.featured ? 4 : 0) +
          (resource.year ? 2 : 0) +
          (resource.authors ? 2 : 0) +
          (resource.whyZh ? 2 : 0) +
          resource.qualityScore;

        if (candidateScore > currentScore) {
          existing.resource = {
            ...existing.resource,
            ...resource,
            featured: Boolean(existing.resource.featured || resource.featured),
          };
        } else if (resource.featured && !existing.resource.featured) {
          existing.resource = {
            ...existing.resource,
            featured: true,
            editorialNote: existing.resource.editorialNote ?? resource.editorialNote,
            editorialNoteZh: existing.resource.editorialNoteZh ?? resource.editorialNoteZh,
          };
        }
      }
    }
  }

  cachedCatalog = Array.from(byUrl.values()).sort((a, b) => {
    const featuredDiff = Number(Boolean(b.resource.featured)) - Number(Boolean(a.resource.featured));
    if (featuredDiff !== 0) return featuredDiff;
    const scoreDiff = b.resource.qualityScore - a.resource.qualityScore;
    if (scoreDiff !== 0) return scoreDiff;
    const yearDiff = (b.resource.year ?? 0) - (a.resource.year ?? 0);
    if (yearDiff !== 0) return yearDiff;
    return a.resource.title.localeCompare(b.resource.title);
  });

  return cachedCatalog;
}

export function getLibraryStats() {
  const catalog = getLibraryCatalog();
  const counts = {
    total: catalog.length,
    paper: 0,
    blog: 0,
    course: 0,
    docs: 0,
    featured: 0,
  };

  for (const item of catalog) {
    counts[item.category] += 1;
    if (item.resource.featured) counts.featured += 1;
  }

  return counts;
}
