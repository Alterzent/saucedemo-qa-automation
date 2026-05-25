@sprint-1 @smoke @authentication
Feature: User Authentication
  As a registered user of the SauceDemo e-commerce platform
  I want to securely access my account
  So that I can shop and manage my orders

  Background:
    Given I am on the login page

  @critical @positive
  Scenario: Successful login with valid standard user credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be logged in successfully
    And I should see the inventory page

  @critical @negative
  Scenario: Failed login with locked out user
    When I login as a locked out user
    Then I should see the locked out error message
    And I should remain on the login page

  @negative @validation
  Scenario: Failed login with invalid credentials
    When I login with username "invalid_user" and password "wrong_password"
    Then I should see an error message
    And I should remain on the login page

  @negative @validation
  Scenario: Login attempt with empty username
    When I enter password "secret_sauce"
    And I click the login button
    Then I should see username is required error

  @negative @validation
  Scenario: Login attempt with empty password
    When I enter username "standard_user"
    And I click the login button
    Then I should see password is required error

  @positive @logout
  Scenario: User can logout successfully
    Given I am logged in as a standard user
    When I logout
    Then I should be on the login page
