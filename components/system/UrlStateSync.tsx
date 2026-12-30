"use client";

import { useEffect, useRef } from "react";
import { getNodeById } from "@/lib/graph/selectors";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

export function UrlStateSync() {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const selectNode = useGraphStore((state) => state.selectNode);
  const setLocale = useLocaleStore((state) => state.setLocale);
  const initializedRef = useRef(false);
  const hadUrlParamRef = useRef(false);
  const initialNodeRef = useRef(selectedNodeId);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const applyUrlParams = () => {
      const params = new URLSearchParams(window.location.search);
      const nodeParam = params.get("node");
      const langParam = params.get("lang");

      if (langParam === "en" || langParam === "zh") {
        setLocale(langParam);
      }

      if (nodeParam && getNodeById(nodeParam)) {
        hadUrlParamRef.current = true;
        selectNode(nodeParam);
      }
    };

    applyUrlParams();
    initializedRef.current = true;

    window.addEventListener("popstate", applyUrlParams);
    return () => window.removeEventListener("popstate", applyUrlParams);
  }, [selectNode, setLocale]);

  useEffect(() => {
    if (typeof window === "undefined" || !initializedRef.current) {
      return;
    }

    if (!hadUrlParamRef.current && selectedNodeId === initialNodeRef.current) {
      return;
    }

    hadUrlParamRef.current = true;
    const url = new URL(window.location.href);
    if (selectedNodeId) {
      url.searchParams.set("node", selectedNodeId);
    } else {
      url.searchParams.delete("node");
    }

    const nextRelative = `${url.pathname}${url.search}${url.hash}`;
    const currentRelative = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextRelative !== currentRelative) {
      window.history.replaceState(null, "", nextRelative);
    }
  }, [selectedNodeId]);

  return null;
}
