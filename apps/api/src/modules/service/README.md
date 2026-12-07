# Services
Four service slugs share validation and a MongoDB collection keyed by slug and section key. Admin: GET /api/v1/admin/services/:slug and PUT /api/v1/admin/services/:slug/:key (whatWeDo or ourCapabilities). Public: GET /api/v1/public/services/:slug. Existing local-only admin guard applies.
