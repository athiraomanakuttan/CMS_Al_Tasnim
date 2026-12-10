# Services
Four service slugs share validation and a MongoDB collection keyed by slug and section key. Admin: GET /api/v1/admin/services/:slug and PUT /api/v1/admin/services/:slug/:key (hero, whatWeDo or ourCapabilities). Public: GET /api/v1/public/services/:slug. Authenticated admin guard applies. Hero is independently saved per slug; unsaved hero returns null.
