import { expect, test, type Page } from "@playwright/test";
import { PNG } from "pngjs";

function changedPixels(before: PNG, after: PNG) {
  let changed = 0;

  for (let y = 0; y < before.height; y += 6) {
    for (let x = 0; x < before.width; x += 6) {
      const index = (before.width * y + x) * 4;
      const difference =
        Math.abs(before.data[index] - after.data[index]) +
        Math.abs(before.data[index + 1] - after.data[index + 1]) +
        Math.abs(before.data[index + 2] - after.data[index + 2]);

      if (difference > 30) {
        changed += 1;
      }
    }
  }

  return changed;
}

async function expectCanvasReady(page: Page, minWidth = 900, minHeight = 500) {
  const canvas = page.locator("canvas").first();
  await expect(canvas).toBeVisible();

  await page.waitForFunction(([expectedWidth, expectedHeight]) => {
    const activeCanvas = document.querySelector("canvas");

    if (!activeCanvas) {
      return false;
    }

    const bounds = activeCanvas.getBoundingClientRect();

    return bounds.width > expectedWidth && bounds.height > expectedHeight;
  }, [minWidth, minHeight]);

  const box = await canvas.boundingBox();
  expect(box?.width).toBeGreaterThan(minWidth);
  expect(box?.height).toBeGreaterThan(minHeight);

  const screenshot = await canvas.screenshot();
  const png = PNG.sync.read(screenshot);
  let renderedPixels = 0;

  for (let y = 0; y < png.height; y += 4) {
    for (let x = 0; x < png.width; x += 4) {
      const index = (png.width * y + x) * 4;
      const red = png.data[index];
      const green = png.data[index + 1];
      const blue = png.data[index + 2];
      const alpha = png.data[index + 3];
      const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
      const chroma = Math.max(red, green, blue) - Math.min(red, green, blue);

      if (alpha > 0 && (luminance > 45 || chroma > 35)) {
        renderedPixels += 1;
      }
    }
  }

  expect(renderedPixels).toBeGreaterThan(100);

  return canvas;
}

async function selectSearchResult(page: Page, placeholder: string, query: string, name: string | RegExp, resultsLabel = "Search results") {
  await page.getByPlaceholder(placeholder).fill(query);
  await page.locator(`[aria-label="${resultsLabel}"]`).getByRole("option", { name }).first().click();
}

async function clickImmersiveButton(page: Page, name: string) {
  const headerButton = page.getByTestId("cockpit-header").getByRole("button", { name });

  if (await headerButton.isVisible()) {
    await headerButton.click();
    return;
  }

  await page.getByTestId("control-dock").getByRole("button", { name }).click();
}

async function expectImmersiveButtonVisible(page: Page, name: string) {
  const headerButton = page.getByTestId("cockpit-header").getByRole("button", { name });

  if (await headerButton.isVisible()) {
    await expect(headerButton).toBeVisible();
    return;
  }

  await expect(page.getByTestId("control-dock").getByRole("button", { name })).toBeVisible();
}

async function exitImmersiveMode(page: Page) {
  await clickImmersiveButton(page, "Exit immersive mode");
}

test("loads 3d knowledge universe and selects a searched node", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("AI Knowledge Galaxy")).toBeVisible();
  await expect(page.getByTestId("knowledge-scene")).toBeVisible();

  await expectCanvasReady(page);
  await expect(page.getByTestId("immersive-brief")).toBeVisible();
  await expect(page.getByTestId("constellation-hotspot").first()).toBeVisible();

  await selectSearchResult(page, "Search concepts, tools, courses", "rag", /^RAG$/);
  await expect(page.getByTestId("immersive-brief").getByRole("heading", { name: "RAG" })).toBeVisible();

  await exitImmersiveMode(page);
  const inspector = page.locator('[data-testid="node-inspector"]:visible').first();
  await expect(inspector.getByRole("heading", { name: "RAG" })).toBeVisible();
  await expect(inspector.getByText("Retrieval-augmented generation grounds model outputs")).toBeVisible();
  await expect(inspector.getByRole("heading", { name: "Resources" })).toBeVisible();
  await expect(inspector.getByText(/Quality 9\./)).toHaveCount(0);
  await expect(inspector.getByText(/Tier [SA]/)).toHaveCount(0);
  await expect(inspector.getByText(/Reviewed 2026-06-29/)).toHaveCount(0);
});

test("uses a bounded mobile observatory sheet with three learning views", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const sheet = page.getByTestId("immersive-brief");
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: "Open learning details" }).click();

  await expect(sheet.getByRole("tab", { name: "Overview" })).toBeVisible();
  await expect(sheet.getByRole("tab", { name: "Featured reading" })).toBeVisible();
  await expect(sheet.getByRole("tab", { name: "Learning path" })).toBeVisible();

  const details = sheet.getByTestId("mobile-learning-details");
  const scrollState = await details.evaluate((element) => {
    element.scrollTop = 120;
    return {
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
      scrollTop: element.scrollTop,
      overflowY: getComputedStyle(element).overflowY,
    };
  });
  expect(scrollState.scrollHeight).toBeGreaterThan(scrollState.clientHeight);
  expect(scrollState.overflowY).toBe("auto");
  expect(scrollState.scrollTop).toBeGreaterThan(0);

  await sheet.getByRole("tab", { name: "Featured reading" }).click();
  await expect(sheet.getByRole("link", { name: "LlamaIndex RAG Guide" })).toBeVisible();

  await page.getByPlaceholder("Search concepts, tools, courses").fill("Supervised Learning");
  await page.getByLabel("Search results").getByRole("option", { name: "Supervised Learning", exact: true }).click();
  await sheet.getByRole("button", { name: "Open learning details" }).click();
  await sheet.getByRole("tab", { name: "Featured reading" }).click();
  await expect(sheet.getByTestId("featured-reading-empty")).toBeVisible();

  await page.getByPlaceholder("Search concepts, tools, courses").fill("OPD");
  await page.getByLabel("Search results").getByRole("option", { name: "On-Policy Distillation", exact: true }).click();
  await expect(sheet.getByRole("heading", { name: "On-Policy Distillation" })).toBeVisible();

  const box = await sheet.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(8);
  expect(box!.x + box!.width).toBeLessThanOrEqual(382);
  expect(box!.height).toBeLessThanOrEqual(574);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("minimap and controls are present", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByTestId("control-dock")).toBeVisible();
  await expect(page.getByText("Relation")).toBeHidden();
  await expect(page.getByText("Map")).toBeHidden();

  await page.getByLabel("Toggle minimap").click();
  await expect(page.getByText("Map")).toBeVisible();

  const mapBox = await page.getByTestId("mini-map").boundingBox();
  const dockBox = await page.getByTestId("control-dock").boundingBox();
  expect(mapBox).not.toBeNull();
  expect(dockBox).not.toBeNull();
  expect(mapBox!.y + mapBox!.height).toBeLessThanOrEqual(dockBox!.y - 8);

  const circleCount = await page.getByTestId("mini-map").locator("svg circle").count();
  expect(circleCount).toBeGreaterThan(100);
  const firstVisibleCircleBox = await page.getByTestId("mini-map").locator("svg g[role='button']").first().boundingBox();
  expect(firstVisibleCircleBox?.width ?? 0).toBeGreaterThan(0);

  await page.getByLabel("Toggle minimap").click();
  await expect(page.getByText("Map")).toBeHidden();

  await exitImmersiveMode(page);
  await expect(page.getByText("Relation")).toBeVisible();
});

test("keeps hallucination resources aligned with evaluation", async ({ page }) => {
  await page.goto("/");
  await exitImmersiveMode(page);

  await selectSearchResult(page, "Search concepts, tools, courses", "hallucination", "Hallucination");

  const inspector = page.locator('[data-testid="node-inspector"]:visible').first();
  await expect(inspector.getByRole("heading", { name: "Hallucination" })).toBeVisible();
  await expect(inspector.getByText("OpenAI Evals")).toBeVisible();
  await expect(inspector.getByText("DeepEval Documentation")).toBeVisible();
  await expect(inspector.getByText("PyTorch Tutorials")).toHaveCount(0);
  await expect(inspector.getByRole("link", { name: "Report" }).first()).toBeVisible();
});

test("switches the interface and search into Chinese", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "中" }).click();

  await expect(page.getByText("AI 知识星系")).toBeVisible();
  await expect(page.getByPlaceholder("搜索概念、工具、课程")).toBeVisible();
  await expectImmersiveButtonVisible(page, "退出沉浸模式");

  await clickImmersiveButton(page, "退出沉浸模式");
  const inspector = page.locator('[data-testid="node-inspector"]:visible').first();
  await expect(inspector.getByRole("heading", { name: "为什么重要" })).toBeVisible();
  await expect(inspector.getByRole("heading", { name: "学习资源" })).toBeVisible();

  await selectSearchResult(page, "搜索概念、工具、课程", "智能体", "AI 智能体", "搜索结果");

  await expect(inspector.getByRole("heading", { name: "AI 智能体" })).toBeVisible();
  await expect(inspector.getByText("会规划、调用工具并循环执行任务")).toBeVisible();
  await expect(inspector.getByText(/质量 9\./)).toHaveCount(0);
  await expect(inspector.getByText(/审核 2026-06-29/)).toHaveCount(0);
});

test("scrolls and collapses the desktop side panels", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 520 });
  await page.goto("/");
  await exitImmersiveMode(page);

  const rail = page.getByTestId("cluster-rail");
  const clusterScroll = page.getByTestId("cluster-scroll");
  await expect(rail).toBeVisible();

  const scrollState = await clusterScroll.evaluate((element) => {
    const style = window.getComputedStyle(element);

    return {
      clientHeight: element.clientHeight,
      overflowY: style.overflowY,
      scrollHeight: element.scrollHeight,
    };
  });

  expect(scrollState.overflowY).toMatch(/auto|scroll/);
  expect(scrollState.scrollHeight).toBeGreaterThan(scrollState.clientHeight);

  await clusterScroll.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect(rail.getByText("Research Reading")).toBeVisible();

  await page.getByLabel("Collapse clusters").click();
  await expect(page.getByText("AI Foundations")).toBeHidden();
  await page.getByLabel("Expand clusters").click();
  await expect(page.getByText("AI Foundations")).toBeVisible();

  await expect(page.locator('[data-testid="node-inspector"]:visible')).toHaveCount(1);
  await page.getByLabel("Collapse inspector").click();
  await expect(page.locator('[data-testid="node-inspector"]:visible')).toHaveCount(0);
  await page.getByLabel("Expand inspector").click();
  await expect(page.locator('[data-testid="node-inspector"]:visible')).toHaveCount(1);
});

test("focuses the scene and inspector when a cluster is selected", async ({ page }) => {
  await page.goto("/");
  await exitImmersiveMode(page);

  const rail = page.getByTestId("cluster-rail");
  const clusterScroll = page.getByTestId("cluster-scroll");
  await clusterScroll.evaluate((element) => {
    element.scrollTop = element.scrollHeight / 2;
  });

  const reinforcementLearning = rail.getByRole("button", { name: /Reinforcement Learning|强化学习/ });
  await reinforcementLearning.click();

  await expect(reinforcementLearning).toHaveAttribute("aria-pressed", "true");
  await expect(reinforcementLearning.getByText(/Focused|已聚焦/)).toBeVisible();

  const inspector = page.locator('[data-testid="node-inspector"]:visible').first();
  await expect(inspector.getByRole("heading", { name: "Reinforcement Learning" })).toBeVisible();

  await page.waitForTimeout(1600);
  await expect(page.getByTestId("selected-node-label")).toContainText("Reinforcement Learning");

  await rail.getByRole("button", { name: /All clusters/ }).click();
  await expect(reinforcementLearning).toHaveAttribute("aria-pressed", "false");
  await expect(reinforcementLearning.getByText(/Focused|已聚焦/)).toHaveCount(0);
  await expect(inspector.getByRole("heading", { name: "Select a knowledge point" })).toBeVisible();
});

test("toggles an immersive 3d exploration mode", async ({ page }) => {
  await page.goto("/");
  await expectCanvasReady(page);

  await expect(page.getByTestId("cluster-rail")).toBeHidden();
  await expect(page.locator('[data-testid="node-inspector"]:visible')).toHaveCount(0);
  await expect(page.getByTestId("immersive-brief")).toBeVisible();
  await expect(page.getByTestId("immersive-brief").getByRole("heading", { name: "RAG" })).toBeVisible();
  await expect(page.getByTestId("control-dock")).toBeVisible();
  await expectCanvasReady(page);

  const briefBox = await page.getByTestId("immersive-brief").boundingBox();
  const dockBox = await page.getByTestId("control-dock").boundingBox();
  expect(briefBox).not.toBeNull();
  expect(dockBox).not.toBeNull();
  expect(briefBox!.y + briefBox!.height).toBeLessThanOrEqual(dockBox!.y - 16);

  const exploreNext = page.getByTestId("immersive-brief").getByRole("button", { name: "Explore next" });
  const nextTitle = (await exploreNext.locator("strong").textContent())?.trim() ?? "";
  await exploreNext.click();
  await expect(page.getByTestId("immersive-brief").getByRole("heading", { name: nextTitle })).toBeVisible();

  await exitImmersiveMode(page);

  await expect(page.getByTestId("cluster-rail")).toBeVisible();
  await expect(page.locator('[data-testid="node-inspector"]:visible')).toHaveCount(1);

  await clickImmersiveButton(page, "Enter immersive mode");
  await expect(page.getByTestId("cluster-rail")).toBeHidden();
  await expect(page.getByTestId("immersive-brief")).toBeVisible();
});

test("renders the premium cockpit visual system", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('[data-design="knowledge-observatory"]')).toBeVisible();
  await expect(page.getByTestId("cockpit-header")).toBeVisible();
  await expect(page.getByTestId("scene-vignette")).toBeVisible();
  await expect(page.getByTestId("control-dock")).toBeVisible();
  await expect(page.getByTestId("immersive-brief")).toBeVisible();
  await expect(page.getByTestId("constellation-hotspot").first()).toBeVisible();
  await expect(page.getByTestId("constellation-hotspot")).toHaveCount(3);
  const headerBox = await page.getByTestId("cockpit-header").boundingBox();
  expect(headerBox).not.toBeNull();
  for (const box of await page.getByTestId("constellation-hotspot").all()) {
    const hotspotBox = await box.boundingBox();
    expect(hotspotBox).not.toBeNull();
    expect(hotspotBox!.y).toBeGreaterThanOrEqual(headerBox!.y + headerBox!.height + 8);
  }

  await exitImmersiveMode(page);
  const inspector = page.locator('[data-testid="node-inspector"]:visible').first();
  await expect(inspector.getByTestId("inspector-hero")).toBeVisible();

  const dockStyle = await page.getByTestId("control-dock").evaluate((element) => {
    const style = window.getComputedStyle(element);

    return {
      backdropFilter: style.backdropFilter,
      borderColor: style.borderColor,
    };
  });

  expect(dockStyle.backdropFilter).not.toBe("none");
  expect(dockStyle.borderColor).not.toBe("rgba(255, 255, 255, 0.1)");
});

test("keeps selected node focus inside the readable stage", async ({ page }) => {
  await page.goto("/");
  await expectCanvasReady(page);
  await exitImmersiveMode(page);

  await selectSearchResult(page, "Search concepts, tools, courses", "agent", "AI Agents");
  await page.waitForTimeout(3200);

  const labelBox = await page.getByTestId("selected-node-label").boundingBox();
  const railBox = await page.getByTestId("cluster-rail").boundingBox();
  const inspectorBox = await page.locator('[data-testid="node-inspector"]:visible').first().boundingBox();

  expect(labelBox).not.toBeNull();
  expect(railBox).not.toBeNull();
  expect(inspectorBox).not.toBeNull();

  const stageLeft = railBox!.x + railBox!.width;
  const stageRight = inspectorBox!.x;
  const labelCenter = labelBox!.x + labelBox!.width / 2;

  expect(labelCenter).toBeGreaterThanOrEqual(stageLeft + (stageRight - stageLeft) * 0.28);
  expect(labelCenter).toBeLessThanOrEqual(stageLeft + (stageRight - stageLeft) * 0.68);
});

test("supports wheel zoom on the 3d canvas", async ({ page }) => {
  await page.goto("/");

  const canvas = await expectCanvasReady(page);
  const box = await canvas.boundingBox();
  expect(box).not.toBeNull();

  const before = PNG.sync.read(await canvas.screenshot());

  await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await page.mouse.wheel(0, -1200);
  await page.waitForTimeout(900);

  const after = PNG.sync.read(await canvas.screenshot());

  expect(changedPixels(before, after)).toBeGreaterThan(400);
});

test("search results stay compact and above scene labels", async ({ page }) => {
  await page.goto("/");
  await expectCanvasReady(page);

  await page.getByPlaceholder("Search concepts, tools, courses").fill("agent");

  const results = page.locator('[aria-label="Search results"]');
  await expect(results).toBeVisible();

  const resultBox = await results.boundingBox();
  const inputBox = await page.getByPlaceholder("Search concepts, tools, courses").boundingBox();
  expect(resultBox).not.toBeNull();
  expect(inputBox).not.toBeNull();
  expect(resultBox!.height).toBeLessThanOrEqual(360);
  expect(resultBox!.x).toBeGreaterThanOrEqual(inputBox!.x);
  expect(resultBox!.y).toBeGreaterThanOrEqual(inputBox!.y + inputBox!.height);

  const topElement = await page.evaluate(() => {
    const results = document.querySelector('[aria-label="Search results"]');
    const bounds = results?.getBoundingClientRect();

    if (!bounds) {
      return null;
    }

    const element = document.elementFromPoint(bounds.left + 24, bounds.top + 24);
    return {
      tag: element?.tagName,
      text: element?.textContent?.trim().slice(0, 80) ?? "",
      insideResults: Boolean(element?.closest('[aria-label="Search results"]')),
    };
  });

  expect(topElement?.tag).not.toBe("CANVAS");
  expect(topElement?.insideResults).toBe(true);
});

test("keeps mobile controls reachable without blocking the scene", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expectCanvasReady(page, 360, 700);

  const viewport = page.viewportSize();
  expect(viewport).not.toBeNull();

  const headerBox = await page.getByTestId("cockpit-header").boundingBox();
  const searchBox = await page.getByPlaceholder("Search concepts, tools, courses").boundingBox();
  const chineseButtonBox = await page.getByRole("button", { name: "中" }).boundingBox();
  const exitButton = page.getByTestId("control-dock").getByLabel("Exit immersive mode");
  const exitButtonBox = await exitButton.boundingBox();

  expect(headerBox).not.toBeNull();
  expect(searchBox).not.toBeNull();
  expect(chineseButtonBox).not.toBeNull();
  expect(exitButtonBox).not.toBeNull();
  expect(headerBox!.x).toBeGreaterThanOrEqual(0);
  expect(headerBox!.x + headerBox!.width).toBeLessThanOrEqual(viewport!.width);
  expect(searchBox!.width).toBeGreaterThan(120);
  expect(searchBox!.x + searchBox!.width).toBeLessThanOrEqual(chineseButtonBox!.x);
  expect(chineseButtonBox!.x + chineseButtonBox!.width).toBeLessThanOrEqual(viewport!.width);
  expect(chineseButtonBox!.height).toBeGreaterThanOrEqual(44);
  expect(exitButtonBox!.width).toBeGreaterThanOrEqual(44);
  expect(exitButtonBox!.height).toBeGreaterThanOrEqual(44);

  const dockBox = await page.getByTestId("control-dock").boundingBox();
  const briefBox = await page.getByTestId("immersive-brief").boundingBox();
  expect(dockBox).not.toBeNull();
  expect(briefBox).not.toBeNull();
  expect(briefBox!.x).toBeGreaterThanOrEqual(12);
  expect(briefBox!.x + briefBox!.width).toBeLessThanOrEqual(viewport!.width - 12);
  expect(briefBox!.height).toBeLessThanOrEqual(viewport!.height * 0.34);
  expect(briefBox!.y + briefBox!.height).toBeLessThanOrEqual(dockBox!.y - 8);
  await expect(page.getByTestId("mobile-learning-details")).toBeHidden();

  await page.getByLabel("Open learning details").click();
  await expect(page.getByTestId("immersive-brief")).toHaveAttribute("data-expanded", "true");
  await expect(page.getByTestId("mobile-learning-details")).toBeVisible();
  await expect(page.getByTestId("mobile-learning-details").getByText("Why it matters")).toBeVisible();
  await expect(page.getByTestId("mobile-learning-details").getByText("Resources")).toBeVisible();
  await expect(page.getByTestId("mobile-learning-details").getByRole("link").first()).toBeVisible();

  const expandedBriefBox = await page.getByTestId("immersive-brief").boundingBox();
  expect(expandedBriefBox).not.toBeNull();
  expect(expandedBriefBox!.x).toBeGreaterThanOrEqual(12);
  expect(expandedBriefBox!.x + expandedBriefBox!.width).toBeLessThanOrEqual(viewport!.width - 12);
  expect(expandedBriefBox!.height).toBeLessThanOrEqual(viewport!.height * 0.64);
  expect(expandedBriefBox!.y + expandedBriefBox!.height).toBeLessThanOrEqual(dockBox!.y - 8);

  await page.getByTestId("mobile-learning-details").evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect(page.getByTestId("mobile-learning-details").getByText("Resources")).toBeVisible();

  await page.getByLabel("Collapse learning details").click();
  await expect(page.getByTestId("immersive-brief")).toHaveAttribute("data-expanded", "false");
  await expect(page.getByTestId("mobile-learning-details")).toBeHidden();

  const sceneHit = await page.evaluate(() => {
    const element = document.elementFromPoint(window.innerWidth / 2, window.innerHeight * 0.46);

    return {
      tag: element?.tagName,
      insideBrief: Boolean(element?.closest('[data-testid="immersive-brief"]')),
      insideDock: Boolean(element?.closest('[data-testid="control-dock"]')),
    };
  });

  expect(sceneHit.insideBrief).toBe(false);
  expect(sceneHit.insideDock).toBe(false);
  expect(sceneHit.tag).not.toBe("INPUT");

  await exitButton.click();
  await expect(page.locator('[data-testid="node-inspector"]:visible')).toHaveCount(1);

  await page.getByPlaceholder("Search concepts, tools, courses").fill("agent");
  const results = page.locator('[aria-label="Search results"]');
  await expect(results).toBeVisible();
  const resultBox = await results.boundingBox();
  expect(resultBox).not.toBeNull();
  expect(resultBox!.x).toBeGreaterThanOrEqual(12);
  expect(resultBox!.x + resultBox!.width).toBeLessThanOrEqual(viewport!.width - 12);
  expect(resultBox!.y).toBeGreaterThanOrEqual(headerBox!.y + headerBox!.height);
  expect(resultBox!.height).toBeLessThanOrEqual(viewport!.height * 0.5);
});

test("inspector scrolls to the lower learning content", async ({ page }) => {
  await page.goto("/");
  await exitImmersiveMode(page);
  const inspector = page.locator('[data-testid="node-inspector"]:visible').first();
  await expect(inspector.getByRole("heading", { name: "RAG" })).toBeVisible();

  const tabpanel = inspector.getByRole("tabpanel");
  const before = await tabpanel.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    scrollTop: element.scrollTop,
  }));

  expect(before.scrollHeight).toBeGreaterThan(before.clientHeight);

  await tabpanel.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });

  await expect(inspector.getByRole("heading", { name: "Resources" })).toBeVisible();
  await expect(inspector.getByRole("heading", { name: "Practice" })).toHaveCount(0);

  const after = await tabpanel.evaluate((element) => ({
    scrollTop: element.scrollTop,
    maxScrollTop: element.scrollHeight - element.clientHeight,
  }));

  expect(after.scrollTop).toBeGreaterThan(0);
  expect(Math.abs(after.maxScrollTop - after.scrollTop)).toBeLessThanOrEqual(2);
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
  await expect(page.getByText("AI Knowledge Galaxy")).toBeVisible();
  await expect(page.getByText(/A tree hydrated but some attributes/)).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveAttribute("trancy-version", "7.8.7");
});

test("supports URL deep linking and interactive learning path banner", async ({ page }) => {
  await page.goto("/?node=lora");

  await expect(page.getByTestId("immersive-brief").getByRole("heading", { name: "LoRA" })).toBeVisible();

  await page.getByTestId("cockpit-header").getByRole("button", { name: "Path" }).click();
  const banner = page.getByTestId("learning-path-banner");
  await expect(banner).toBeVisible();
  await expect(banner.getByRole("button", { name: "LoRA" })).toHaveAttribute("aria-current", "step");
});
