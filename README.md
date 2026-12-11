# Risk Manager

A full-stack web application for managing risks and categories with real-time synchronization across multiple browser tabs.

## Overview

Risk Manager is a modern CRUD application built with React, TypeScript, GraphQL, and Apollo Client on the frontend, and Node.js/Express with MongoDB on the backend. It allows users to manage risks associated with different categories, with features like authentication, pagination, and multi-tab synchronization.

## Features

- **Risk Management**: Create, read, update, and delete risks
- **Category Management**: Create and delete risk categories
- **Risk-Category Association**: Assign risks to categories (category is required and cannot be changed after the risk is created)
- **Authentication**: Secure login system with persistent sessions
- **Multi-Tab Sync**: Automatic session synchronization across browser tabs
- **Pagination**: Paged risks and categories lists (page size is set in the hooks, 10 by default)
- **Responsive UI**: Clean, modern Material-UI design
- **Type Safety**: Full TypeScript support for type-safe development

## Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Material-UI (MUI)** - Component library
- **Apollo Client** - GraphQL client
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **GraphQL** - API query language
- **Apollo Server 3** - GraphQL server (endpoint `/graphql`)
- **MongoDB** - NoSQL database
- **TypeScript** - Type safety

## Project Structure

```
risk-manager/
├── client/                          # Frontend application
│   ├── src/
│   │   ├── apollo/                 # Apollo Client configuration
│   │   ├── auth/                   # Authentication context & hooks
│   │   ├── components/             # Reusable UI components
│   │   │   ├── PageNav.tsx         # Navigation component
│   │   │   ├── CategoryDialog.tsx  # Category create form
│   │   │   ├── CategoryTable.tsx   # Categories list
│   │   │   ├── RiskDialog.tsx      # Risk create/edit form
│   │   │   ├── RiskTable.tsx       # Risks list
│   │   │   └── CategorySelect.tsx  # Category dropdown
│   │   ├── graphql/                # GraphQL queries & mutations
│   │   ├── hooks/                  # Custom React hooks
│   │   │   ├── useRisks.ts         # Risk data management
│   │   │   ├── useCategories.ts    # Category data management
│   │   │   ├── useDialogState.ts   # Dialog visibility state
│   │   │   └── useEditState.ts     # Edit mode state management
│   │   ├── pages/                  # Page components
│   │   │   ├── Login.tsx           # Login page
│   │   │   ├── RiskPage.tsx        # Risks management page
│   │   │   └── CategoriesPage.tsx  # Categories management page
│   │   ├── types.ts                # Shared TypeScript types
│   │   ├── App.tsx                 # Root component with routing
│   │   └── main.tsx                # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/                          # Backend application
│   ├── src/
│   │   ├── db.ts                   # Database configuration
│   │   ├── index.ts                # Server entry point
│   │   ├── graphql/
│   │   │   ├── typeDefs.ts         # GraphQL schema
│   │   │   └── resolvers.ts        # GraphQL resolvers
│   │   ├── loaders/
│   │   │   └── categoryLoader.ts   # DataLoader for categories
│   │   ├── models/
│   │   │   ├── Risk.ts             # Risk model
│   │   │   └── Category.ts         # Category model
│   │   └── seeds/
│   │       └── seed.ts             # Database seeding
│
└── package.json                     # Root package.json (server scripts: dev, build, start, seed)
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <git@github.com:Demion-L/risk-manager.git>
cd risk-manager
```

2. **Install dependencies**
```bash
# Install root (server) dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..
```

3. **Set up environment variables**

Create `.env` in the repo root (server) and optionally in `client`:

**.env** (root)
```env
MONGO_URI=mongodb://localhost:27017/risk-manager
PORT=4000
```

**client/.env** (optional)
```env
VITE_GRAPHQL_URL=http://localhost:4000/graphql
```

4. **Start MongoDB**
```bash
# If using local MongoDB
mongod
```

5. **Seed the database (optional)**
```bash
npm run seed
```

### Running the Application

**Development Mode:**
```bash
# Terminal 1: Start the backend server (from repo root)
npm run dev

# Terminal 2: Start the frontend dev server
cd client
npm run dev
```

The application will be available at `http://localhost:5173` (frontend) and `http://localhost:4000` (backend GraphQL endpoint).

**Production Build:**
```bash
# Build frontend
cd client
npm run build
cd ..

# Build backend (from repo root)
npm run build

# Start production server
npm start
```

## API Documentation

GraphQL endpoint: `http://localhost:4000/graphql`. All ids are exposed as `id`.

### Queries

#### Risks (paged)
```graphql
query GetRisks($page: Int, $limit: Int, $search: String, $hideResolved: Boolean) {
  risks(page: $page, limit: $limit, search: $search, hideResolved: $hideResolved) {
    items {
      id
      name
      description
      status
      createdBy
      category {
        id
        name
      }
    }
    total
    page
    limit
  }
}
```

#### Categories (paged)
```graphql
query GetCategories($page: Int, $limit: Int, $search: String) {
  categories(page: $page, limit: $limit, search: $search) {
    items {
      id
      name
      description
      createdBy
    }
    total
  }
}
```

### Mutations

```graphql
addRisk(name: String!, description: String, categoryId: ID!, status: String = "Unresolved", createdBy: String!): Risk!
updateRiskField(id: ID!, field: String!, value: String!): Risk!   # field: "name" | "description"
updateRiskStatus(id: ID!, status: String!): Risk!                 # "Resolved" | "Unresolved"
removeRisk(id: ID!): Boolean!

addCategory(name: String!, description: String, createdBy: String!): Category!
updateCategoryField(id: ID!, field: String!, value: String!): Category!
removeCategory(id: ID!): Boolean!
```

The client sends the logged in username in the `x-user` header and uses it as `createdBy`.

## Architecture & Patterns

### Frontend Architecture

**Hooks-based Data Management:**
- `useRisks()` - Manages risk data, queries, and mutations
- `useCategories()` - Manages category data, queries, and mutations
- `useEditState<T>()` - Generic edit mode + dialog state management
- `useDialogState()` - Dialog visibility state

**Component Organization:**
- **Pages** - Route-level components that orchestrate hooks and components
- **Components** - Reusable, presentational components with minimal logic
- **Hooks** - Business logic and data fetching encapsulated in custom hooks
- **Types** - Centralized TypeScript types in `types.ts`

**Page Components:**
- `RiskPage` - Orchestrates risk CRUD operations with pagination
- `CategoriesPage` - Orchestrates category CRUD operations
- Both pages use `PageNav` for unified navigation

### Backend Architecture

**GraphQL Schema:**
- Strongly typed schema with input types for mutations
- Pagination, search and `hideResolved` filter for risks, pagination and search for categories
- Category association for risks

**Database Models:**
- Risk - Stores name, description, status (`Resolved`/`Unresolved`), createdBy and a required category reference
- Category - Stores name, description and createdBy

**Data Loading:**
- DataLoader pattern for efficient category loading (prevents N+1 queries)

## Authentication

The application uses a simple authentication system with:
- Username-based login
- Session storage in localStorage
- BroadcastChannel API for multi-tab synchronization
- Protected routes that redirect to login if not authenticated

**Login Flow:**
1. User submits username on login page
2. Username stored in localStorage and AuthContext
3. AuthProvider syncs session across tabs using BroadcastChannel
4. ProtectedRoute checks authentication before rendering pages


## Future Enhancements

- [ ] User roles and permissions
- [ ] Risk severity levels and status tracking
- [ ] Advanced filtering and search
- [ ] Risk analytics and reporting
- [ ] Bulk operations
- [ ] Export to CSV/PDF
- [ ] Real-time updates with WebSockets
- [ ] User activity logging

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or suggestions, please create an issue in the repository.
