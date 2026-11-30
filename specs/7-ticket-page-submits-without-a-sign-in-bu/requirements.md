# Requirements

- REQ-1 (state): While no user is signed in, the support portal shall show a sign-in form instead of the ticket form on the ticket page.
- REQ-2 (state): While no user is signed in, the support portal shall show a link from the ticket page to the contact form.
- REQ-3 (event): When a user signs in with valid credentials on the ticket page, the support portal shall show the ticket form.
- REQ-4 (complex): While a user is signed in, when the user submits a ticket, the support portal shall send the ticket to /api/tickets with the user's access token as a bearer token.
- REQ-5 (unwanted): If the sign-in is rejected, then the support portal shall show the message 'Sign-in failed. Check your email and password.' and keep the sign-in form.
- REQ-6 (unwanted): If the ticket submission returns 401, then the support portal shall sign the user out and show the message 'Your session ended. Please sign in again.'
- REQ-7 (ubiquitous): The support portal shall not send the access token to /api/auth/ URLs or to URLs outside /api/.
- REQ-8 (state): While no user is signed in, the support portal shall not send a ticket submission request.
