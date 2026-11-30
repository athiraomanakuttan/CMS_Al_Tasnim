# Al Tasnim CMS

Single Git repository with npm workspaces for CMS and API. Existing public React site remains separate.

## Local development
Requires Node.js 22.12+, npm, and a running MongoDB instance. From root: `npm install`. Copy `apps/api/.env.example` to `apps/api/.env` and `apps/cms/.env.example` to `apps/cms/.env`. Set `MONGODB_URI=mongodb://127.0.0.1:27017/al_tasnim_cms` (or your own connection string) and `ENABLE_LOCAL_ADMIN=true` in the API env. Run `npm run dev`.

- CMS: http://localhost:5173/menus
- API health: http://localhost:4000/health
- Public API documentation: http://localhost:4000/docs
- Website navigation: GET http://localhost:4000/api/v1/public/menus

## Menus
Create, edit, delete parent menus and edit/add/remove children in the parent editor. Single links require a URL; dropdown parent URLs are optional. Child names and URLs are required. URLs accept root-relative paths, fragment anchors or HTTP(S) URLs. Menus are returned in creation order, submenus in editor order. All saved content is immediately public. No example records are seeded.

## Security and status
Admin routes are explicitly opt-in, loopback-only development routes; disabled in production. The API binds to loopback when local admin mode is enabled. Authentication/authorization must be implemented before deployment. Other CMS modules remain placeholders. Dependency installation and full build/browser/database testing were unavailable in the packaging environment; syntax transpilation and standalone validation checks were performed.

## Git
Local repository initialized on main. To connect an empty remote: `git remote add origin <repository-url>` then `git push -u origin main`.
