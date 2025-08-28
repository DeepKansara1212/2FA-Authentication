
# 2FA System Frontend

This is the frontend application for the 2FA (Two-Factor Authentication) System, built with React and Vite. It provides a secure and user-friendly interface for authentication, 2FA setup, and verification workflows.

## Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [Folder Overview](#folder-overview)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- User login and session management
- Two-Factor Authentication (2FA) setup and verification
- Protected routes for authenticated users
- Error handling and user feedback
- Modern UI with responsive design

## Project Structure
```
FRONTEND/
├── public/                # Static assets
├── src/
│   ├── assets/            # Images and icons
│   ├── components/        # Reusable React components
│   ├── context/           # React context for session management
│   ├── pages/             # Page-level components (Home, Login, 2FA Setup, etc.)
│   ├── service/           # API service modules
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   ├── routes.jsx         # Route definitions
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Project metadata and dependencies
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

## Technologies Used
- [React](https://react.dev/) (with hooks and context)
- [Vite](https://vitejs.dev/) (for fast development and build)
- [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/) (for code quality)

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation
1. Clone the repository and navigate to the `FRONTEND` folder:
	```powershell
	git clone <repo-url>
	cd "e:\Personal Projects\2FA System\FRONTEND"
	```
2. Install dependencies:
	```powershell
	npm install
	# or
	yarn install
	```

### Running the Development Server
```powershell
npm run dev
# or
yarn dev
```
The app will be available at [http://localhost:5173](http://localhost:5173) by default.

## Available Scripts
- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run ESLint for code quality

## Environment Variables
Create a `.env` file in the root of the `FRONTEND` folder to configure environment variables (e.g., API endpoints):
```
VITE_API_URL=http://localhost:3000/api
```

## Folder Overview
- **components/**: Contains reusable UI components such as `LoginForm`, `ProtectedRoute`, `TwoFASetup`, and `TwoFAVerification`.
- **context/**: Manages global session state using React Context API (`SessionContext.jsx`).
- **pages/**: Page-level components for routing (`Home`, `Login`, `Setup2Fa`, `Verify2FA`, `Error`).
- **service/**: API service modules for backend communication (`api.js`, `authApi.js`).
- **assets/**: Static assets like images and icons.

## Contributing
Contributions are welcome! Please fork the repository and submit a pull request. For major changes, open an issue first to discuss what you would like to change.

## License
This project is licensed under the MIT License.
