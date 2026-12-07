# OAuth Authentication System

A Node.js and Express.js based authentication system using Passport.js, Express Session, and MongoDB. This project implements secure user authentication with OAuth integration and protected routes.

## Features

- OAuth authentication using Passport.js
- Express session management
- MongoDB database connection
- Protected profile route
- EJS view engine integration
- Centralized error handling
- Environment variable configuration
- Secure HTTP-only session cookies

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Express Session
- EJS
- dotenv

## Project Structure

```text
exam-oAuth/
├── config/
│   ├── DB.js
│   └── passport.js
├── middleware/
│   ├── httpError.js
│   └── cheakAuth.js
├── routes/
│   └── AuthRoutes.js
├── views/
│   ├── home.ejs
│   └── profile.ejs
├── .env
├── .gitignore
└── server.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/gnandipsinh/Exam-OAuth.git
```

Navigate to the project directory:

```bash
cd exam-oAuth
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
SESSION_SECRET=your_session_secret
MONGO_URI=your_mongodb_connection_string
```

Add your OAuth provider credentials according to your Passport configuration.

## Run the Project

```bash
npm start
```

For development:

```bash
npm run dev
```

## Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home page |
| GET | `/profile` | Protected profile page |
| GET | `/auth/...` | Authentication routes |

## Security

- HTTP-only session cookies
- Protected routes using authentication middleware
- Environment variables for sensitive credentials
- Centralized error handling

## Author

**Gandipsinh Gohil**

GitHub: https://github.com/gnandipsinh

## License

This project is developed for learning and educational purposes.
