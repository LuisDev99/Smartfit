# Mini SmartFit Project

Readable and simple guide on project structure. No over-engineering over here.

## Frontend

Initialize with Vite https://react.dev/learn/build-a-react-app-from-scratch. Setup guide:

- cd Frontend
- npm install
- npm run dev

## Backend

Initialize with Express https://github.com/edwinhern/express-typescript/tree/master. Setup guide:

- cd Backend
- npm install
- npm start

## Database Relationships

To note on database models, refer to `Backend\src\database\entities`

## API Endpoints

All API endponts can be found by starting the API and going to http://localhost:3000/swagger

## If more time

- Implement Authentication with Auth0 or rolling out custom authentication
- Client side optimizations like pagination and caching using react query. If application grew bigger, use Storybook to document reusable components.
- More logs in the API so that when app is deployed to production, we can quickly tackle any prod issues.
- Proper testing on critical paths on API. For example, when doing only one active membership case.
- CI/CD pipelines, etiher with Gitlab or Github Actions to deploy to AWS.
