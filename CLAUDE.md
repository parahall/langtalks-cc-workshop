# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Full-stack TypeScript monorepo with a React/Vite frontend and Express/PostgreSQL backend. Uses npm workspaces to manage both client and server as separate packages.

## Development Commands

### Starting Development Servers
```bash
npm run dev              # Start both client and server concurrently
npm run dev:client       # Start Vite dev server on port 5173
npm run dev:server       # Start Express server with tsx watch on port 3000
```

### Building
```bash
npm run build            # Build both workspaces
npm run build:client     # Build React app with TypeScript + Vite
npm run build:server     # Compile TypeScript to dist/
```

### Database Migrations (run from server workspace)
```bash
npm run migrate --workspace=server                    # Run pending migrations
npm run migrate:status --workspace=server             # Check migration status
npm run migrate:undo --workspace=server               # Rollback last migration
npm run migration:create --workspace=server -- <name> # Create new migration
```

## Architecture

### Monorepo Structure
- **Root**: Workspace manager with concurrently for running dev servers
- **client/**: React + TypeScript + Vite frontend
- **server/**: Express + TypeScript + Sequelize backend

### Server Architecture (server/src/)

#### Database Layer
- **config/database.ts**: Sequelize-TypeScript connection singleton, auto-imports models from models/ directory
- **config/database.config.js**: Shared config for Sequelize CLI and runtime (used by migrations)
- **models/**: Sequelize-TypeScript model classes with decorators (`@Table`, `@Column`, etc.)
- **migrations/**: Sequelize CLI migration files following pattern `YYYYMMDDHHMMSS-description.js`

The database configuration uses a shared config file to ensure migrations and runtime use identical settings. Models are automatically discovered by Sequelize-TypeScript via the models path.

#### Application Entry
- **index.ts**: Express app setup with CORS, JSON middleware, and routes mounted at `/api`
- **routes/index.ts**: API route definitions (health checks, CRUD endpoints)

Environment variables are loaded via dotenv from server/.env (see .env.example for required vars).

### Client Architecture (client/src/)
- Vite-powered React app with TypeScript
- Proxy configured in vite.config.ts to forward `/api` requests to backend (localhost:3000)
- Standard React 18 setup with hot module replacement

### Key Integration Points
1. API requests from client use `/api` prefix, proxied to Express server
2. Server uses reflect-metadata for Sequelize-TypeScript decorators (must be imported first)
3. Database connection is initialized on server startup in index.ts via config/database import
4. Both workspaces use TypeScript with strict checking enabled

## Database Schema
Models use Sequelize-TypeScript with decorator-based schema definitions. Example pattern:
- `@Table` decorator specifies tableName and timestamps
- `@Column` with DataType for field definitions
- `@PrimaryKey`, `@AutoIncrement`, `@Unique`, `@AllowNull` for constraints
- `@CreatedAt`, `@UpdatedAt` for automatic timestamp management

When creating new models, they're automatically registered with Sequelize via the models directory path in database.ts.
