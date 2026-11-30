Feature: Bearer token on Support requests

  @unit @REQ-23
  Scenario: The ticket submission carries the access token
    Given the user signed in and got an access token
    When the portal sends a ticket to Support
    Then the request has the access token as a bearer token

  @unit @REQ-26
  Scenario: The sign-in request carries no access token
    Given the user signed in and got an access token
    When the portal sends a sign-in request
    Then the request has no bearer token

  @unit @REQ-26
  Scenario: A request outside the API carries no access token
    Given the user signed in and got an access token
    When the portal requests a URL outside the API
    Then the request has no bearer token

  @unit @REQ-27
  Scenario: No ticket is sent while signed out
    Given no user is signed in
    When the user submits a ticket
    Then the portal sends no ticket request

  @unit @REQ-25
  Scenario: An expired session returns the user to the sign-in form
    Given the user signed in and got an access token
    And Support rejects the access token
    When the user submits a ticket
    Then the user is signed out
    And the portal shows the message "Your session ended. Please sign in again."

  @unit @REQ-24
  Scenario: A rejected sign-in keeps the user signed out
    Given no user is signed in
    When the user signs in and the sign-in is rejected
    Then the user is not signed in
    And the portal shows the message "Sign-in failed. Check your email and password."
