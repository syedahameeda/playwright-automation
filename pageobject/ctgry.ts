import { expect, Page } from '@playwright/test';

export default class ctgry {
  constructor(public page: Page) {
  }


  async closeAd() {
    const adClose = this.page.locator('button[aria-label="Close"], .close');
    if (await adClose.isVisible().catch(() => false)) {
      await adClose.click();
    }
  }

  async verifyCategoriesVisible() {
    await expect(this.page.locator('.left-sidebar')).toBeVisible();
    await expect(this.page.locator('a[href="#Women"]')).toBeVisible();
    await expect(this.page.locator('a[href="#Men"]')).toBeVisible();
    await expect(this.page.locator('a[href="#Kids"]')).toBeVisible();
  }

  async clickWomen() {
    await this.page.locator('a[href="#Women"]').click();
  }

  async verifyWomenDropdown() {
    await expect(this.page.locator('a[href="/category_products/1"]')).toBeVisible();
    await expect(this.page.locator('a[href="/category_products/2"]')).toBeVisible();
    await expect(this.page.locator('a[href="/category_products/7"]')).toBeVisible();
  }

  async clickMen() {
    await this.page.locator('a[href="#Men"]').click();
  }

  async verifyWomenHidden() {
    await expect(this.page.locator('a[href="/category_products/1"]')).not.toBeVisible();
  }

  async verifyMenDropdown() {
    await expect(this.page.locator('a[href="/category_products/3"]')).toBeVisible();
    await expect(this.page.locator('a[href="/category_products/6"]')).toBeVisible();
  }
};