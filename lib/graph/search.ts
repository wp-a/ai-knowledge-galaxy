import Fuse from "fuse.js";
import { nodes } from "@/content/ai-knowledge.nodes";
import { localizedAliases, localizedCluster, localizedNode, localizedResource } from "@/lib/i18n/knowledge";
import type { Locale } from "@/lib/i18n/types";

export type SearchResult = {
  nodeId: string;
  title: string;
  subtitle: string;
  kind: "node" | "resource";
  resourceId?: string;
  score: number;
};

type SearchDocument = {
  nodeId: string;
  title: string;
  subtitle: string;
  kind: "node" | "resource";
  resourceId?: string;
  aliasList: string[];
  aliases: string;
  summary: string;
  cluster: string;
};

const fuseByLocale = new Map<Locale, Fuse<SearchDocument>>();

function buildDocuments(locale: Locale): SearchDocument[] {
  return nodes.flatMap((node) => {
    const localized = localizedNode(node, locale);
    const aliasList = localizedAliases(node, locale);
    const aliases = aliasList.join(" ");

    return [
      {
        nodeId: node.id,
        title: localized.title,
        subtitle: localized.cluster,
        kind: "node" as const,
        aliasList,
        aliases,
        summary: localized.summary,
        cluster: localized.cluster,
      },
      ...node.resources.map((resource) => {
        const localizedResourceItem = localizedResource(resource, locale, localized.title);

        return {
          nodeId: node.id,
          title: localizedResourceItem.title,
          subtitle: `${localized.title} - ${resource.venue ?? localizedResourceItem.source}${resource.year ? ` (${resource.year})` : ""}`,
          kind: "resource" as const,
          resourceId: resource.id,
          aliasList,
          aliases: `${aliases} ${resource.authors ?? ""} ${resource.venue ?? ""} ${resource.year ?? ""}`,
          summary: `${localizedResourceItem.why} ${localized.summary}`,
          cluster: localizedCluster(node.cluster, locale),
        };
      }),
    ];
  });
}

function getFuse(locale: Locale) {
  const cached = fuseByLocale.get(locale);
  if (cached) {
    return cached;
  }

  const fuse = new Fuse(buildDocuments(locale), {
    includeScore: true,
    threshold: 0.35,
    keys: [
      { name: "title", weight: 0.5 },
      { name: "aliases", weight: 0.25 },
      { name: "cluster", weight: 0.15 },
      { name: "summary", weight: 0.1 },
    ],
  });

  fuseByLocale.set(locale, fuse);
  return fuse;
}

export function searchKnowledge(query: string, locale: Locale = "en"): SearchResult[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return nodes
      .filter((node) => node.difficulty === "core")
      .slice(0, 8)
      .map((node, index) => {
        const localized = localizedNode(node, locale);

        return {
          nodeId: node.id,
          title: localized.title,
          subtitle: localized.cluster,
          kind: "node",
          score: index,
        };
      });
  }

  const normalizedQuery = trimmed.toLowerCase().replace(/\s+/g, "");

  return getFuse(locale)
    .search(trimmed)
    .sort((left, right) => {
      const leftTitle = left.item.title.toLowerCase().replace(/\s+/g, "");
      const rightTitle = right.item.title.toLowerCase().replace(/\s+/g, "");
      const leftExactAlias = left.item.aliasList.some((alias) => alias.toLowerCase().replace(/\s+/g, "") === normalizedQuery);
      const rightExactAlias = right.item.aliasList.some((alias) => alias.toLowerCase().replace(/\s+/g, "") === normalizedQuery);

      if (leftExactAlias !== rightExactAlias) {
        return leftExactAlias ? -1 : 1;
      }
      if ((leftTitle === normalizedQuery) !== (rightTitle === normalizedQuery)) {
        return leftTitle === normalizedQuery ? -1 : 1;
      }
      if (left.item.kind !== right.item.kind) {
        return left.item.kind === "node" ? -1 : 1;
      }
      return (left.score ?? 1) - (right.score ?? 1);
    })
    .map(({ item, score = 1 }) => ({
      nodeId: item.nodeId,
      title: item.title,
      subtitle: item.subtitle,
      kind: item.kind,
      resourceId: "resourceId" in item ? item.resourceId : undefined,
      score,
    }));
}
