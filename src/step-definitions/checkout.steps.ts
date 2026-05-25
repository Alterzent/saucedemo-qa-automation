import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

/**
 * Checkout Step Definitions
 * Handles checkout flow scenarios
 */

// === Given Steps ===

Given('I am on the checkout information page', async function(this: ICustomWorld) {
  await this.checkoutPage!.gotoStepOne();
});

Given('I am on the checkout step one page', async function(this: ICustomWorld) {
  const isOnStepOne = await this.checkoutPage!.isOnStepOne();
  expect(isOnStepOne).toBeTruthy();
});

Given('I am on the checkout overview page', async function(this: ICustomWorld) {
  const isOnStepTwo = await this.checkoutPage!.isOnStepTwo();
  expect(isOnStepTwo).toBeTruthy();
});

Given('I have entered my checkout information', async function(this: ICustomWorld) {
  this.testData.checkoutInfo = {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  };
  await this.checkoutPage!.fillCheckoutInfo(this.testData.checkoutInfo);
});

Given('I have valid checkout information', async function(this: ICustomWorld) {
  this.testData.checkoutInfo = {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  };
});

// === When Steps ===

When('I enter first name {string}', async function(this: ICustomWorld, firstName: string) {
  await this.checkoutPage!.enterFirstName(firstName);
  if (!this.testData.checkoutInfo) {
    this.testData.checkoutInfo = { firstName: '', lastName: '', postalCode: '' };
  }
  this.testData.checkoutInfo.firstName = firstName;
});

When('I enter last name {string}', async function(this: ICustomWorld, lastName: string) {
  await this.checkoutPage!.enterLastName(lastName);
  if (!this.testData.checkoutInfo) {
    this.testData.checkoutInfo = { firstName: '', lastName: '', postalCode: '' };
  }
  this.testData.checkoutInfo.lastName = lastName;
});

When('I enter postal code {string}', async function(this: ICustomWorld, postalCode: string) {
  await this.checkoutPage!.enterPostalCode(postalCode);
  if (!this.testData.checkoutInfo) {
    this.testData.checkoutInfo = { firstName: '', lastName: '', postalCode: '' };
  }
  this.testData.checkoutInfo.postalCode = postalCode;
});

When('I fill in the checkout information:', async function(this: ICustomWorld, dataTable: any) {
  const data = dataTable.rowsHash();
  this.testData.checkoutInfo = {
    firstName: data['First Name'] || data['firstName'] || '',
    lastName: data['Last Name'] || data['lastName'] || '',
    postalCode: data['Postal Code'] || data['postalCode'] || ''
  };
  await this.checkoutPage!.fillCheckoutInfo(this.testData.checkoutInfo);
});

When('I click the continue button', async function(this: ICustomWorld) {
  await this.checkoutPage!.clickContinue();
});

When('I submit the checkout information', async function(this: ICustomWorld) {
  if (this.testData.checkoutInfo) {
    await this.checkoutPage!.submitCheckoutInfo(this.testData.checkoutInfo);
  } else {
    await this.checkoutPage!.clickContinue();
  }
});

When('I click the cancel button on checkout', async function(this: ICustomWorld) {
  await this.checkoutPage!.clickCancelStepOne();
});

When('I click the finish button', async function(this: ICustomWorld) {
  await this.checkoutPage!.clickFinish();
});

When('I complete the order', async function(this: ICustomWorld) {
  await this.checkoutPage!.clickFinish();
});

When('I click back to products', async function(this: ICustomWorld) {
  await this.checkoutPage!.clickBackHome();
});

When('I leave the first name empty', async function(this: ICustomWorld) {
  await this.checkoutPage!.enterFirstName('');
});

When('I leave the last name empty', async function(this: ICustomWorld) {
  await this.checkoutPage!.enterLastName('');
});

When('I leave the postal code empty', async function(this: ICustomWorld) {
  await this.checkoutPage!.enterPostalCode('');
});

// === Then Steps ===

Then('I should be on the checkout step one page', async function(this: ICustomWorld) {
  const isOnStepOne = await this.checkoutPage!.isOnStepOne();
  expect(isOnStepOne).toBeTruthy();
});

Then('I should be on the checkout overview page', async function(this: ICustomWorld) {
  const isOnStepTwo = await this.checkoutPage!.isOnStepTwo();
  expect(isOnStepTwo).toBeTruthy();
});

Then('I should be on the checkout complete page', async function(this: ICustomWorld) {
  const isComplete = await this.checkoutPage!.isOnCompletePage();
  expect(isComplete).toBeTruthy();
});

Then('I should see the checkout error {string}', async function(this: ICustomWorld, expectedError: string) {
  await this.checkoutPage!.assertErrorMessage(expectedError);
});

Then('I should see first name is required error', async function(this: ICustomWorld) {
  await this.checkoutPage!.assertErrorMessage('First Name is required');
});

Then('I should see last name is required error', async function(this: ICustomWorld) {
  await this.checkoutPage!.assertErrorMessage('Last Name is required');
});

Then('I should see postal code is required error', async function(this: ICustomWorld) {
  await this.checkoutPage!.assertErrorMessage('Postal Code is required');
});

Then('the order summary should display the correct items', async function(this: ICustomWorld) {
  const summary = await this.checkoutPage!.getOrderSummary();
  expect(summary.items.length).toBeGreaterThan(0);
});

Then('the item total should be {string}', async function(this: ICustomWorld, expectedTotal: string) {
  const total = await this.checkoutPage!.getItemTotal();
  const expected = parseFloat(expectedTotal.replace('$', ''));
  expect(total).toBeCloseTo(expected, 2);
});

Then('the tax should be calculated correctly', async function(this: ICustomWorld) {
  const summary = await this.checkoutPage!.getOrderSummary();
  const expectedTax = Math.round(summary.itemTotal * 0.08 * 100) / 100;
  expect(summary.tax).toBeCloseTo(expectedTax, 2);
});

Then('the total should be {string}', async function(this: ICustomWorld, expectedTotal: string) {
  const expected = parseFloat(expectedTotal.replace('$', ''));
  await this.checkoutPage!.assertTotal(expected);
});

Then('I should see the order confirmation message', async function(this: ICustomWorld) {
  await this.checkoutPage!.assertOrderComplete();
});

Then('I should see {string} message', async function(this: ICustomWorld, expectedMessage: string) {
  const header = await this.checkoutPage!.getCompleteHeader();
  expect(header).toContain(expectedMessage);
});

Then('I should see the pony express image', async function(this: ICustomWorld) {
  const isVisible = await this.page!.locator('.pony_express').isVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see the dispatch message', async function(this: ICustomWorld) {
  const text = await this.checkoutPage!.getCompleteText();
  expect(text).toContain('dispatched');
});

Then('the order total should be the sum of items plus tax', async function(this: ICustomWorld) {
  const summary = await this.checkoutPage!.getOrderSummary();
  const expectedTotal = summary.itemTotal + summary.tax;
  expect(summary.total).toBeCloseTo(expectedTotal, 2);
});
