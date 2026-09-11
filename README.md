# COSC2759 Assignment 1
## Notes App - CI Pipeline
- Full Name/Names: **Badawi Abdol / Quoc Khanh Ngo**
- Student ID/IDs: **s4012473 / s3979926**

## Continuous Integration Pipeline

The CI pipeline is implemented using GitHub Actions in:
`.github/workflows/ci-pipeline.yml`

The pipeline runs automatically when code is pushed to any branch. It also runs when a Pull Request is created or updated against the `main` branch

The purpose of the pipeline is to automatically validate and test the Notes application before changes are merged into `main`

## Pipeline Stages
The CI pipeline performs the following stages:
1. Checks out the repository
2. Sets up Node.js
3. Installs the application dependencies
4. Runs static code analysis using ESLint
5. Runs unit tests using Jest
6. Generates Jest code coverage
7. Runs integration tests against MongoDB
8. Installs the required Playwright browsers
9. Runs end to end tests using Chromium, Firefox and WebKit
10. Uploads Playwright diagnostic files when an E2E test fails
11. Creates a deployable application artifact when the pipeline runs on the `main` branch

If any required test or linting step fails, the GitHub Actions workflow fails.

## Running the Tests Locally
Install the application dependencies from the root of the repository:

```bash
npm install --prefix src

```
### Static Code Analysis
Run ESLint with:

```bash
npm run test:lint --prefix src
```
Expected result: ESLint completes without errors. If linting errors are detected, the command exits with a failure and the CI pipeline also fails

### Unit Testing and Code Coverage
Run the unit tests with:

```bash
npm run test:unit --prefix src
```
Expected result: the Jest unit test passes and a code coverage table is displayed

A successful run should show:
```text
Test Suites: 1 passed
Tests:       1 passed
```


### Integration Testing
MongoDB must be running before integration testing
Run the integration tests with:

```bash
npm run test:integration --prefix src
```
Expected result: the integration test passes successfully

A successful run should show:

```text
Test Suites: 1 passed
Tests:       1 passed
```

### End to End Testing

The Notes application must be running before the E2E tests are executed

Start the application in one terminal:

```bash
npm run start --prefix src
```

The application should be available at:

```text
http://localhost:3000
```

Then open another terminal and run:

```bash
npm run test:e2e --prefix src
```

Expected result:

```text
3 passed
```

The Playwright tests run against Chromium, Firefox and WebKit

If an E2E test fails in GitHub Actions, the workflow fails and Playwright diagnostic files are uploaded to help investigate the failure

## Triggering the CI Pipeline

The CI pipeline runs automatically when code is pushed to any branch

For example:

```bash
git add .
git commit -m "Update application"
git push
```

Pushing the commit triggers the GitHub Actions workflow

The workflow also runs when a Pull Request targeting `main` is created or updated

A successful workflow run is displayed with a green check mark in GitHub Actions. If a required linting or test step fails, the workflow is marked as failed

## Deployable Artifact

The workflow creates a deployable `.tar.gz` artifact only when the pipeline runs from a push to the `main` branch

The artifact contains the files required to run the Notes application, including:

- `app.js`
- `models/`
- `routes/`
- `views/`
- `package.json`
- `package-lock.json`

Generated test reports, coverage reports and `node_modules` are not included in the deployable artifact

The artifact can be accessed from the completed GitHub Actions workflow run on the `main` branch

## GitHub Flow

Development is performed on feature branches rather than directly on `main`

The CI implementation was developed on:

```text
feature/ci-setup
```

Changes are committed and pushed to the feature branch. A Pull Request is then used to review and merge the changes into `main`

The CI pipeline validates the feature branch and Pull Request before the changes are merged
