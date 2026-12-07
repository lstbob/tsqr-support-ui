# Requirements
- REQ-1 (ubiquitous): The contact form shall show a "Community" list with the communities from `GET /api/communities`.
- REQ-2 (event): When a visitor sends the contact form, the support portal shall send the selected community as `communityId`.
- REQ-3 (unwanted): If no community is selected, then the contact form shall not send the message.
- REQ-4 (ubiquitous): The e2e scenarios for the recent tickets (REQ-5) and the incident history (REQ-13) shall sign in a user who has a community, because tsqr-support#19 makes these lists private to a community.

