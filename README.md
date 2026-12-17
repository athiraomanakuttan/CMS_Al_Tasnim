# Al Tasnim CMS

Single Git repository with npm workspaces for CMS and API. Existing public React site remains separate.

## Local development
Requires Node.js 22.12+, npm, and a running MongoDB instance. From root: `npm install`. Copy `apps/api/.env.example` to `apps/api/.env` and `apps/cms/.env.example` to `apps/cms/.env`. Set `MONGODB_URI=mongodb://127.0.0.1:27017/al_tasnim_cms` (or your own connection string) and set `ADMIN_INITIAL_PASSWORD` to the agreed initial password in the API env (quote it if it contains `#`). Run `npm run dev`.

- CMS: http://localhost:5173/menus
- API health: http://localhost:4000/health
- Public API documentation: http://localhost:4000/docs
- Website navigation: GET http://localhost:4000/api/v1/public/menus

## Menus
Create, edit, delete parent menus and edit/add/remove children in the parent editor. Single links require a URL; dropdown parent URLs are optional. Child names and URLs are required. URLs accept root-relative paths, fragment anchors or HTTP(S) URLs. Menus are returned in creation order, submenus in editor order. All saved content is immediately public. No example records are seeded.

## Security and status
Admin routes require an authenticated single-admin session (V8). Public APIs remain unauthenticated. Dependency installation and full build/browser/database testing were unavailable in the packaging environment; syntax transpilation and standalone validation checks were performed.

## Git
Local repository initialized on main. To connect an empty remote: `git remote add origin <repository-url>` then `git push -u origin main`.

## Homepage management (v3)

Open `/home` in CMS. Each of the seven sections saves independently to MongoDB; repeatable items are added/edited/deleted within the section and changes take effect on Save section. All specified fields are required; repeatable lists may be empty. Two banner links are required. Group Figures uses one shared image and one common description. Uploaded PNG/JPEG/WebP/GIF images (max 10 MB) are stored on disk. Set `UPLOAD_DIR` to persistent storage and `PUBLIC_MEDIA_BASE_URL` to the public API origin in deployment; back up both MongoDB and the upload directory. Unused uploads are not automatically removed. Authentication is now provided by V8.

Public endpoints (Swagger `/docs`):
- `GET /api/v1/public/home` — all seven sections; unsaved sections null, latestNews.items empty if no news.
- `GET /api/v1/public/home?limit=3` — same response, only latest three news items.
- `GET /api/v1/public/home/latest-news?limit=3` — news array only.

Limit is optional, integer 1–500, defaults to all entries. News ordered by date descending, newest added first for ties. Dates use YYYY-MM-DD. Other sections preserve editor order. Public image URLs are absolute. Internal admin routes and image upload are not included in public Swagger. No actual homepage data seeded because source content not supplied.

## Contact page management (v4)

Open `/contact`. Four independently saved sections: Banner (image, heading), Get in touch (heading, image, company name, location, email, website, contact number), Enquiry (heading, subheading, location, telephone, email, website), and What we can help with (repeatable labels, up to 500). Contact details are plain text, including phone numbers, to preserve formatting. All listed fields are required; the option list may be empty. The shared image uploader and section editor are also used by Home. No actual contact data is seeded.

`GET /api/v1/public/contact` returns all four sections. Unsaved single sections are null; help options default to `{ "items": [] }`. Options retain editor order and image URLs are absolute. Public Swagger includes only the GET endpoint. This manages enquiry page content, not visitor enquiry submissions or email delivery.

## V5 — Al Tasnim Services
Four independent editors at `/services/service-1` through `/services/service-4`. Each has What We Do and Our Capabilities sections, saved independently. Numbered cards are sorted ascending in public responses; ties and additional cards preserve editor order. All fields are required; numbers are non-negative integers. Existing limits and image upload implementation are reused (500 entries/group, 10 MB/image, 1 MB JSON request). Public endpoint: `GET /api/v1/public/services/{slug}`. Swagger: `/docs`. The favicon uses the existing logo symbol; desktop sidebar and main content scroll independently. No migration of existing content is needed.

## V6 — News and image validation

News is a separate CMS page with Hero and repeatable News sections. Public GET `/api/v1/public/news` returns `{data:{hero,news:{items}}}`; articles are newest first, with `date` formatted as `Dec 13, 2006` and `dateISO` for machine use. Dates are stored as ISO calendar dates. News descriptions accept up to 100,000 characters per item, subject to the existing 1 MB total JSON request limit. Home latest news remains independent to preserve its existing link fields and API contract.

All image fields use the shared editor and upload endpoint. The existing 10 MiB per-image cap is enforced in the browser and on the server; oversized requests return HTTP 413 with a JSON error. Empty files and unsupported image types are rejected. Existing media are not altered.

### V7 — Footer
The Footer sidebar module has four independent editors: Logo & Description, Link Sections (repeatable groups with nested links), Social Media (heading and repeatable name/icon/URL), and Copyright. Uses the existing shared upload validation (10 MB, PNG/JPEG/WebP/GIF), section save, and authenticated admin middleware. Public GET `/api/v1/public/footer` is documented in Swagger. No existing content migration or website frontend changes are required. Enter actual footer link destinations and upload logo/icons through CMS; examples are not seeded.

## V8 — Single administrator authentication
Username: `altasnimAdmin`. On first startup only, set `ADMIN_INITIAL_PASSWORD` to the agreed initial password in `apps/api/.env` (use double quotes for passwords containing `#`). The password is salted and hashed using Node scrypt, persisted in MongoDB, and never stored in source. Once the account exists, remove the bootstrap variable; changing it does not override the database password. There is no registration or user management. Change password requires the current password and matching new password (12–128 characters); success invalidates the session and requires login again. Sign out revokes the session. Only one active session is supported; a new login invalidates the previous one. Sessions expire after eight hours. Login and password changes have in-process global attempt throttling (10 attempts per 15 minutes; resets on restart).

All `/api/v1/admin/*` content routes and uploads require authentication. Auth endpoints are excluded from public Swagger. Cookies are HttpOnly and SameSite=Strict, Secure in production; CMS and API must be deployed on the same site (e.g. sibling HTTPS subdomains), and `CMS_ORIGIN` must include the exact CMS origin. Local development uses localhost on both ports; do not mix localhost and 127.0.0.1 in browser URLs. Set `NODE_ENV=production`, `HOST=0.0.0.0` behind HTTPS in production. For multiple API instances use a shared rate limiter. A forgotten-password recovery flow is not exposed publicly; use a controlled database maintenance procedure if needed.

## V9 — Submenu cards
Each submenu now accepts optional `description` and `image` fields in addition to required `name` and `url`. Use the existing authenticated image uploader (10 MiB maximum; PNG, JPEG, WebP, GIF). Existing records remain valid; no migration is needed. `GET /api/v1/public/menus` returns absolute image URLs, or empty strings for missing images/descriptions. Admin reads and writes use relative uploaded image paths. Array order is preserved for frontend card numbering. Login trims the username on both client and server; password remains unchanged.

## V10
Cloudinary original-image uploads and single-service production setup: see [deployment guide](docs/deployment.md).

## V11 — Home banner descriptions and service heroes
Each Home banner now has an optional description (up to 20,000 characters) between its title and image. Both existing links are retained. Existing banner records without a description return an empty string in admin and public reads; no database migration is necessary.

All four service pages now have an independent Hero section (image, heading and subheading, all required). Existing What We Do and Our Capabilities sections and sorting are unchanged. GET `/api/v1/public/services/{slug}` includes `hero`, which is null until saved. The shared Cloudinary uploader and 10 MiB image limit remain unchanged. Swagger `/docs` reflects the additive API fields.

### V12 — Collapsible repeatable content
Existing repeatable entries start collapsed; new entries open automatically. Each group has Expand all / Collapse all, with titles derived from entry content. Nested editors remain mounted while collapsed; removing a row preserves sibling identity. Native invalid fields open ancestor cards, and failed section saves reveal cards for inspection. Menu listing and submenu editing use the same card component. No API or database changes.

### V13 — About Us
Five independently saved sections: Hero (image, heading, subheading); Capabilities (main heading, title, description, image); Vision & Mission (two descriptions and exactly three images); Values (main heading and repeatable icon/heading/description cards); Why Us (main heading, subheading, repeatable icon/heading/description/highlight value/highlight description cards). Highlight values are strings, not numbers. All listed fields are required; card arrays may be empty and retain saved order (500 entries maximum per group). The shared collapsible editor, authenticated Cloudinary uploader and 10 MiB validation are reused. GET `/api/v1/public/about-us` returns all five sections, null until saved; documented in Swagger. No migration or content seeding required.

### V14 — Projects
Five independently saved sections: Hero, Mining Infrastructure, Our Project Development Scope, Case Studies and Track Record. Case Studies has repeatable detail and highlight cards. Track Record has numbered cards and repeatable project tabs with nested statistic cards. Our role, detailed description heading and detailed description are optional per project; other scalar fields are required. Numeric cards sort ascending in public reads; ties and other lists retain saved order. Repeatable arrays may be empty, maximum 500 per group, subject to the existing 1 MB section JSON limit. The existing authenticated Cloudinary uploader, 10 MiB image validation and collapsible cards are reused. Public GET `/api/v1/public/projects` returns all five sections (null until saved); optional text returns empty strings. Swagger `/docs` includes schema and example. No existing data migration; enter content through CMS. Public React layout, tab switching and Show More/Less remain frontend responsibilities.

### V15: Public website CORS
`PUBLIC_SITE_ORIGIN` accepts comma-separated origins, e.g. `http://localhost:3000,http://localhost:5174`. Whitespace and trailing slashes are removed, and duplicates are ignored. As of V16, `CMS_ORIGIN` also accepts comma-separated CMS origins for admin write-origin protection. Restart the API after changing environment variables. No wildcard is enabled.

### V16: Capabilities and multiple CMS origins
Five independent sections at `/api/v1/public/capabilities`: hero, integratedCapabilities, projectSupport, resources, operationalCapacity. Integrated cards sort numerically; other lists preserve saved order. Nested list items use `{text}`. Unsaved sections return null. Optional capacity fields return empty strings. Existing 500-entry group and 1 MB section request limits apply.

`CMS_ORIGIN=http://localhost:5173,http://localhost:5174` supports both CMS origins. Public-only origins do not authorize admin writes. Keep the CMS allowlist restricted to trusted CMS deployments. Restart after changes.

## V17 — Banner And Meta Tags

A dedicated CMS menu lists the ten implemented website pages (Home, About Us, Services 1–4, Capabilities, Projects, News, Contact Us). Search and Edit open individual metadata forms. Existing banners remain in their original page content editors, accessible via the edit-page link. Footer and navigation are shared components, not standalone SEO pages; Our Portfolio can be registered when implemented.

Public GET `/api/v1/public/seo/:slug` returns `{data:{slug,title,keywords,description,otherMetaTags}}`. Slugs: `home`, `about-us`, `service-1` through `service-4`, `capabilities`, `projects`, `news`, `contact`. Empty metadata is returned for known unsaved pages; unknown slugs return 404. The frontend must apply the metadata to the document head (prefer server-rendered/prerendered metadata for search and social crawlers). Use DOM attributes or framework metadata APIs, never `innerHTML`. Other meta tags are structured `name`/`property` + key + content; executable scripts and raw markup are intentionally unsupported. Analytics scripts should be configured separately in trusted frontend code. Existing page APIs are unchanged.
