# Workflow Course Assignment

This project is a vanilla JavaScript venue booking application.
The purpose of this assignment is to improve the development
workflow through automated formatting, linting, pre-commit
hooks and testing.

## Development Tools

- ESLint
- Prettier
- Husky
- lint-staged
- Vitest
- Playwright
- Tailwind CSS
- dotenv
- http-server

## Installation

Clone the repository:

```bash
git clone https://github.com/aidasourour/workflow-repo-ca.git
cd workflow-repo-ca
git switch workflow
```

Install the dependencies:

```bash
npm install
```

Install the Playwright browser:

```bash
npx playwright install chromium
```

## Running the Project

Compile the CSS:

```bash
npm run dev
```

Open a separate terminal and start the local server:

```bash
npx http-server . -p 8080 -c-1
```

Open http://127.0.0.1:8080 in your browser.

## Environment Variables

Create a `.env` file in the root directory using
`.env.example` as a template.

The following environment variables are required:

- `TEST_EMAIL` - Registered test account email.
- `TEST_PASSWORD` - Registered test account password.

The `.env` file is excluded from version control to
protect login credentials.

## Available Scripts

| Command                | Description                     |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Compile and watch Tailwind CSS  |
| `npm run lint`         | Check JavaScript using ESLint   |
| `npm run format`       | Format files using Prettier     |
| `npm run format:check` | Check file formatting           |
| `npm test`             | Run Vitest unit tests           |
| `npm run test:watch`   | Run Vitest in watch mode        |
| `npm run test:e2e`     | Run Playwright end-to-end tests |
| `npm run prepare`      | Initialise Husky                |

## Unit Testing

Unit tests are written using Vitest and cover:

- Exact path matching.
- Root path matching.
- Root index page matching.
- Partial path matching.
- Non-matching paths.
- Retrieving a username from local storage.
- Returning null when no user exists.

Run the unit tests:

```bash
npm test
```

## End-to-End Testing

End-to-end tests are written using Playwright and cover:

- Successful login with valid credentials.
- Error messages when using invalid credentials.
- Navigation from the home page to a venue details page.

Stop any manually running server on port 8080 before
running the end-to-end tests.

```bash
npm run test:e2e
```

## Pre-Commit Hooks

Husky and lint-staged automatically check staged files
before each commit.

- HTML files are formatted using Prettier.
- JavaScript files are formatted using Prettier and
  checked using ESLint.

This helps maintain consistent formatting and code quality.

## Test Results

- Vitest: 7 passing tests.
- Playwright: 3 passing tests.

## Author

Aida Sourour

Frontend Development - Noroff
