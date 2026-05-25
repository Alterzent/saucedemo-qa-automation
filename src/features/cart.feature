@sprint-1 @cart @shopping
Feature: Shopping Cart Management
  As a customer with items in my cart
  I want to manage my shopping cart
  So that I can review and modify my purchases before checkout

  Background:
    Given I am logged in as a standard user

  @smoke @display
  Scenario: View cart with items
    Given I have added "Sauce Labs Backpack" to the cart
    When I go to the cart
    Then I should be on the cart page
    And I should see "Sauce Labs Backpack" in my cart
    And the cart should display product name, price and quantity

  @critical @display
  Scenario: Cart displays correct item count
    Given I have 3 item(s) in my cart
    When I navigate to the cart page
    Then my cart should contain 3 item(s)

  @remove @single
  Scenario: Remove single item from cart
    Given I have added "Sauce Labs Backpack" to the cart
    And I have added "Sauce Labs Bike Light" to the cart
    When I go to the cart
    And I remove "Sauce Labs Backpack" from my cart
    Then my cart should contain 1 item(s)
    And I should not see "Sauce Labs Backpack" in my cart
    And I should see "Sauce Labs Bike Light" in my cart

  @remove @all
  Scenario: Remove all items from cart
    Given I have 2 item(s) in my cart
    When I go to the cart
    And I remove all items from my cart
    Then my cart should be empty

  @navigation @continue
  Scenario: Continue shopping returns to inventory
    Given I have items in my cart
    When I go to the cart
    And I click continue shopping
    Then I should be back on the inventory page

  @navigation @checkout
  Scenario: Proceed to checkout from cart
    Given I have items in my cart
    When I go to the cart
    And I click checkout
    Then I should be on the checkout step one page

  @empty
  Scenario: View empty cart
    Given my cart is empty
    When I navigate to the cart page
    Then my cart should be empty

  @quantity
  Scenario: Cart shows correct quantity for items
    Given I have added "Sauce Labs Backpack" to the cart
    When I go to the cart
    Then the cart item quantity should be "1"
