@story-4
Feature: Use the form with a keyboard or a screen reader
  As a resident who uses a keyboard or a screen reader
  I want the form to work with the way I use the web
  So that I can apply without asking someone for help

  Background:
    Given I am on the application page

  @accessibility
  Scenario: The form has no detectable accessibility failures
    Then the page has no accessibility violations

  @accessibility
  Scenario: The error page has no detectable accessibility failures
    When I submit the application
    Then I see the error "Enter your full name"
    And the page has no accessibility violations

  @accessibility
  Scenario: The confirmation page has no detectable accessibility failures
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "IG8 7AD" as my postcode
    And I enter a date of birth for someone aged 25
    And I submit the application
    Then I see the confirmation page
    And the page has no accessibility violations

  Scenario: Focus moves to the error summary
    When I submit the application
    Then the error summary has keyboard focus

  Scenario Outline: Each error links to its field
    When I submit the application
    And I follow the error "<error>"
    Then the "<field>" field has keyboard focus
    And the "<field>" field is described by the error "<error>"

    Examples:
      | error                    | field         |
      | Enter your full name     | Full name     |
      | Enter your email address | Email address |
      | Enter your postcode      | Postcode      |
      | Enter your date of birth | Day           |

  @bug-11
  Scenario: Every date of birth box says what is wrong
    When I submit the application
    Then the "Date of birth" group is described by "For example, 27 3 1998"
    And the "Day" field is described by the error "Enter your date of birth"
    And the "Month" field is described by the error "Enter your date of birth"
    And the "Year" field is described by the error "Enter your date of birth"

  Scenario: Applying with only a keyboard
    When I press Tab and type "Chika Edaki" in the "Full name" field
    And I press Tab and type "chika@example.com" in the "Email address" field
    And I press Tab and type "IG8 7AD" in the "Postcode" field
    And I press Tab and type "27" in the "Day" field
    And I press Tab and type "3" in the "Month" field
    And I press Tab and type "1998" in the "Year" field
    And I press Enter
    Then I see the confirmation page
    And the confirmation heading has keyboard focus
