import { expect, test } from "@playwright/test";

test("the public incident report opens the same sample trace", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const report = page.getByRole("article", { name: "The checkout rollback" });
  await expect(report.getByText("Sample data", { exact: true })).toBeVisible();
  for (const stage of ["Investigation", "Human approval", "Recovery"]) {
    await expect(report.getByRole("heading", { name: stage, exact: true })).toBeVisible();
  }
  const id = await report.getByText(/^run_[a-z0-9]{12}$/).innerText();
  const trace = page.getByRole("link", { name: "Inspect the demo trace" });
  await expect(trace).toHaveAttribute("href", `/console/runs/${id}`);
  await trace.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`/console/runs/${id}$`));
  await expect(page.getByText("You are exploring a demo workspace.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "On-call approval", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Verify recovery/ }).click();
  await expect(page.getByRole("heading", { name: "Verify recovery", exact: true })).toBeVisible();
  await expect(page.getByText("432", { exact: true })).toBeVisible();
});
