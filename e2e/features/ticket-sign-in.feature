Feature: Sign in before a ticket is submitted
  Support accepts a ticket only from a signed-in user.
  A visitor without an account uses the contact form.

  @ui @REQ-20 @REQ-21
  Scenario: A visitor who is not signed in sees the sign-in form
    Given I am not signed in
    When I open the ticket page
    Then I see the sign-in form
    And I do not see the ticket form
    And I see a link to the contact form

  @ui @REQ-21
  Scenario: A visitor without an account goes to the contact form
    Given I am not signed in
    And I am on the ticket page
    When I follow the link to the contact form
    Then I see the contact form

  @ui @REQ-22 @REQ-23
  Scenario: A signed-in user submits a ticket
    Given I am on the ticket page
    And I signed in as the admin
    When I submit a ticket with a new subject
    Then I see the message "Ticket submitted successfully!"

  @ui @REQ-24
  Scenario: A wrong password does not sign the user in
    Given I am on the ticket page
    When I sign in as the admin with a wrong password
    Then I see the message "Sign-in failed. Check your email and password."
    And I see the sign-in form
