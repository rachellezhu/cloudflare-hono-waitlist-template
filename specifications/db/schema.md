## Database SQLite, Cloudflare D1

### Table

- subscribers:

| Column             | Type                    |
| ------------------ | ----------------------- |
| email              | text, unique            |
| created_at         | timestamp               |
| updated_at         | timestamp               |
| device             | text: mobile or desktop |
| email_verified     | timestamp               |
| unsubscribed       | timestamp               |
| confirmation_token | text                    |
