# Public API documentation
Swagger UI: http://localhost:4000/docs
Only public website content endpoints will appear here. Health and admin endpoints are excluded. No content endpoint contracts have been assumed yet.

### News page (V6)

`GET /api/v1/public/news` returns the hero and all news entries. Example:

```json
{"data":{"hero":{"heading":"News","subHeading":"Latest updates","image":"http://localhost:4000/uploads/example.jpg"},"news":{"items":[{"date":"Dec 13, 2006","dateISO":"2006-12-13","heading":"Article title","description":"Long article text","image":"http://localhost:4000/uploads/example.jpg"}]}}}
```

News entries are sorted newest first; same-date entries appear newest-added first (assuming editor append order). Unsaved hero is `null`; unsaved news is `{ "items": [] }`. Home page Latest News remains separate. No admin endpoints are part of the public Swagger specification.

### Global footer (V7)

`GET /api/v1/public/footer` returns all four footer sections for every public page. No parameters are required.

```json
{"data":{"branding":{"logo":"http://localhost:4000/uploads/logo.png","description":"Company description"},"linkGroups":{"items":[{"heading":"Company","links":[{"name":"About us","url":"/about-us"}]}]},"socialMedia":{"heading":"Follow Us","items":[{"name":"Facebook","icon":"http://localhost:4000/uploads/facebook.png","url":"https://example.com/facebook"}]},"copyright":{"text":"© 2026 Al Tasnim Gulf Ltd. All rights reserved."}}}
```

Example URLs are illustrative. Link groups, nested links and social items retain saved order. Images use absolute public URLs. Unsaved branding, socialMedia and copyright return null; linkGroups returns `{ "items": [] }`. Use the same shared footer component on every React page. See Swagger for the complete schema.

## V9 — Submenu cards
Each submenu now accepts optional `description` and `image` fields in addition to required `name` and `url`. Use the existing authenticated image uploader (10 MiB maximum; PNG, JPEG, WebP, GIF). Existing records remain valid; no migration is needed. `GET /api/v1/public/menus` returns absolute image URLs, or empty strings for missing images/descriptions. Admin reads and writes use relative uploaded image paths. Array order is preserved for frontend card numbering. Login trims the username on both client and server; password remains unchanged.

## About Us page (V13)
`GET /api/v1/public/about-us` — no parameters. Returns `{data:{hero,capabilities,visionMission,values,whyUs}}`. Unsaved sections are null. Cards retain saved order. All media URLs are absolute. `highlightValue` is a string (examples: `50+`, `100%`, `ISO 9001`). Example:

```json
{"data":{"hero":{"image":"https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png","heading":"About Us","subHeading":"Our company"},"capabilities":{"mainHeading":"Capabilities","title":"Our expertise","description":"Description","image":"https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png"},"visionMission":{"visionDescription":"Vision","missionDescription":"Mission","images":["https://res.cloudinary.com/example/image/upload/v123/al-tasnim/one.png","https://res.cloudinary.com/example/image/upload/v123/al-tasnim/two.png","https://res.cloudinary.com/example/image/upload/v123/al-tasnim/three.png"]},"values":{"mainHeading":"Values","cards":[]},"whyUs":{"mainHeading":"Why Us","subHeading":"Our strengths","cards":[{"icon":"https://res.cloudinary.com/example/image/upload/v123/al-tasnim/icon.png","heading":"Experience","description":"Description","highlightValue":"50+","highlightDescription":"Years of experience"}]}}}
```
See Swagger for the complete schema. URLs and content are illustrative.
