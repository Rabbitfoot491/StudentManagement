# Student Hub

A MERN academic management workspace for college projects. Manage student profiles, course catalogs, semester enrollments, scores and daily attendance from a responsive React interface.

## Links

- GitHub repository: https://github.com/Rabbitfoot491/StudentManagement
- Live deployment: pending deployment

## Features

- Dashboard with student, course, enrollment and attendance totals
- Create, edit, search and delete student and course records
- Register students for courses and record scores and letter grades
- Record daily attendance as present, absent or late
- Paginated tables and responsive layouts
- Linked-record checks prevent removing records still in use

## Technology

React and Vite power the client. Express and Node.js serve the API and production client. MongoDB and Mongoose store academic records.

## Local setup

Install Node.js 22 or newer and MongoDB. From the repository root run

```sh
npm ci
```

Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` if your database uses a different address. Start MongoDB, then optionally load sample records.

```sh
node server/src/seed/run.js
npm run dev
```

Open http://localhost:5173. The API runs at http://localhost:5000.

## Production build

```sh
npm run build
npm start
```

Open http://localhost:5000. The server serves the built client and API together.

## Tests

```sh
npm test
```

## Deployment

The included `render.yaml` defines a Node web service. Connect the repository to Render, provide a MongoDB connection string as `MONGODB_URI`, and deploy. Update the live deployment link above with the service URL after deployment. Sample records can be loaded using the seed script against the intended database.

## API

| Resource | Methods |
| --- | --- |
| `/api/students` | GET, POST, PATCH /:id, DELETE /:id |
| `/api/courses` | GET, POST, PATCH /:id, DELETE /:id |
| `/api/enrollments` | GET, POST, PATCH /:id, DELETE /:id |
| `/api/attendance` | GET, POST, PATCH /:id, DELETE /:id |
| `/api/summary` | GET |
| `/api/health` | GET |

The application is intended for demonstration with fictional records. It does not include user accounts or access controls. Avoid entering real student information.

## Structure

- `client/` contains the React interface.
- `server/src/` contains the API, data models and sample data.
- `server/test/` contains automated tests.
