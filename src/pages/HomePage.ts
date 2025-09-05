import { Locator, Page, expect } from "@playwright/test";

export class HomePage {
  private page: Page;
  private heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Inicio de vendedor" });
  }

  async isHeadingVisible() {
    await expect(this.heading).toBeVisible({ timeout: 15000 });
    return true;
  }
}
