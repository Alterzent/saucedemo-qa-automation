import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

/**
 * Login Step Definitions
 * Handles authentication scenarios
 */

// === Given Steps ===

Given('I am on the login page', async function(this: ICustomWorld) {
  await this.loginPage!.goto();
});

Given('I am logged in as a standard user', async function(this: ICustomWorld) {
  await this.loginPage!.goto();
  await this.loginPage!.loginAsStandardUser();
  await this.loginPage!.assertLoginSuccess();
});

Given('I am logged in as {string}', async function(this: ICustomWorld, userType: string) {
  const user = this.testUsers[userType as keyof typeof this.testUsers];
  if (!user) throw new Error(`Unknown user type: ${userType}`);
  
  this.testData.currentUser = user;
  await this.loginPage!.goto();
  await this.loginPage!.login(user.username, user.password);
});

Given('I have valid credentials', async function(this: ICustomWorld) {
  this.testData.currentUser = this.testUsers.standard;
});

Given('I have invalid credentials', async function(this: ICustomWorld) {
  this.testData.currentUser = {
    username: 'invalid_user',
    password: 'invalid_password',
    description: 'Invalid user'
  };
});

// === When Steps ===

When('I enter username {string}', async function(this: ICustomWorld, username: string) {
  await this.loginPage!.enterUsername(username);
});

When('I enter password {string}', async function(this: ICustomWorld, password: string) {
  await this.loginPage!.enterPassword(password);
});

When('I enter valid credentials', async function(this: ICustomWorld) {
  const user = this.testData.currentUser || this.testUsers.standard;
  await this.loginPage!.enterUsername(user.username);
  await this.loginPage!.enterPassword(user.password);
});

When('I enter invalid credentials', async function(this: ICustomWorld) {
  await this.loginPage!.enterUsername('invalid_user');
  await this.loginPage!.enterPassword('invalid_password');
});

When('I click the login button', async function(this: ICustomWorld) {
  await this.loginPage!.clickLoginButton();
});

When('I login with username {string} and password {string}', 
  async function(this: ICustomWorld, username: string, password: string) {
    await this.loginPage!.login(username, password);
});

When('I login as a locked out user', async function(this: ICustomWorld) {
  await this.loginPage!.loginAsLockedUser();
});

When('I leave the username field empty', async function(this: ICustomWorld) {
  await this.loginPage!.clearUsername();
});

When('I leave the password field empty', async function(this: ICustomWorld) {
  await this.loginPage!.clearPassword();
});

// === Then Steps ===

Then('I should be logged in successfully', async function(this: ICustomWorld) {
  await this.loginPage!.assertLoginSuccess();
});

Then('I should see the inventory page', async function(this: ICustomWorld) {
  await expect(this.page!).toHaveURL(/inventory/);
});

Then('I should see an error message', async function(this: ICustomWorld) {
  const hasError = await this.loginPage!.hasError();
  expect(hasError).toBeTruthy();
});

Then('I should see the error message {string}', 
  async function(this: ICustomWorld, expectedMessage: string) {
    const actualMessage = await this.loginPage!.getErrorMessage();
    expect(actualMessage).toContain(expectedMessage);
});

Then('I should see the locked out error message', async function(this: ICustomWorld) {
  await this.loginPage!.assertLockedOutUser();
});

Then('I should remain on the login page', async function(this: ICustomWorld) {
  await expect(this.page!).toHaveURL(this.config.baseUrl);
});

Then('I should see username is required error', async function(this: ICustomWorld) {
  const message = await this.loginPage!.getErrorMessage();
  expect(message).toContain('Username is required');
});

Then('I should see password is required error', async function(this: ICustomWorld) {
  const message = await this.loginPage!.getErrorMessage();
  expect(message).toContain('Password is required');
});
