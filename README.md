# CivicConnect

**CivicConnect** is a modern civic engagement platform designed to bridge the gap between citizens and local authorities. It enables seamless issue reporting, real-time tracking, and transparent resolution workflows to build stronger, more accountable communities.

---

## Quick Start

Follow these steps to get the application up and running on your local machine.

### 1. Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/) (v11.3.0 or higher) or [yarn](https://yarnpkg.com/)

### 2. Clone the Repository
```bash
git clone https://github.com/Mr-Eloi/CivicConnect.git
cd CivicConnect
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Environment Configuration
1. Create env Files.
```bash
cp .env.example .env
```

2. Add these Environmental Variables.
```bash
AUTH_SECRET="QUxh+Xms580boVE4NmFH6u0QjmZANNq+PCkYm7BCLbg="
DATABASE_URL = "mongodb+srv://elox:1234Eloi@main.xjcyaxg.mongodb.net/main"
```
> [!IMPORTANT]
> This project uses **MongoDB**. Ensure your `DATABASE_URL` starts with `mongodb://` or `mongodb+srv://`.

### 5. Database Setup
Sync the database schema with your MongoDB instance.
```bash
npm run db:push
```

### 6. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Database**: [Prisma](https://www.prisma.io/) with [MongoDB](https://www.mongodb.com/)
- **API**: [tRPC](https://trpc.io/) (End-to-end typesafe API)
- **Authentication**: [NextAuth.js v5](https://authjs.dev/)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/)
- **State Management**: [TanStack Query](https://tanstack.com/query/latest)
- **Validation**: [Zod](https://zod.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Project Structure

- `src/app`: Next.js App Router (pages and layouts)
- `src/components`: Reusable UI components
- `src/server`: tRPC router and server-side logic
- `src/env.js`: Typesafe environment variable configuration
- `prisma/`: Database schema and seed scripts
- `public/`: Static assets

---

## Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the development server with Turbo |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run db:push` | Syncs the database schema (for MongoDB) |
| `npx prisma db seed` | Populates the database with initial data |
| `npm run db:studio` | Opens Prisma Studio to view/edit data |
| `npm run lint` | Runs ESLint for code quality checks |
| `npm run typecheck` | Runs TypeScript compiler checks |

---

## Features

- **Issue Reporting**: Citizens can report potholes, broken streetlights, or other civic issues with photos and location.
- **Real-time Tracking**: Visual progress tracking from "Pending" to "Resolved".
- **Admin Dashboard**: Specialized tools for city authorities to manage and update reports.
- **Public Feed**: Transparent view of all community issues and their current status.
- **Modern UI**: Dark-themed, responsive design built for performance and accessibility.

---

## Contributing

We welcome contributions! Please feel free to submit a Pull Request or open an issue for bug reports and feature requests.

---

Developed with ❤️ for better cities.
