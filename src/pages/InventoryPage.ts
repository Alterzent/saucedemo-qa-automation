import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { routes, products } from '../config/environment';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export interface ProductInfo {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
}

/**
 * InventoryPage - Page Object for Products/Inventory Page
 * URL: https://www.saucedemo.com/inventory.html
 * 
 * @description Handles product listing, sorting, and add to cart functionality
 */
export class InventoryPage extends BasePage {
  private readonly selectors = {
    pageTitle: () => this.page.locator('.title'),
    inventoryContainer: () => this.page.locator('.inventory_container'),
    inventoryList: () => this.page.locator('.inventory_list'),
    inventoryItem: () => this.page.locator('.inventory_item'),
    itemName: () => this.page.locator('.inventory_item_name'),
    itemDescription: () => this.page.locator('.inventory_item_desc'),
    itemPrice: () => this.page.locator('.inventory_item_price'),
    itemImage: () => this.page.locator('.inventory_item_img img'),
    sortDropdown: () => this.page.locator('[data-test="product-sort-container"]'),
    addToCartButton: (productId: string) => 
      this.page.locator(`[data-test="add-to-cart-${productId}"]`),
    removeButton: (productId: string) => 
      this.page.locator(`[data-test="remove-${productId}"]`)
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to inventory page
   */
  async goto(): Promise<void> {
    await this.navigate(routes.inventory);
  }

  /**
   * Check if on inventory page
   */
  async isOnInventoryPage(): Promise<boolean> {
    return await this.isElementVisible(this.selectors.inventoryContainer());
  }

  /**
   * Get page title text
   */
  async getPageTitleText(): Promise<string> {
    return await this.getElementText(this.selectors.pageTitle());
  }

  /**
   * Get total product count
   */
  async getProductCount(): Promise<number> {
    return await this.selectors.inventoryItem().count();
  }

  /**
   * Get all product names
   */
  async getAllProductNames(): Promise<string[]> {
    const names = await this.selectors.itemName().allTextContents();
    return names;
  }

  /**
   * Get all product prices
   */
  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.selectors.itemPrice().allTextContents();
    return priceTexts.map(price => parseFloat(price.replace('$', '')));
  }

  /**
   * Get product info by index
   */
  async getProductInfoByIndex(index: number): Promise<ProductInfo> {
    const item = this.selectors.inventoryItem().nth(index);
    return {
      name: await item.locator('.inventory_item_name').textContent() || '',
      description: await item.locator('.inventory_item_desc').textContent() || '',
      price: await item.locator('.inventory_item_price').textContent() || '',
      imageUrl: await item.locator('.inventory_item_img img').getAttribute('src') || ''
    };
  }

  /**
   * Sort products by selected option
   */
  async sortBy(option: SortOption): Promise<void> {
    await this.selectOption(this.selectors.sortDropdown(), option);
    await this.page.waitForTimeout(500); // Wait for sort animation
  }

  /**
   * Sort by name A to Z
   */
  async sortByNameAZ(): Promise<void> {
    await this.sortBy('az');
  }

  /**
   * Sort by name Z to A
   */
  async sortByNameZA(): Promise<void> {
    await this.sortBy('za');
  }

  /**
   * Sort by price low to high
   */
  async sortByPriceLowToHigh(): Promise<void> {
    await this.sortBy('lohi');
  }

  /**
   * Sort by price high to low
   */
  async sortByPriceHighToLow(): Promise<void> {
    await this.sortBy('hilo');
  }

  /**
   * Add product to cart by product ID
   */
  async addProductToCart(productId: string): Promise<void> {
    await this.clickElement(this.selectors.addToCartButton(productId));
  }

  /**
   * Add product to cart by name
   */
  async addProductToCartByName(productName: string): Promise<void> {
    const productId = productName.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
    await this.addProductToCart(productId);
  }

  /**
   * Remove product from cart
   */
  async removeProductFromCart(productId: string): Promise<void> {
    await this.clickElement(this.selectors.removeButton(productId));
  }

  /**
   * Check if product is in cart (has Remove button)
   */
  async isProductInCart(productId: string): Promise<boolean> {
    return await this.isElementVisible(this.selectors.removeButton(productId));
  }

  /**
   * Click on product name to view details
   */
  async clickOnProduct(productName: string): Promise<void> {
    await this.page.click(`text=${productName}`);
  }

  /**
   * Add multiple products to cart
   */
  async addMultipleProductsToCart(productIds: string[]): Promise<void> {
    for (const productId of productIds) {
      await this.addProductToCart(productId);
    }
  }

  /**
   * Get first product name (useful after sorting)
   */
  async getFirstProductName(): Promise<string> {
    return await this.selectors.itemName().first().textContent() || '';
  }

  /**
   * Get last product name
   */
  async getLastProductName(): Promise<string> {
    return await this.selectors.itemName().last().textContent() || '';
  }

  /**
   * Get first product price
   */
  async getFirstProductPrice(): Promise<string> {
    return await this.selectors.itemPrice().first().textContent() || '';
  }

  /**
   * Get last product price
   */
  async getLastProductPrice(): Promise<string> {
    return await this.selectors.itemPrice().last().textContent() || '';
  }

  /**
   * Verify all products are displayed
   */
  async assertAllProductsDisplayed(): Promise<void> {
    const count = await this.getProductCount();
    expect(count).toBe(6);
  }

  /**
   * Verify sort order (A-Z)
   */
  async assertSortedAZ(): Promise<void> {
    const names = await this.getAllProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  }

  /**
   * Verify sort order (Z-A)
   */
  async assertSortedZA(): Promise<void> {
    const names = await this.getAllProductNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  }

  /**
   * Verify sort order by price (low to high)
   */
  async assertSortedPriceLowToHigh(): Promise<void> {
    const prices = await this.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  }

  /**
   * Verify sort order by price (high to low)
   */
  async assertSortedPriceHighToLow(): Promise<void> {
    const prices = await this.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  }

  // Alias methods for step definitions compatibility
  async assertSortedPriceLowHigh(): Promise<void> {
    return this.assertSortedPriceLowToHigh();
  }

  async assertSortedPriceHighLow(): Promise<void> {
    return this.assertSortedPriceHighToLow();
  }

  /**
   * Add all products to cart
   */
  async addAllProductsToCart(): Promise<void> {
    const productIds = ['sauce-labs-backpack', 'sauce-labs-bike-light', 'sauce-labs-bolt-t-shirt', 
      'sauce-labs-fleece-jacket', 'sauce-labs-onesie', 'test.allthethings()-t-shirt-(red)'];
    for (const id of productIds) {
      await this.addProductToCart(id);
    }
  }

  /**
   * Assert product count
   */
  async assertProductCount(expectedCount: number): Promise<void> {
    const count = await this.getProductCount();
    expect(count).toBe(expectedCount);
  }

  /**
   * Get cart badge count
   */
  async getCartBadgeCount(): Promise<number> {
    const badge = this.page.locator('.shopping_cart_badge');
    if (await badge.isVisible()) {
      const text = await badge.textContent();
      return parseInt(text || '0');
    }
    return 0;
  }

  /**
   * Check if cart badge is visible
   */
  async isCartBadgeVisible(): Promise<boolean> {
    return await this.page.locator('.shopping_cart_badge').isVisible();
  }

  /**
   * Get all products info
   */
  async getAllProducts(): Promise<ProductInfo[]> {
    const items: ProductInfo[] = [];
    const count = await this.getProductCount();
    for (let i = 0; i < count; i++) {
      items.push(await this.getProductInfoByIndex(i));
    }
    return items;
  }
}
