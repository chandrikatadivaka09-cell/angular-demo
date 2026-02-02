# Angular Demo Application

A modern Angular project with best-practice defaults, including TypeScript, routing, HTTP client, and environment configuration.

## Features

- ✅ Angular 18+ with standalone components
- ✅ TypeScript strict mode
- ✅ Client-side routing
- ✅ HTTP client for API communication
- ✅ Jasmine/Karma testing setup
- ✅ Production build optimization
- ✅ Environment configuration

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── home/
│   │   └── about/
│   ├── services/
│   │   └── api.service.ts
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── ...
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
├── index.html
├── main.ts
└── styles.css
```

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

## Installation

```bash
npm install
```

## Development Server

Start the development server with:

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Build for production with:

```bash
npm run build:prod
```

The build artifacts will be stored in the `dist/` directory.

## Running Tests

Execute unit tests via Karma:

```bash
npm test
```

## Routing

The application includes configured routes:
- `/` - Home page
- `/about` - About page

Routes are defined in [src/app/app.routes.ts](src/app/app.routes.ts).

## API Service

A generic API service is provided in [src/app/services/api.service.ts](src/app/services/api.service.ts) for making HTTP requests. Update the `apiUrl` to point to your backend API.

## Environment Configuration

Environment-specific settings are managed in:
- [src/environments/environment.ts](src/environments/environment.ts) - Development
- [src/environments/environment.prod.ts](src/environments/environment.prod.ts) - Production

## Further Help

- [Angular Documentation](https://angular.io)
- [Angular CLI Documentation](https://angular.io/cli)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
