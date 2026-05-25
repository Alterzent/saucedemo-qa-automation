@sprint-1 @checkout @purchase
Feature: Checkout Process
  As a customer ready to purchase
  I want to complete the checkout process
  So that I can successfully place my order

  Background:
    Given I am logged in as a standard user
    And I have added "Sauce Labs Backpack" to the cart
    And I go to the cart
    And I proceed to checkout

  @smoke @critical @happy-path
  Scenario: Complete checkout with valid information
    When I fill in the checkout information:
      | First Name  | John    |
      | Last Name   | Doe     |
      | Postal Code | 12345   |
    And I click the continue button
    Then I should be on the checkout overview page
    When I click the finish button
    Then I should be on the checkout complete page
    And I should see "Thank you for your order" message

  @validation @required
  Scenario: Checkout fails with missing first name
    When I leave the first name empty
    And I enter last name "Doe"
    And I enter postal code "12345"
    And I click the continue button
    Then I should see first name is required error

  @validation @required
  Scenario: Checkout fails with missing last name
    When I enter first name "John"
    And I leave the last name empty
    And I enter postal code "12345"
    And I click the continue button
    Then I should see last name is required error

  @validation @required
  Scenario: Checkout fails with missing postal code
    When I enter first name "John"
    And I enter last name "Doe"
    And I leave the postal code empty
    And I click the continue button
    Then I should see postal code is required error

  @navigation @cancel
  Scenario: Cancel checkout returns to cart
    When I click the cancel button on checkout
    Then I should be on the cart page

  @overview @summary
  Scenario: Checkout overview displays order summary
    Given I have valid checkout information
    When I submit the checkout information
    Then I should be on the checkout overview page
    And the order summary should display the correct items
    And the tax should be calculated correctly
    And the order total should be the sum of items plus tax

  @complete @confirmation
  Scenario: Order complete page shows confirmation
    When I fill in the checkout information:
      | First Name  | Jane    |
      | Last Name   | Smith   |
      | Postal Code | 54321   |
    And I click the continue button
    And I click the finish button
    Then I should see the order confirmation message
    And I should see the pony express image
    And I should see the dispatch message

  @navigation @back-home
  Scenario: Return to products after order complete
    When I fill in the checkout information:
      | First Name  | Test    |
      | Last Name   | User    |
      | Postal Code | 00000   |
    And I click the continue button
    And I click the finish button
    And I click back to products
    Then I should be back on the inventory page
