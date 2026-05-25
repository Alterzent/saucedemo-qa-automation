import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { routes } from '../config/environment';

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface OrderSummary {
  items: Array<{ name: string; price: string }>;
  itemTotal: number;
  tax: number;
  total: number;
}

/**
 * CheckoutPage - Page Object for Checkout Flow
 * URLs: checkout-step-one.html, checkout-step-two.html, checkout-complete.html
 * 
 * @description Handles the complete checkout process
 */
export class CheckoutPage extends BasePage {
  // Step One Selectors
  private readonly stepOneSelectors = {
    container: () => this.page.locator('.checkout_info_container'),
    title: () => this.page.locator('.title'),
    firstNameInput: () => this.page.locator('[data-test="firstName"]'),
    lastNameInput: () => this.page.locator('[data-test="lastName"]'),
    postalCodeInput: () => this.page.locator('[data-test="postalCode"]'),
    continueButton: () => this.page.locator('[data-test="continue"]'),
    cancelButton: () => this.page.locator('[data-test="cancel"]'),
    errorMessage: () => this.page.locator('[data-test="error"]')
  };

  // Step Two Selectors
  private readonly stepTwoSelectors = {
    container: () => this.page.locator('.checkout_summary_container'),
    cartItem: () => this.page.locator('.cart_item'),
    itemName: () => this.page.locator('.inventory_item_name'),
    itemPrice: () => this.page.locator('.inventory_item_price'),
    subtotalLabel: () => this.page.locator('.summary_subtotal_label'),
    taxLabel: () => this.page.locator('.summary_tax_label'),
    totalLabel: () => this.page.locator('.summary_total_label'),
    paymentInfo: () => this.page.locator('.summary_value_label').first(),
    shippingInfo: () => this.page.locator('.summary_value_label').last(),
    finishButton: () => this.page.locator('[data-test="finish"]'),
    cancelButton: () => this.page.locator('[data-test="cancel"]')
  };

  // Complete Selectors
  private readonly completeSelectors = {
    container: () => this.page.locator('.checkout_complete_container'),
    header: () => this.page.locator('.complete-header'),
    text: () => this.page.locator('.complete-text'),
    backHomeButton: () => this.page.locator('[data-test="back-to-products"]'),
    ponyExpressImage: () => this.page.locator('.pony_express')
  };

  constructor(page: Page) {
    super(page);
  }

  // === Step One Methods ===

  /**
   * Navigate to checkout step one
   */
  async gotoStepOne(): Promise<void> {
    await this.navigate(routes.checkoutStepOne);
  }

  /**
   * Check if on step one
   */
  async isOnStepOne(): Promise<boolean> {
    return await this.isElementVisible(this.stepOneSelectors.container());
  }

  /**
   * Enter first name
   */
  async enterFirstName(firstName: string): Promise<void> {
    await this.fillInput(this.stepOneSelectors.firstNameInput(), firstName);
  }

  /**
   * Enter last name
   */
  async enterLastName(lastName: string): Promise<void> {
    await this.fillInput(this.stepOneSelectors.lastNameInput(), lastName);
  }

  /**
   * Enter postal code
   */
  async enterPostalCode(postalCode: string): Promise<void> {
    await this.fillInput(this.stepOneSelectors.postalCodeInput(), postalCode);
  }

  /**
   * Fill all checkout information
   */
  async fillCheckoutInfo(info: CheckoutInfo): Promise<void> {
    await this.enterFirstName(info.firstName);
    await this.enterLastName(info.lastName);
    await this.enterPostalCode(info.postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinue(): Promise<void> {
    await this.clickElement(this.stepOneSelectors.continueButton());
  }

  /**
   * Click cancel button on step one
   */
  async clickCancelStepOne(): Promise<void> {
    await this.clickElement(this.stepOneSelectors.cancelButton());
  }

  /**
   * Submit checkout info and continue
   */
  async submitCheckoutInfo(info: CheckoutInfo): Promise<void> {
    await this.fillCheckoutInfo(info);
    await this.clickContinue();
  }

  /**
   * Check if error is visible on step one
   */
  async isErrorVisible(): Promise<boolean> {
    return await this.isElementVisible(this.stepOneSelectors.errorMessage());
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getElementText(this.stepOneSelectors.errorMessage());
  }

  // === Step Two Methods ===

  /**
   * Check if on step two
   */
  async isOnStepTwo(): Promise<boolean> {
    return await this.isElementVisible(this.stepTwoSelectors.container());
  }

  /**
   * Get order summary
   */
  async getOrderSummary(): Promise<OrderSummary> {
    const items: Array<{ name: string; price: string }> = [];
    const cartItems = this.stepTwoSelectors.cartItem();
    const count = await cartItems.count();

    for (let i = 0; i < count; i++) {
      const item = cartItems.nth(i);
      items.push({
        name: await item.locator('.inventory_item_name').textContent() || '',
        price: await item.locator('.inventory_item_price').textContent() || ''
      });
    }

    const subtotalText = await this.getElementText(this.stepTwoSelectors.subtotalLabel());
    const taxText = await this.getElementText(this.stepTwoSelectors.taxLabel());
    const totalText = await this.getElementText(this.stepTwoSelectors.totalLabel());

    return {
      items,
      itemTotal: parseFloat(subtotalText.replace('Item total: $', '')),
      tax: parseFloat(taxText.replace('Tax: $', '')),
      total: parseFloat(totalText.replace('Total: $', ''))
    };
  }

  /**
   * Get item total
   */
  async getItemTotal(): Promise<number> {
    const text = await this.getElementText(this.stepTwoSelectors.subtotalLabel());
    return parseFloat(text.replace('Item total: $', ''));
  }

  /**
   * Get tax amount
   */
  async getTax(): Promise<number> {
    const text = await this.getElementText(this.stepTwoSelectors.taxLabel());
    return parseFloat(text.replace('Tax: $', ''));
  }

  /**
   * Get total amount
   */
  async getTotal(): Promise<number> {
    const text = await this.getElementText(this.stepTwoSelectors.totalLabel());
    return parseFloat(text.replace('Total: $', ''));
  }

  /**
   * Click finish button
   */
  async clickFinish(): Promise<void> {
    await this.clickElement(this.stepTwoSelectors.finishButton());
  }

  /**
   * Click cancel on step two
   */
  async clickCancelStepTwo(): Promise<void> {
    await this.clickElement(this.stepTwoSelectors.cancelButton());
  }

  // === Complete Methods ===

  /**
   * Check if on complete page
   */
  async isOnCompletePage(): Promise<boolean> {
    return await this.isElementVisible(this.completeSelectors.container());
  }

  /**
   * Get complete header text
   */
  async getCompleteHeader(): Promise<string> {
    return await this.getElementText(this.completeSelectors.header());
  }

  /**
   * Get complete message text
   */
  async getCompleteText(): Promise<string> {
    return await this.getElementText(this.completeSelectors.text());
  }

  /**
   * Click back home button
   */
  async clickBackHome(): Promise<void> {
    await this.clickElement(this.completeSelectors.backHomeButton());
  }

  /**
   * Check if order is complete (thank you message shown)
   */
  async isOrderComplete(): Promise<boolean> {
    const header = await this.getCompleteHeader();
    return header.includes('Thank you');
  }

  // === Assertions ===

  /**
   * Assert error message
   */
  async assertErrorMessage(expectedText: string): Promise<void> {
    const message = await this.getErrorMessage();
    expect(message).toContain(expectedText);
  }

  /**
   * Assert order total
   */
  async assertTotal(expectedTotal: number): Promise<void> {
    const total = await this.getTotal();
    expect(total).toBeCloseTo(expectedTotal, 2);
  }

  /**
   * Assert order complete
   */
  async assertOrderComplete(): Promise<void> {
    const isComplete = await this.isOrderComplete();
    expect(isComplete).toBeTruthy();
  }
}
