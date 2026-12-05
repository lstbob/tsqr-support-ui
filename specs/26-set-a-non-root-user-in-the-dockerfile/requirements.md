# Requirements

- REQ-1 (ubiquitous): The tsqr-support-ui image shall run its main process as the nginx user (uid 101) when started without the --user option.
- REQ-2 (event): When the tsqr-support-ui image starts alone as a non-root user, the tsqr-support-ui image shall answer GET / with HTTP status 200 on port 80.
- REQ-3 (ubiquitous): The tsqr-support-ui image shall pass the e2e suite of the tsqr-support-ui repository.
