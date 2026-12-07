Feature: Service uptime
  The uptime page shows the state of the services and the incident history.

  @ui @REQ-12
  Scenario: The uptime page lists the monitored services
    When the visitor opens the "Uptime" page
    Then the page heading is "Service Uptime"
    And the page shows the service "Tool Library API"
    And the page shows the service "Notification Service"
    And the page shows the service "Postgres Database"

  @ui @REQ-13
  Scenario: The uptime page shows the incident history table to a signed-in user
    Given the visitor is on the "Tickets" page
    And the visitor signs in as the admin
    When the visitor selects "Uptime" in the navigation bar
    Then the page shows the section "Incident History"
    And the incident table has the column "Date"
    And the incident table has the column "Service"
    And the incident table has the column "Duration"
    And the incident table has the column "Status"
    And the incident table has a row for "Notification Service" that lasted "134m"
