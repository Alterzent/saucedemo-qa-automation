import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

/**
 * Cart Step Definitions
 * Handles shopping cart scenarios
 */

// === Given Steps ===

Given('I am on the cart page', async function(this: ICustomWorld) {
  await this.cartPage!.goto();
});

Given('I have items in my cart', async function(this: ICustomWorld) {
  // Add a product if cart is empty
  if (this.testData.selectedProducts.length === 0) {
    await this.inventoryPage!.addProductToCart('Sauce Labs Backpack');
    this.testData.selectedProducts.push('Sauce Labs Backpack');
  }
});

Given('I have {int} item(s) in my cart', async function(this: ICustomWorld, itemCount: number) {
  // Navigate to inventory if needed
  if (!this.page!.url().includes('inventory')) {
    await this.loginPage!.goto();
    await this.loginPage!.loginAsStandardUser();
  }
  
  // Add items
  const productNames = Object.values(this.products).map(p => p.name);
  for (let i = 0; i < Math.min(itemCount, productNames.length); i++) {
    await this.inventoryPage!.addProductToCart(productNames[i]);
    this.testData.selectedProducts.push(productNames[i]);
  }
});

Given('my cart is empty', async function(this: ICustomWorld) {
  await this.cartPage!.goto();
  await this.cartPage!.removeAllItems();
  this.testData.selectedProducts = [];
});

Given('I have added {string} to the cart', async function(this: ICustomWorld, productName: string) {
  if (!this.page!.url().includes('inventory')) {
    await this.inventoryPage!.goto();
  }
  await this.inventoryPage!.addProductToCart(productName);
  this.testData.selectedProducts.push(productName);
});

// === When Steps ===

When('I go to the cart', async function(this: ICustomWorld) {
  await this.inventoryPage!.goToCart();
});

When('I navigate to the cart page', async function(this: ICustomWorld) {
  await this.cartPage!.goto();
});

When('I view my cart', async function(this: ICustomWorld) {
  await this.cartPage!.goto();
});

When('I remove {string} from my cart', async function(this: ICustomWorld, productName: string) {
  await this.cartPage!.removeItemByName(productName);
  const index = this.testData.selectedProducts.indexOf(productName);
  if (index > -1) this.testData.selectedProducts.splice(index, 1);
});

When('I remove all items from my cart', async function(this: ICustomWorld) {
  await this.cartPage!.removeAllItems();
  this.testData.selectedProducts = [];
});

When('I click continue shopping', async function(this: ICustomWorld) {
  await this.cartPage!.continueShopping();
});

When('I click checkout', async function(this: ICustomWorld) {
  await this.cartPage!.proceedToCheckout();
});

When('I proceed to checkout', async function(this: ICustomWorld) {
  await this.cartPage!.proceedToCheckout();
});

// === Then Steps ===

Then('I should be on the cart page', async function(this: ICustomWorld) {
  const isOnCart = await this.cartPage!.isOnCartPage();
  expect(isOnCart).toBeTruthy();
});

Then('my cart should be empty', async function(this: ICustomWorld) {
  await this.cartPage!.assertCartIsEmpty();
});

Then('my cart should contain {int} item(s)', async function(this: ICustomWorld, expectedCount: number) {
  await this.cartPage!.assertCartItemCount(expectedCount);
});

Then('I should see {string} in my cart', async function(this: ICustomWorld, productName: string) {
  await this.cartPage!.assertProductInCart(productName);
});

Then('I should not see {string} in my cart', async function(this: ICustomWorld, productName: string) {
  const isInCart = await this.cartPage!.isProductInCart(productName);
  expect(isInCart).toBeFalsy();
});

Then('the cart should display product name, price and quantity', async function(this: ICustomWorld) {
  const items = await this.cartPage!.getAllCartItems();
  for (const item of items) {
    expect(item.name).toBeTruthy();
    expect(item.price).toBeTruthy();
    expect(item.quantity).toBeTruthy();
  }
});

Then('the cart total should be {string}', async function(this: ICustomWorld, expectedTotal: string) {
  const total = await this.cartPage!.calculateCartTotal();
  const expected = parseFloat(expectedTotal.replace('$', ''));
  expect(total).toBeCloseTo(expected, 2);
});

Then('I should see the cart page title {string}', async function(this: ICustomWorld, expectedTitle: string) {
  const title = await this.cartPage!.getPageTitleText();
  expect(title).toBe(expectedTitle);
});

Then('the cart item quantity should be {string}', async function(this: ICustomWorld, quantity: string) {
  const items = await this.cartPage!.getAllCartItems();
  for (const item of items) {
    expect(item.quantity.trim()).toBe(quantity);
  }
});

Then('I should be back on the inventory page', async function(this: ICustomWorld) {
  await expect(this.page!).toHaveURL(/inventory/);
});

Then('the following products should be in my cart:', async function(this: ICustomWorld, dataTable: any) {
  const expectedProducts = dataTable.raw().map((row: string[]) => row[0]);
  for (const product of expectedProducts) {
    await this.cartPage!.assertProductInCart(product);
  }
});
