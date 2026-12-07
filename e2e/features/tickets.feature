Feature: Support tickets
  A signed-in user sees the recent tickets of the community and submits a support ticket.

  @ui @REQ-5
  Scenario: The tickets page lists recent tickets
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    Then the page heading is "Support Tickets"
    And the page shows the text "Recent Tickets"
    And the recent tickets list shows at least one ticket

  @ui @REQ-6
  Scenario: The ticket form offers the four categories
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    Then the category list offers "Bug Report"
    And the category list offers "Feature Request"
    And the category list offers "Access Issue"
    And the category list offers "General Inquiry"

  @ui @REQ-7
  Scenario: A submitted ticket appears in the recent tickets list
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    When the visitor enters a unique ticket subject in the field "Subject"
    And the visitor selects "Access Issue" in the field "Category"
    And the visitor enters "The login check of the e2e suite." in the field "Description"
    And the visitor presses the button "Submit Ticket"
    Then the recent tickets list shows the unique ticket subject

  @ui @REQ-8
  Scenario: A submitted ticket shows the success message
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    When the visitor enters a unique ticket subject in the field "Subject"
    And the visitor enters "The success message check of the e2e suite." in the field "Description"
    And the visitor presses the button "Submit Ticket"
    Then the page shows the message "Ticket submitted successfully!"

  @ui @REQ-9
  Scenario: The ticket form is cleared after a submission
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    When the visitor enters a unique ticket subject in the field "Subject"
    And the visitor enters "The form reset check of the e2e suite." in the field "Description"
    And the visitor presses the button "Submit Ticket"
    Then the page shows the message "Ticket submitted successfully!"
    And the field "Subject" is empty
    And the field "Description" is empty

  @ui @REQ-10
  Scenario: An incomplete ticket form shows no message
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    When the visitor enters "Subject without a description" in the field "Subject"
    And the visitor presses the button "Submit Ticket"
    Then the page shows no form message

  @ui @REQ-11
  Scenario: A rejected ticket submission shows the failure message
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    And the API rejects submissions to "/api/tickets"
    When the visitor enters "Rejected ticket" in the field "Subject"
    And the visitor enters "The service answers with an error." in the field "Description"
    And the visitor presses the button "Submit Ticket"
    Then the page shows the message "Failed to submit ticket. Please try again."
