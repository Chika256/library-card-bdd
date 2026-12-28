Feature: Apply for a library card
  As a resident
  I want to apply for a library card online
  So that I do not have to visit the library in person

  Background:
    Given I am on the application page

  @story-1
  Scenario: Successful application
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "IG8 7AD" as my postcode
    And I submit the application
    Then I see the confirmation page
    And I get a reference number starting with "LIB-"

  @story-2
  Scenario: Submitting an empty form
    When I submit the application
    Then I see the error "Enter your full name"
    And I see the error "Enter your email address"
    And I see the error "Enter your postcode"

  @story-2
  Scenario Outline: Rejecting invalid details
    When I enter "Chika Edaki" as my full name
    And I enter "<email>" as my email address
    And I enter "<postcode>" as my postcode
    And I submit the application
    Then I see the error "<error>"
    And I do not see the confirmation page

    Examples:
      | email             | postcode | error                                        |
      | not-an-email      | IG8 7AD  | Enter an email address in the correct format |
      | chika@example.com | 12345    | Enter a real UK postcode                     |
