import { expect, Page } from '@playwright/test';
import { InventoryComponent } from '../components/InventoryComponent';

export class AuthAssertions {
  private readonly inventory: InventoryComponent;

  constructor(private readonly page: Page) {
    this.inventory = new InventoryComponent(page);
  }

  async expectSuccessfulLogin(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/inventory\.html/);
    await expect(this.inventory.pageTitle).toHaveText('Products');
    await expect(this.inventory.inventoryList).toBeVisible();
  }
}
