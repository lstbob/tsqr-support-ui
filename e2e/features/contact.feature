Feature: Contact page
  A visitor finds the contact details and sends a message to the support team of a community.

  @ui @REQ-14
  Scenario: The contact page shows the contact details
    When the visitor opens the "Contact" page
    Then the page heading is "Contact Us"
    And the page shows the contact card "Email"
    And the page shows the contact card "Office"
    And the page shows the contact card "Hours"
    And the page shows the e-mail link "support@tsqr-platform.com"

  @ui @REQ-15
  Scenario: A sent contact message shows the success message
    Given the visitor is on the "Contact" page
    When the visitor selects "Sofia Community Center" in the field "Community"
    And the visitor enters "E2E Visitor" in the field "Name"
    And the visitor enters "e2e.visitor@example.com" in the field "Email"
    And the visitor enters "This is a message from the e2e suite." in the field "Message"
    And the visitor presses the button "Send Message"
    Then the page shows the message "Message sent!"

  @ui @REQ-16
  Scenario: An incomplete contact form shows no message
    Given the visitor is on the "Contact" page
    When the visitor enters "E2E Visitor" in the field "Name"
    And the visitor enters "e2e.visitor@example.com" in the field "Email"
    And the visitor presses the button "Send Message"
    Then the page shows no form message

  @ui @REQ-17
  Scenario: A rejected contact message shows the failure message
    Given the visitor is on the "Contact" page
    And the API rejects submissions to "/api/contact"
    When the visitor selects "Sofia Community Center" in the field "Community"
    And the visitor enters "E2E Visitor" in the field "Name"
    And the visitor enters "e2e.visitor@example.com" in the field "Email"
    And the visitor enters "The service answers with an error." in the field "Message"
    And the visitor presses the button "Send Message"
    Then the page shows the message "Failed to send message. Please try again."

  @ui @REQ-25
  Scenario: A contact form without a community is not sent
    Given the visitor is on the "Contact" page
    When the visitor enters "E2E Visitor" in the field "Name"
    And the visitor enters "e2e.visitor@example.com" in the field "Email"
    And the visitor enters "A message without a community." in the field "Message"
    And the visitor presses the button "Send Message"
    Then the page shows no form message
