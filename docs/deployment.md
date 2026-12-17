# Al Tasnim V10 deployment

New uploads use signed Cloudinary REST requests from the backend (Node 22 native fetch, no additional SDK). No upload or delivery transformations are requested. Ensure the Cloudinary environment has no default incoming transformations or delivery optimization if original delivery is required. Existing local image references remain supported but their files must be backed up and reuploaded before migrating hosting; this release does not migrate them automatically. Replacing an image does not delete the old Cloudinary asset.

## Local development
Copy the two .env.example files to .env if not already present. Keep existing MongoDB and admin settings. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET to apps/api/.env. Never commit credentials. Run npm install and npm run dev. Upload a test image and save the section, reload and verify the public API returns the HTTPS URL.

## Render single web service
Push main to a private repository. Select Node runtime, leave Root Directory blank, build command `npm install --include=dev && npm run build`, start command `npm start`. Set the following environment variables in Render (replace example domain with the actual assigned domain):

- NODE_ENV=production
- HOST=0.0.0.0
- CMS_ORIGIN=https://your-service.onrender.com
- PUBLIC_MEDIA_BASE_URL=https://your-service.onrender.com
- PUBLIC_SITE_ORIGIN=https://your-public-website.example
- MONGODB_URI=<existing connection string>
- CLOUDINARY_CLOUD_NAME=<cloud name>
- CLOUDINARY_API_KEY=<key>
- CLOUDINARY_API_SECRET=<secret>
- ADMIN_INITIAL_PASSWORD=<only required when the database has no admin>

Do not set PORT; Render provides it. Configure MongoDB network access for the hosting service. Production CMS uses same-origin /api/v1; do not set VITE_API_BASE_URL on Render. Express serves CMS build and SPA routes; Swagger stays at /docs, health at /health. Public website remains separate. Existing password is not overwritten.

## Verification
After deploy check /health, /docs, login, page refresh, upload/save/reload, public API image URL, logout, and public website CORS. GoDaddy migration requires Node 22+ hosting, HTTPS, build/start support and updated origins. No persistent Render disk required for new Cloudinary uploads. Never delete existing local files until all referenced images have been migrated.

For multiple public websites or staging origins, set `PUBLIC_SITE_ORIGIN=https://your-public-website.example,https://staging.example`. `CMS_ORIGIN` can also contain multiple comma-separated trusted CMS origins. Public-only origins do not authorize admin writes. Restart/redeploy after changes.
