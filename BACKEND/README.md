# 2FA System Backend

## Overview
This backend service provides authentication and two-factor authentication (2FA) functionality for the 2FA System project. It is built with Node.js and Express, and uses Passport.js for authentication, MongoDB for data storage, and supports RESTful API endpoints for user management and 2FA operations.

## Features
- User registration and login
- Two-factor authentication setup and verification
- Secure session management
- MongoDB integration
- Passport.js authentication
- RESTful API endpoints

## Technologies Used
- Node.js
- Express.js
- Passport.js
- MongoDB (Mongoose)
- dotenv

## Project Structure
```
BACKEND/
├── .env
├── API-Docs.md
├── package.json
└── src/
    ├── index.js
    ├── config/
    │   ├── dbConnect.js
    │   └── passportConfig.js
    ├── controllers/
    │   └── authController.js
    ├── models/
    │   └── user.js
    └── routes/
        └── authRoutes.js
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- MongoDB instance (local or cloud)

### Installation
1. Clone the repository:
   ```powershell
   git clone <repository-url>
   cd "e:\Personal Projects\2FA System\BACKEND"
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Configure environment variables:
   - Copy `.env.example` to `.env` and update the values as needed (MongoDB URI, session secret, etc).

### Running the Server
```powershell
npm start
```
The server will start on the port specified in your `.env` file (default: 5000).

## API Documentation
See [`API-Docs.md`](API-Docs.md) for detailed information about available endpoints, request/response formats, and authentication flows.

## Environment Variables
The backend uses environment variables for configuration. Example variables:
- `MONGO_URI`: MongoDB connection string
- `SESSION_SECRET`: Secret for session encryption
- `PORT`: Server port

## Contributing
Contributions are welcome! Please open issues or submit pull requests for improvements or bug fixes.

## License
This project is licensed under the MIT License.
