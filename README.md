# Al Tasnim CMS

A single Git repository with npm workspaces for CMS and API. Existing public React site remains separate.

## Start
Requires Node.js 22.12+ and npm. From root: `npm install`, then `npm run dev`. Optional: copy each app’s `.env.example` to `.env` in that app. MongoDB is optional for the scaffold, but will be required for content persistence.

- CMS: http://localhost:5173
- API health: http://localhost:4000/health
- Public API documentation: http://localhost:4000/docs

## Status
Navigation and module placeholders only. No authentication, database models, CRUD, or public content contracts yet. Admin API is intentionally disabled. Do not deploy this scaffold as a production CMS.

## Git
Local repository initialized on main. To connect an empty remote: `git remote add origin <repository-url>` then `git push -u origin main`.

## Next
Review the existing React source and map page content, then implement schemas, authentication, media and public endpoints.
