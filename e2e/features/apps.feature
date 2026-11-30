Feature: Apps page
  The apps page lists the applications of the TSQR Platform.

  @ui @REQ-3
  Scenario: The apps page lists the catalogue with name and description
    When the visitor opens the "Apps" page
    Then the page heading is "Applications"
    And the page lists the app "Tool Library" with the description "Browse, search, and manage the tool catalog across all locations."
    And the page lists the app "Reservations" with the description "Manage tool reservations, waitlists, and pickup confirmations."
    And the page lists the app "Support Portal" with the description "This support portal — submit tickets and monitor platform health."

  @ui @REQ-4
  Scenario: An app with the status Coming Soon shows the badge
    When the visitor opens the "Apps" page
    Then the app "Admin Dashboard" shows the badge "Coming Soon"
