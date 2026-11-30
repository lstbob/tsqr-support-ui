Feature: About us page
  The about us page describes the platform and the team.

  @ui @REQ-18
  Scenario: The about us page shows the mission, platform and team sections
    When the visitor opens the "About Us" page
    Then the page heading is "About Us"
    And the page shows the section "Our Mission"
    And the page shows the section "Platform"
    And the page shows the section "The Team"
    And the page shows the text "TSQR (Tool Sharing & Quick Reservation)"

  @ui @REQ-19
  Scenario: The about us page lists the team members with their roles
    When the visitor opens the "About Us" page
    Then the page lists the team member "Lyuben Bobchev" with the role "Lead Developer"
    And the page lists the team member "Support Team" with the role "Customer Success"
    And the page lists the team member "Operations" with the role "Infrastructure & DevOps"
