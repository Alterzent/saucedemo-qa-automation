import { Page, Locator, expect } from '@playwright/test';
import { config } from '../config/environment';

/**
 * BasePage - Abstract base class for all Page Objects
 * Implements common functionality shared across all pages
 * 
 * @abstract
 */
export abstract class BasePage {
  protected readonly page: Page;
  protected readonly baseUrl: string;

  // Common header elements
  protected readonly header = {
    menuButton: () => this.page.locator('#react-burger-menu-btn'),
    cartIcon: () => this.page.locator('.shopping_cart_link'),
    cartBadge: () => this.page.locator('.shopping_cart_badge'),
    logo: () => this.page.locator('.app_logo')
  };

  // Common sidebar menu elements
  protected readonly sidebarMenu = {
    container: () => this.page.locator('.bm-menu'),
    allItemsLink: () => this.page.locator('#inventory_sidebar_link'),
    aboutLink: () => this.page.locator('#about_sidebar_link'),
    logoutLink: () => this.page.locator('#logout_sidebar_link'),
    resetLink: () => this.page.locator('#reset_sidebar_link'),
    closeButton: () => this.page.locator('#react-burger-cross-btn')
  };

  // Common footer elements
  protected readonly footer = {
    container: () => this.page.locator('footer'),
    twitterLink: () => this.page.locator('[data-test="social-twitter"]'),
    facebookLink: () => this.page.locator('[data-test="social-facebook"]'),
    linkedinLink: () => this.page.locator('[data-test="social-linkedin"]'),
    copyright: () => this.page.locator('.footer_copy')
  };

  constructor(page: Page) {
    this.page = page;
    this.baseUrl = config.baseUrl;
  }

  /**
   * Navigate to a specific path
   */
  async navigate(path: string = ''): Promise<void> {
    await this.page.goto(`${this.baseUrl}${path}`);
    await this.waitForPageLoad();
  }

  /**
   * Wait for the page to fully load
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get the current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Get the page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({
      path: `${config.screenshots.path}/${name}.png`,
      fullPage: true
    });
  }

  /**
   * Wait for an element to be visible
   */
  async waitForElement(locator: Locator, timeout: number = config.timeout): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Check if an element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  /**
   * Click on an element with retry logic
   */
  async clickElement(locator: Locator): Promise<void> {
    await this.waitForElement(locator);
    await locator.click();
  }

  /**
   * Fill a text input
   */
  async fillInput(locator: Locator, text: string): Promise<void> {
    await this.waitForElement(locator);
    await locator.clear();
    await locator.fill(text);
  }

  /**
   * Get text content of an element
   */
  async getElementText(locator: Locator): Promise<string> {
    await this.waitForElement(locator);
    return await locator.textContent() || '';
  }

  /**
   * Select option from dropdown
   */
  async selectOption(locator: Locator, value: string): Promise<void> {
    await this.waitForElement(locator);
    await locator.selectOption(value);
  }

  // === Header Actions ===

  /**
   * Get the cart item count
   */
  async getCartItemCount(): Promise<number> {
    const badge = this.header.cartBadge();
    if (await badge.isVisible()) {
      const text = await badge.textContent();
      return parseInt(text || '0');
    }
    return 0;
  }

  /**
   * Click on cart icon
   */
  async goToCart(): Promise<void> {
    await this.clickElement(this.header.cartIcon());
  }

  /**
   * Open the sidebar menu
   */
  async openMenu(): Promise<void> {
    await this.clickElement(this.header.menuButton());
    await this.waitForElement(this.sidebarMenu.container());
  }

  /**
   * Close the sidebar menu
   */
  async closeMenu(): Promise<void> {
    await this.clickElement(this.sidebarMenu.closeButton());
  }

  /**
   * Logout from the application
   */
  async logout(): Promise<void> {
    await this.openMenu();
    await this.clickElement(this.sidebarMenu.logoutLink());
  }

  /**
   * Reset app state
   */
  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.clickElement(this.sidebarMenu.resetLink());
    await this.closeMenu();
  }

  /**
   * Verify user is logged in by checking for header elements
   */
  async isUserLoggedIn(): Promise<boolean> {
    return await this.isElementVisible(this.header.cartIcon());
  }

  /**
   * Assert page URL contains expected path
   */
  async assertUrlContains(expectedPath: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expectedPath));
  }
}
