Feature: Landing page and navigation
  The landing page welcomes a visitor and links to every section of the Support Portal.

  @ui @REQ-1
  Scenario: The landing page shows the welcome heading and a card for each section
    When the visitor opens the "Home" page
    Then the page heading is "TSQR Support Portal"
    And the page shows the card "Apps"
    And the page shows the card "Uptime"
    And the page shows the card "Tickets"
    And the page shows the card "About Us"
    And the page shows the card "Contact"

  @ui @REQ-2
  Scenario Outline: The navigation bar opens the page of the link <link>
    Given the visitor is on the "Home" page
    When the visitor selects "<link>" in the navigation bar
    Then the page heading is "<heading>"
    And the address ends with "<path>"

    Examples:
      | link     | heading         | path      |
      | Apps     | Applications    | /apps     |
      | Uptime   | Service Uptime  | /uptime   |
      | Tickets  | Support Tickets | /tickets  |
      | About Us | About Us        | /about-us |
      | Contact  | Contact Us      | /contact  |
