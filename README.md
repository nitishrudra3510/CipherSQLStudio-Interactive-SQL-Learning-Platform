# CipherSQLStudio

Practise SQL in the browser. Pick an assignment, write a query, see the result straight away, and ask for a hint when you're stuck. Hints explain the idea without giving the answer.

![A JOIN assignment with the query, a hint, and the sample tables](docs/images/query-and-hint.png)

## What it does

- **Five assignments**, from a basic SELECT to JOINs, totals, and harder filters.
- **Real results:** each query runs on a PostgreSQL database with sample tables.
- **Hints:** written by the OpenAI API when a key is set, or taken from built-in hints when it isn't.
- **Only SELECT queries:** commands that change data, such as INSERT and DROP, are blocked.

![List of SQL assignments by difficulty](docs/images/assignments.png)

## How it works

| Part | Job |
| --- | --- |
| React and Vite | The pages you see |
| Node.js and Express | Checks the query and runs it |
| PostgreSQL | Sample tables and query results |
| MongoDB | Assignments |
| OpenAI API (optional) | Hints |

## Run it on your computer

You need Node.js 18 or newer, PostgreSQL, and MongoDB.

1. Create the database:

   ```bash
   createdb ciphersql
   ```

2. Create `backend/.env`. Use port 5001, because the frontend looks for the backend there:

   ```bash
   PORT=5001
   MONGO_URI=mongodb://localhost:27017
   POSTGRES_URL=postgresql://user:password@localhost:5432/ciphersql
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   Leave the last line as it is to use the built-in hints.

3. Install the backend, add the assignments, and start it. `populate-db.js` replaces any assignments already in the database.

   ```bash
   cd backend
   npm install
   node populate-db.js
   npm start
   ```

4. In a second terminal, start the frontend and open <http://localhost:3000>:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## API

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/api/assignments` | List assignments |
| GET | `/api/assignments/:id` | Get one assignment |
| POST | `/api/assignments/initialize` | Set up the sample tables |
| POST | `/api/query/execute` | Run a SELECT query |
| POST | `/api/hint/generate` | Get a hint |

## Current limits

- **There is no sign-in, so everyone shares one workspace.** The backend can keep a separate workspace for each user, but the frontend doesn't send a user yet.
- **Use it locally only.** Blocking words like DROP is a first layer of safety. A public version also needs a read-only database user and a time limit on queries.
- There are no automated tests yet.
