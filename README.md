# FindIt — Lost & Found Platform

A responsive front-end prototype for a campus lost-and-found platform, built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Download and extract the project.
2. Open `index.html` in a browser.
3. No build tools or dependencies are required.

## Included
- Responsive landing page and item board
- Demo lost/found listings
- Search by keyword, category and location
- Lost / Found / All tabs
- Report form with basic validation
- New reports saved in browser `localStorage`
- Empty state, toast messages and mobile navigation

## Important prototype limitations
This is a front-end-only prototype. Data is stored in the current browser using `localStorage`; it is not shared between users or devices. Login, admin approval, real ownership verification, secure contact handling, server-side image uploads and MySQL persistence still need a PHP backend.

## Suggested next development steps
1. Create the MySQL database and tables (`users`, `items`, `claims`, `notifications`, `item_history`).
2. Add PHP registration/login with password hashing and sessions.
3. Replace localStorage data operations with PHP endpoints.
4. Add claim submission and an admin verification workflow.
5. Add secure image upload validation and server-side authorization.
