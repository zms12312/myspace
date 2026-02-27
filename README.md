# MySpace - Personal Workbench

A personal workbench application built with Next.js 14, TypeScript, and Docker.

## Features

- **Authentication**: Secure login with email/password
- **Dashboard**: Bento Grid style layout
- **Link Cards**: Quick access to your favorite tools (n8n, Excalidraw, GitHub)
- **Todo Widget**: Manage your tasks directly in the dashboard
- **Dark Mode**: Developer-friendly dark theme

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: SQLite with Prisma ORM
- **Deployment**: Docker + Docker Compose

## Getting Started

### Prerequisites

- Docker and Docker Compose installed

### Installation

1. Clone the repository

2. Create a `.env` file in the root directory:
   ```
   ADMIN_EMAIL=your-email@example.com
   ADMIN_PASSWORD=your-password
   NEXTAUTH_SECRET=your-secret-key
   ```

3. Build and run the application:
   ```bash
   docker-compose up -d
   ```

4. Access the application at `http://localhost:3000`

### Development

To run the application in development mode:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Generate Prisma client:
   ```bash
   npx prisma generate
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. **Login**: Use the email and password from your `.env` file
2. **Add Todo Items**: Type in the input field and press Enter
3. **Mark Todos as Complete**: Click the checkbox
4. **Delete Todos**: Click the trash icon
5. **Access Tools**: Click the links to open your favorite tools in new tabs

## Project Structure

```
myspace/
├── app/
│   ├── api/
│   │   └── auth/[...nextauth]/route.ts
│   ├── actions/
│   │   └── todoActions.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AuthForm.tsx
│   ├── DashboardCard.tsx
│   ├── LinkCard.tsx
│   └── TodoCard.tsx
├── prisma/
│   └── schema.prisma
├── Dockerfile
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── README.md
```

## License

MIT