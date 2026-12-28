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
    And I enter a date of birth for someone aged 25
    And I submit the application
    Then I see the confirmation page
    And I get a reference number starting with "LIB-"

  @story-2 @story-3
  Scenario: Submitting an empty form
    When I submit the application
    Then I see the error "Enter your full name"
    And I see the error "Enter your email address"
    And I see the error "Enter your postcode"
    And I see the error "Enter your date of birth"

  @story-1 @bug-5
  Scenario Outline: Accepting a valid postcode however it is spaced
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "<postcode>" as my postcode
    And I enter a date of birth for someone aged 25
    And I submit the application
    Then I see the confirmation page

    Examples:
      | postcode |
      | IG87AD   |
      | IG8  7AD |
      | IG8-7AD  |

  @story-2
  Scenario Outline: Rejecting invalid details
    When I enter "Chika Edaki" as my full name
    And I enter "<email>" as my email address
    And I enter "<postcode>" as my postcode
    And I enter a date of birth for someone aged 25
    And I submit the application
    Then I see the error "<error>"
    And I do not see the confirmation page

    Examples:
      | email              | postcode | error                                        |
      | not-an-email       | IG8 7AD  | Enter an email address in the correct format |
      | chika@example..com | IG8 7AD  | Enter an email address in the correct format |
      | chika@example.com, | IG8 7AD  | Enter an email address in the correct format |
      | chika@example.com  | 12345    | Enter a real UK postcode                     |

  @story-3
  Scenario: Rejecting applicants under 16
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "IG8 7AD" as my postcode
    And I enter a date of birth for someone aged 15
    And I submit the application
    Then I see the error "You must be 16 or over to apply"
    And I do not see the confirmation page

  @story-3
  Scenario: Accepting someone on their 16th birthday
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "IG8 7AD" as my postcode
    And I enter a date of birth for someone who turns 16 today
    And I submit the application
    Then I see the confirmation page

  @story-3
  Scenario: Rejecting someone the day before their 16th birthday
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "IG8 7AD" as my postcode
    And I enter a date of birth for someone who turns 16 tomorrow
    And I submit the application
    Then I see the error "You must be 16 or over to apply"
    And I do not see the confirmation page

  @story-3
  Scenario: Rejecting a date that does not exist
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "IG8 7AD" as my postcode
    And I enter "31/02/2000" as my date of birth
    And I submit the application
    Then I see the error "Date of birth must be a real date"
    And I do not see the confirmation page

  @story-3 @bug-7
  Scenario: Rejecting a mistyped year of birth
    When I enter "Chika Edaki" as my full name
    And I enter "chika@example.com" as my email address
    And I enter "IG8 7AD" as my postcode
    And I enter "27/03/1098" as my date of birth
    And I submit the application
    Then I see the error "Date of birth must be in the last 120 years"
    And I do not see the confirmation page
