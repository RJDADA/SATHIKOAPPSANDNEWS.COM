# Team Nepestro Admin Console

A responsive React admin dashboard for the Team Nepestro operations team.

The dashboard currently uses sample data. It does not include authentication or a
connected data source and must not be used to manage live or sensitive records.

The report button downloads a CSV of the currently visible sample orders.

## Google sign-in

Create a Google OAuth 2.0 Web application client ID, add the app's origin (for
example `http://localhost:5173`) to Authorized JavaScript origins, and copy:

```bash
cp .env.example .env
```

Set `VITE_GOOGLE_CLIENT_ID` in `.env`, then restart the Vite server. Google sign-in
is a client-side identity check for the current prototype; production use requires
server-side credential verification and authorization before granting admin access.

## Run locally

```bash
npm install
npm run dev
```
