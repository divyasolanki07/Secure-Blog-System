# BlogSphere - Node.js Blog Platform

A premium, server-rendered blog application built with Node.js, Express, MongoDB, and EJS.

## Features

### 1. User Authentication
- **Secure Register/Login**: built with `bcryptjs` and `express-session`.
- **Session Management**: Secure cookies with MongoDB store.
- **Access Control**: Protected routes for creating/editing posts.

### 2. Blog Management
- **Create, Read, Update, Delete (CRUD)**: Full control over blog posts.
- **Author Attribution**: Posts are linked to user accounts.
- **Rich UI**: Modern Glassmorphism design with `Outfit` typography.

### 3. Robust Database
- **Primary**: Connects to local MongoDB (`mongodb://localhost:27017/BlogSphere`).
- **Fallback**: Automatically uses **In-Memory MongoDB** if local DB is missing. No setup required!

## Getting Started

### Prerequisites
- Node.js installed.

### Installation

1.  Clone/Download the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the App

1.  Start the server:
    ```bash
    npm start
    ```
2.  Open your browser and visit:
    ```
    http://localhost:3000
    ```

## Verification

To test the application's functionality automatically, run:
```bash
node verify.js
```

## Project Structure

- `models/`: Mongoose Data Models (User, Post)
- `routes/`: Application logic (Auth, Blog)
- `views/`: EJS frontend templates
- `public/`: Static assets (CSS)
- `app.js`: Main server entry point
