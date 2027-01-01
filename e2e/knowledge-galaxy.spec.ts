import { expect, test } from "@playwright/test";

test("renders structured 7-layer AI skill-tree roadmap and opens slide-over reading drawer", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('[data-design="skill-tree-roadmap"]')).toBeVisible();
  await expect(page.getByText("AI Knowledge Atlas")).toBeVisible();
  await expect(page.getByText("Complete AI Engineering Architecture")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  // Click RAG concept card on the swimlane roadmap
  const ragCard = page.getByTestId("concept-card-rag");
  await ragCard.scrollIntoViewIfNeeded();
  await ragCard.click();

  const inspector = page.getByTestId("node-inspector");
  await expect(inspector).toBeVisible();
  await expect(inspector.getByRole("heading", { name: "RAG" })).toBeVisible();
  await expect(inspector.getByText("Retrieval-augmented generation grounds model outputs")).toBeVisible();

  // Bezier dependency SVG overlay renders directional curves when a card is active
  await expect(page.getByTestId("bezier-connections-svg")).toBeVisible();
  expect(await page.getByTestId("bezier-connections-svg").locator("path").count()).toBeGreaterThan(2);

  // Close reading drawer with Escape
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("node-inspector")).toHaveCount(0);
});

test("switches career learning tracks with sequential phases and bezier flow", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("track-pill-rag-app").click();
  await expect(page.getByRole("heading", { name: "LLM Application & Production RAG Roadmap" })).toBeVisible();
  await expect(page.getByText("Phase 1 · Prompt & Schema Contracts")).toBeVisible();
  await expect(page.getByText("Phase 3 · Parsing, Routing & Core RAG Pipeline")).toBeVisible();
  await expect(page.getByTestId("bezier-connections-svg")).toBeVisible();

  // Quick check-off updates track progress immediately
  await page.getByRole("button", { name: "Toggle mastered status for Prompt Engineering" }).click();
  await expect(page.getByText(/1 of \d+ steps completed/)).toBeVisible();
});

test("toggles seamlessly between light and dark themes", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("switches between Roadmap canvas, Directory view, and Curated Library view", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Directory" }).click();
  await expect(page.getByTestId("atlas-directory-view")).toBeVisible();

  await page.getByTestId("mode-library-button").click();
  await expect(page.getByTestId("resource-library-view")).toBeVisible();
  await expect(page.getByTestId("library-tab-paper")).toContainText(/1[1-9]\d/);
  await expect(page.getByTestId("library-tab-blog")).toContainText(/1[0-9]\d/);
  await expect(page.getByTestId("library-tab-course")).toContainText(/[5-9]\d/);

  await page.getByRole("button", { name: "Roadmap" }).click();
  await expect(page.getByTestId("resource-library-view")).toHaveCount(0);
});

test("supports full Chinese interface, bilingual concept subtitles, and localized featured readings", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "中文" }).click();
  await expect(page.getByText("AI 知识图谱路线")).toBeVisible();
  await expect(page.getByTestId("track-pill-all")).toHaveText("全景架构 · 140");
  await expect(page.getByRole("heading", { name: "AI 技术栈全景路线图" })).toBeVisible();

  await page.getByPlaceholder("搜索概念、框架、论文、课程...").fill("MCP");
  await page.getByLabel("搜索结果").getByRole("option", { name: "模型上下文协议 (MCP)" }).click();

  const inspector = page.getByTestId("node-inspector");
  await expect(inspector.getByRole("heading", { name: "模型上下文协议 (MCP)" })).toBeVisible();
  await expect(inspector.getByText("底层机制拆解")).toBeVisible();
  await expect(inspector.getByText("工程选型与路线权衡")).toBeVisible();
  await expect(inspector.getByText("生产踩坑与常见误区")).toBeVisible();

  await inspector.getByRole("tab", { name: "精选长文" }).click();
  await expect(inspector.getByRole("link", { name: "Model Context Protocol Official Specification" })).toBeVisible();
});

test("keeps hallucination resources aligned with evaluation", async ({ page }) => {
  await page.goto("/?node=hallucination");

  const inspector = page.getByTestId("node-inspector");
  await expect(inspector.getByRole("heading", { name: "Hallucination" })).toBeVisible();
  await expect(inspector.getByText("OpenAI Evals")).toBeVisible();
  await expect(inspector.getByText("DeepEval Documentation")).toBeVisible();
  await expect(inspector.getByText("PyTorch Tutorials")).toHaveCount(0);
});

test("stays clean without horizontal overflow across 861px side-pane and 390px mobile viewports", async ({ page }) => {
  // 861x798 side-pane viewport
  await page.setViewportSize({ width: 861, height: 798 });
  await page.goto("/");

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(861);
  await page.getByTestId("track-pill-agent-arch").click();
  await expect(page.getByRole("heading", { name: "AI Agent, MCP & Context Engineering Roadmap" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(861);

  // 390x844 mobile viewport
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.getByTestId("concept-card-machine-learning").click();
  await expect(page.getByTestId("node-inspector").getByRole("heading", { name: "Machine Learning" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("tolerates extension attributes injected before hydration", async ({ page }) => {
  await page.route("**/", async (route) => {
    const response = await route.fetch();
    const html = await response.text();

    await route.fulfill({
      response,
      body: html.replace("<html ", '<html trancy-version="7.8.7" '),
      headers: { ...response.headers(), "content-type": "text/html; charset=utf-8" },
    });
  });

  await page.goto("/");
  await expect(page.getByText("AI Knowledge Atlas")).toBeVisible();
  await expect(page.getByText(/A tree hydrated but some attributes/)).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveAttribute("trancy-version", "7.8.7");
});
