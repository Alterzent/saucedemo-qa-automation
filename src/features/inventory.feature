@sprint-1 @inventory @products
Feature: Product Inventory Management
  As a customer browsing the SauceDemo store
  I want to view and sort products
  So that I can find items I want to purchase

  Background:
    Given I am logged in as a standard user
    And I am on the inventory page

  @critical @smoke @display
  Scenario: View all available products
    When I view the product list
    Then I should see 6 products
    And I should see product details including name, description and price
    And I should see the product image for each item

  @sorting @az
  Scenario: Sort products by name A to Z
    When I sort products by "Name (A to Z)"
    Then products should be sorted alphabetically A to Z

  @sorting @za
  Scenario: Sort products by name Z to A
    When I sort products by "Name (Z to A)"
    Then products should be sorted alphabetically Z to A

  @sorting @price
  Scenario: Sort products by price low to high
    When I sort products by "Price (low to high)"
    Then products should be sorted by price low to high

  @sorting @price
  Scenario: Sort products by price high to low
    When I sort products by "Price (high to low)"
    Then products should be sorted by price high to low

  @cart @add
  Scenario: Add single product to cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show 1
    And the product "Sauce Labs Backpack" should show "Remove" button

  @cart @add @multiple
  Scenario: Add multiple products to cart
    When I add the following products to the cart:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
      | Sauce Labs Bolt T-Shirt |
    Then the cart badge should show 3

  @cart @remove
  Scenario: Remove product from cart on inventory page
    Given I add "Sauce Labs Backpack" to the cart
    When I remove "Sauce Labs Backpack" from the cart
    Then the cart badge should not be visible
    And the product "Sauce Labs Backpack" should show "Add to cart" button

  @navigation
  Scenario: Navigate to cart from inventory
    When I click on the cart icon
    Then I should be on the cart page
