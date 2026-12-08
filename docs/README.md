# Public API documentation
Swagger UI: http://localhost:4000/docs
Only public website content endpoints will appear here. Health and admin endpoints are excluded. No content endpoint contracts have been assumed yet.

### News page (V6)

`GET /api/v1/public/news` returns the hero and all news entries. Example:

```json
{"data":{"hero":{"heading":"News","subHeading":"Latest updates","image":"http://localhost:4000/uploads/example.jpg"},"news":{"items":[{"date":"Dec 13, 2006","dateISO":"2006-12-13","heading":"Article title","description":"Long article text","image":"http://localhost:4000/uploads/example.jpg"}]}}}
```

News entries are sorted newest first; same-date entries appear newest-added first (assuming editor append order). Unsaved hero is `null`; unsaved news is `{ "items": [] }`. Home page Latest News remains separate. No admin endpoints are part of the public Swagger specification.
