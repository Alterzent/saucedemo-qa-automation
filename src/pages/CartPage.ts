import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { routes } from '../config/environment';

export interface CartItem {
  name: string;
  description: string;
  price: string;
  quantity: string;
}

/**
 * CartPage - Page Object for Shopping Cart Page
 * URL: https://www.saucedemo.com/cart.html
 * 
 * @description Handles cart viewing, item removal, and checkout navigation
 */
export class CartPage extends BasePage {
  private readonly selectors = {
    pageTitle: () => this.page.locator('.title'),
    cartContainer: () => this.page.locator('.cart_contents_container'),
    cartList: () => this.page.locator('.cart_list'),
    cartItem: () => this.page.locator('.cart_item'),
    itemName: () => this.page.locator('.inventory_item_name'),
    itemDescription: () => this.page.locator('.inventory_item_desc'),
    itemPrice: () => this.page.locator('.inventory_item_price'),
    itemQuantity: () => this.page.locator('.cart_quantity'),
    removeButton: (productId: string) => 
      this.page.locator(`[data-test="remove-${productId}"]`),
    continueShoppingButton: () => this.page.locator('[data-test="continue-shopping"]'),
    checkoutButton: () => this.page.locator('[data-test="checkout"]'),
    quantityLabel: () => this.page.locator('.cart_quantity_label'),
    descriptionLabel: () => this.page.locator('.cart_desc_label')
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to cart page
   */
  async goto(): Promise<void> {
    await this.navigate(routes.cart);
  }

  /**
   * Check if on cart page
   */
  async isOnCartPage(): Promise<boolean> {
    return await this.isElementVisible(this.selectors.cartContainer());
  }

  /**
   * Get page title
   */
  async getPageTitleText(): Promise<string> {
    return await this.getElementText(this.selectors.pageTitle());
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    return await this.selectors.cartItem().count();
  }

  /**
   * Get all cart items
   */
  async getAllCartItems(): Promise<CartItem[]> {
    const items: CartItem[] = [];
    const count = await this.getCartItemCount();
    
    for (let i = 0; i < count; i++) {
      const item = this.selectors.cartItem().nth(i);
      items.push({
        name: await item.locator('.inventory_item_name').textContent() || '',
        description: await item.locator('.inventory_item_desc').textContent() || '',
        price: await item.locator('.inventory_item_price').textContent() || '',
        quantity: await item.locator('.cart_quantity').textContent() || ''
      });
    }
    
    return items;
  }

  /**
   * Get cart item by name
   */
  async getCartItemByName(productName: string): Promise<CartItem | null> {
    const items = await this.getAllCartItems();
    return items.find(item => item.name === productName) || null;
  }

  /**
   * Check if product is in cart
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const item = await this.getCartItemByName(productName);
    return item !== null;
  }

  /**
   * Remove item from cart by product ID
   */
  async removeItem(productId: string): Promise<void> {
    await this.clickElement(this.selectors.removeButton(productId));
  }

  /**
   * Remove item from cart by product name
   */
  async removeItemByName(productName: string): Promise<void> {
    const productId = productName.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
    await this.removeItem(productId);
  }

  /**
   * Remove all items from cart
   */
  async removeAllItems(): Promise<void> {
    const count = await this.getCartItemCount();
    for (let i = count - 1; i >= 0; i--) {
      const removeButton = this.selectors.cartItem().nth(i).locator('[data-test^="remove-"]');
      await removeButton.click();
      await this.page.waitForTimeout(300);
    }
  }

  /**
   * Click continue shopping button
   */
  async continueShopping(): Promise<void> {
    await this.clickElement(this.selectors.continueShoppingButton());
  }

  /**
   * Click checkout button
   */
  async proceedToCheckout(): Promise<void> {
    await this.clickElement(this.selectors.checkoutButton());
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty(): Promise<boolean> {
    const count = await this.getCartItemCount();
    return count === 0;
  }

  /**
   * Calculate cart total
   */
  async calculateCartTotal(): Promise<number> {
    const items = await this.getAllCartItems();
    let total = 0;
    
    for (const item of items) {
      const price = parseFloat(item.price.replace('$', ''));
      const quantity = parseInt(item.quantity);
      total += price * quantity;
    }
    
    return Math.round(total * 100) / 100;
  }

  /**
   * Assert cart is empty
   */
  async assertCartIsEmpty(): Promise<void> {
    const isEmpty = await this.isCartEmpty();
    expect(isEmpty).toBeTruthy();
  }

  /**
   * Assert cart has specific number of items
   */
  async assertCartItemCount(expectedCount: number): Promise<void> {
    const count = await this.getCartItemCount();
    expect(count).toBe(expectedCount);
  }

  /**
   * Assert product is in cart
   */
  async assertProductInCart(productName: string): Promise<void> {
    const isInCart = await this.isProductInCart(productName);
    expect(isInCart).toBeTruthy();
  }
}
