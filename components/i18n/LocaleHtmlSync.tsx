"use client";

import { useEffect } from "react";
import { useLocaleStore } from "@/stores/localeStore";

export function LocaleHtmlSync() {
  const locale = useLocaleStore((state) => state.locale);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  return null;
}

