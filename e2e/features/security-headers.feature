Feature: Security response headers
  The Support Portal sends each security header one time on every response.

  @ui
  Scenario Outline: The response for <path> has the security headers
    When a client requests "<path>"
    Then the response status is <status>
    And the response has these headers one time each
      | Content-Security-Policy | frame-ancestors 'none'          |
      | X-Content-Type-Options  | nosniff                         |
      | Referrer-Policy         | strict-origin-when-cross-origin |
    And the report-only content policy allows only resources of the portal
    And the response has no header "Strict-Transport-Security"

    Examples:
      | path         | status |
      | /            | 200    |
      | /contact     | 200    |
      | /favicon.ico | 200    |
      | /api/tickets | 401    |
