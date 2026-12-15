# TraceBoard — Code Quality Dashboard

TraceBoard is a React dashboard for reviewing static-analysis JSON reports. The Express API validates and stores report data in MongoDB, then serves report summaries and file-level findings.

## Stack
React, JavaScript ES modules, Sass, Chart.js, Node.js, Express, MongoDB, Mongoose, Jest, GitHub Actions.

## Requirements
- Node.js 20+
- MongoDB 6+ (local service or hosted connection string)

## Run locally
From the project root:

```bash
npm install
```

Create `server/.env`:

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/traceboard
```

Start the API and UI in separate terminals:

```bash
npm run dev --workspace server
npm run dev --workspace client
```

Open `http://localhost:5173`. The API listens on `http://localhost:4000`.

## JSON format

```json
{
  "name": "Frontend scan",
  "files": [
    {
      "path": "src/App.jsx",
      "complexity": 7,
      "issues": [
        {"rule": "no-console", "message": "Unexpected console call", "severity": "medium", "line": 12}
      ]
    }
  ]
}
```

## API
- `GET /api/health` — service health
- `GET /api/analyses` — list saved reports
- `POST /api/analyses` — validate and save a report
- `GET /api/analyses/:id` — fetch report details
- `DELETE /api/analyses/:id` — delete a report

## Tests and CI
Run `npm test` from the root. GitHub Actions runs tests and the client production build on pushes and pull requests.

## Scope
The dashboard displays data supplied by an external analyzer; it does not parse source code or calculate cyclomatic complexity itself. Keep uploaded JSON below the configured 2 MB request limit. Authentication and per-user access control are not included in this starter implementation.
