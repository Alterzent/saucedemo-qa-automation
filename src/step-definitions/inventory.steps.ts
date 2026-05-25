import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';
import { SortOption } from '../pages';

/**
 * Inventory Step Definitions
 * Handles product listing and sorting scenarios
 */

// === Given Steps ===

Given('I am on the inventory page', async function(this: ICustomWorld) {
  // First ensure logged in, then navigate
  if (!this.page!.url().includes('inventory')) {
    await this.loginPage!.goto();
    await this.loginPage!.loginAsStandardUser();
  }
});

Given('the inventory page is displayed', async function(this: ICustomWorld) {
  const isOnInventory = await this.inventoryPage!.isOnInventoryPage();
  expect(isOnInventory).toBeTruthy();
});

Given('there are products displayed on the page', async function(this: ICustomWorld) {
  const count = await this.inventoryPage!.getProductCount();
  expect(count).toBeGreaterThan(0);
});

// === When Steps ===

When('I view the product list', async function(this: ICustomWorld) {
  // Product list is already visible after login
  await this.page!.waitForSelector('.inventory_list');
});

When('I sort products by {string}', async function(this: ICustomWorld, sortOption: string) {
  const sortMap: Record<string, SortOption> = {
    'name (A to Z)': 'az',
    'name (Z to A)': 'za',
    'price (low to high)': 'lohi',
    'price (high to low)': 'hilo',
    'Name (A to Z)': 'az',
    'Name (Z to A)': 'za',
    'Price (low to high)': 'lohi',
    'Price (high to low)': 'hilo',
    'az': 'az',
    'za': 'za',
    'lohi': 'lohi',
    'hilo': 'hilo'
  };
  
  const option = sortMap[sortOption];
  if (!option) throw new Error(`Unknown sort option: ${sortOption}`);
  
  await this.inventoryPage!.sortBy(option);
});

When('I add {string} to the cart', async function(this: ICustomWorld, productName: string) {
  await this.inventoryPage!.addProductToCart(productName);
  this.testData.selectedProducts.push(productName);
});

When('I add the following products to the cart:', 
  async function(this: ICustomWorld, dataTable: any) {
    const products = dataTable.raw().map((row: string[]) => row[0]);
    for (const product of products) {
      await this.inventoryPage!.addProductToCart(product);
      this.testData.selectedProducts.push(product);
    }
});

When('I add all products to the cart', async function(this: ICustomWorld) {
  await this.inventoryPage!.addAllProductsToCart();
});

When('I remove {string} from the cart', async function(this: ICustomWorld, productName: string) {
  await this.inventoryPage!.removeProductFromCart(productName);
  const index = this.testData.selectedProducts.indexOf(productName);
  if (index > -1) this.testData.selectedProducts.splice(index, 1);
});

When('I click on the {string} product', async function(this: ICustomWorld, productName: string) {
  await this.inventoryPage!.clickOnProduct(productName);
});

When('I click on the cart icon', async function(this: ICustomWorld) {
  await this.inventoryPage!.goToCart();
});

When('I open the hamburger menu', async function(this: ICustomWorld) {
  await this.inventoryPage!.openMenu();
});

When('I click on {string} in the menu', async function(this: ICustomWorld, menuItem: string) {
  await this.page!.click(`text="${menuItem}"`);
});

When('I reset the app state', async function(this: ICustomWorld) {
  await this.inventoryPage!.resetAppState();
  this.testData.selectedProducts = [];
});

When('I logout', async function(this: ICustomWorld) {
  await this.inventoryPage!.logout();
});

// === Then Steps ===

Then('I should see {int} products', async function(this: ICustomWorld, expectedCount: number) {
  const count = await this.inventoryPage!.getProductCount();
  expect(count).toBe(expectedCount);
});

Then('I should see all 6 products', async function(this: ICustomWorld) {
  await this.inventoryPage!.assertProductCount(6);
});

Then('products should be sorted alphabetically A to Z', async function(this: ICustomWorld) {
  await this.inventoryPage!.assertSortedAZ();
});

Then('products should be sorted alphabetically Z to A', async function(this: ICustomWorld) {
  await this.inventoryPage!.assertSortedZA();
});

Then('products should be sorted by price low to high', async function(this: ICustomWorld) {
  await this.inventoryPage!.assertSortedPriceLowHigh();
});

Then('products should be sorted by price high to low', async function(this: ICustomWorld) {
  await this.inventoryPage!.assertSortedPriceHighLow();
});

Then('the cart badge should show {int}', async function(this: ICustomWorld, expectedCount: number) {
  const count = await this.inventoryPage!.getCartBadgeCount();
  expect(count).toBe(expectedCount);
});

Then('the cart badge should be visible', async function(this: ICustomWorld) {
  const isVisible = await this.inventoryPage!.isCartBadgeVisible();
  expect(isVisible).toBeTruthy();
});

Then('the cart badge should not be visible', async function(this: ICustomWorld) {
  const isVisible = await this.inventoryPage!.isCartBadgeVisible();
  expect(isVisible).toBeFalsy();
});

Then('the product {string} should show {string} button', 
  async function(this: ICustomWorld, productName: string, buttonText: string) {
    // Check if product shows "Remove" or "Add to cart"
    const productId = productName.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
    if (buttonText.toLowerCase() === 'remove') {
      const removeBtn = this.page!.locator(`[data-test="remove-${productId}"]`);
      await expect(removeBtn).toBeVisible();
    } else {
      const addBtn = this.page!.locator(`[data-test="add-to-cart-${productId}"]`);
      await expect(addBtn).toBeVisible();
    }
});

Then('I should see product details including name, description and price', 
  async function(this: ICustomWorld) {
    const products = await this.inventoryPage!.getAllProducts();
    for (const product of products) {
      expect(product.name).toBeTruthy();
      expect(product.description).toBeTruthy();
      expect(product.price).toBeTruthy();
    }
});

Then('I should see the product image for each item', async function(this: ICustomWorld) {
  const images = this.page!.locator('.inventory_item_img');
  const count = await images.count();
  expect(count).toBeGreaterThan(0);
  
  for (let i = 0; i < count; i++) {
    await expect(images.nth(i)).toBeVisible();
  }
});

Then('I should be on the login page', async function(this: ICustomWorld) {
  await expect(this.page!).toHaveURL(this.config.baseUrl);
});
