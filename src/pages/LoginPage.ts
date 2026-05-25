import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { testUsers, routes } from '../config/environment';

/**
 * LoginPage - Page Object for SauceDemo Login Page
 * URL: https://www.saucedemo.com/
 * 
 * @description Handles all login-related interactions and validations
 */
export class LoginPage extends BasePage {
  // Page-specific selectors
  private readonly selectors = {
    usernameInput: () => this.page.locator('[data-test="username"]'),
    passwordInput: () => this.page.locator('[data-test="password"]'),
    loginButton: () => this.page.locator('[data-test="login-button"]'),
    errorMessage: () => this.page.locator('[data-test="error"]'),
    errorButton: () => this.page.locator('.error-button'),
    logo: () => this.page.locator('.login_logo'),
    credentialsContainer: () => this.page.locator('#login_credentials'),
    passwordHint: () => this.page.locator('.login_password')
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the login page
   */
  async goto(): Promise<void> {
    await this.navigate(routes.login);
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.fillInput(this.selectors.usernameInput(), username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.fillInput(this.selectors.passwordInput(), password);
  }

  /**
   * Click the login button
   */
  async clickLoginButton(): Promise<void> {
    await this.clickElement(this.selectors.loginButton());
  }

  /**
   * Perform complete login with username and password
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Login as standard user
   */
  async loginAsStandardUser(): Promise<void> {
    await this.login(testUsers.standard.username, testUsers.standard.password);
  }

  /**
   * Login as locked out user
   */
  async loginAsLockedUser(): Promise<void> {
    await this.login(testUsers.locked.username, testUsers.locked.password);
  }

  /**
   * Login as problem user
   */
  async loginAsProblemUser(): Promise<void> {
    await this.login(testUsers.problem.username, testUsers.problem.password);
  }

  /**
   * Login as performance glitch user
   */
  async loginAsPerformanceUser(): Promise<void> {
    await this.login(testUsers.performance.username, testUsers.performance.password);
  }

  /**
   * Check if error message is visible
   */
  async isErrorVisible(): Promise<boolean> {
    return await this.isElementVisible(this.selectors.errorMessage());
  }

  /**
   * Get the error message text
   */
  async getErrorMessage(): Promise<string> {
    if (await this.isErrorVisible()) {
      return await this.getElementText(this.selectors.errorMessage());
    }
    return '';
  }

  /**
   * Close the error message
   */
  async closeError(): Promise<void> {
    if (await this.isElementVisible(this.selectors.errorButton())) {
      await this.clickElement(this.selectors.errorButton());
    }
  }

  /**
   * Check if on login page
   */
  async isOnLoginPage(): Promise<boolean> {
    return await this.isElementVisible(this.selectors.logo());
  }

  /**
   * Clear all input fields
   */
  async clearInputs(): Promise<void> {
    await this.selectors.usernameInput().clear();
    await this.selectors.passwordInput().clear();
  }

  /**
   * Get username field value
   */
  async getUsernameValue(): Promise<string> {
    return await this.selectors.usernameInput().inputValue();
  }

  /**
   * Get password field value
   */
  async getPasswordValue(): Promise<string> {
    return await this.selectors.passwordInput().inputValue();
  }

  /**
   * Verify login button is enabled
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.selectors.loginButton().isEnabled();
  }

  /**
   * Assert successful login redirect
   */
  async assertLoginSuccess(): Promise<void> {
    await this.assertUrlContains('inventory');
  }

  /**
   * Assert error message content
   */
  async assertErrorMessage(expectedText: string): Promise<void> {
    const errorMessage = await this.getErrorMessage();
    expect(errorMessage).toContain(expectedText);
  }

  /**
   * Clear username field
   */
  async clearUsername(): Promise<void> {
    await this.selectors.usernameInput().clear();
  }

  /**
   * Clear password field
   */
  async clearPassword(): Promise<void> {
    await this.selectors.passwordInput().clear();
  }

  /**
   * Check if error is displayed
   */
  async hasError(): Promise<boolean> {
    return await this.isErrorVisible();
  }

  /**
   * Assert locked out user error
   */
  async assertLockedOutUser(): Promise<void> {
    await this.assertErrorMessage('locked out');
  }
}
