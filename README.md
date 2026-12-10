# Quest 2 - User Upload

This project implements the Quest 2 user-upload assignment with Node.js, Express, and EJS.

## Run locally

1. Install Node.js and npm.
2. From the repository root, run `npm install`.
3. Run `npm start`.
4. Open [http://localhost:3000](http://localhost:3000).

## Features

- EJS form collects first name, last name, gender, and age.
- Express router validates and stores submitted users in an array.
- Successful submissions redirect to the users list.
- The users list displays each user's ID, first name, and last name.
- Each user has an individual EJS details page showing all submitted information.

## Routes

- `GET /` — home page
- `GET /users` — list all uploaded users
- `GET /users/new` — display the upload form
- `POST /users` — validate and store a user
- `GET /users/:id` — display one user's details

## Data storage

The assignment uses an in-memory JavaScript array. User entries are cleared when the server restarts; no database is required.

The pre-existing `quest_user/` directory has been left unchanged.
