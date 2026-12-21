# Security

- No secrets, logins, cookies or tracking. `.env*` files are git-ignored in case that changes.
- The form sends nothing to a server; it opens the visitor's own email app. All values are URL-encoded.
- The repository is public. Never commit the client's CV or other source documents: they hold personal details such as
  date of birth and phone number. PDF and Word files in the project root are git-ignored.
- Publish only contact details and photos the client has agreed to.
- If something private is committed, remove it from history, not just from the latest version, and tell the client.
