import { Locator, Page } from '@playwright/test';

export class InventoryComponent {
  readonly pageTitle: Locator;
  readonly inventoryList: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryList = page.locator('[data-test="inventory-list"]');
  }
}
