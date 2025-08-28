# 2FA System Backend API Documentation

This document provides a comprehensive overview of all authentication and 2FA-related API endpoints available in this backend. Each route includes its purpose, required request data, expected responses, and status codes.

---

## Base URL

```
http://localhost:7002/api/auth
```

---

## Endpoints

### 1. Register User

**POST** `/register`

- **Description:** Registers a new user with username and password.
- **Request Body:**
  ```json
  {
    "username": "string",
    "password": "string"
  }
  ```
- **Responses:**
  - `201 Created`: User registered successfully.
    ```json
    { "message": "User Registered Successfully" }
    ```
  - `500 Internal Server Error`: Registration failed.
    ```json
    { "error": "Error Registering User", "message": "..." }
    ```

---

### 2. Login User

**POST** `/login`

- **Description:** Authenticates a user and starts a session.
- **Request Body:**
  ```json
  {
    "username": "string",
    "password": "string"
  }
  ```
- **Responses:**
  - `200 OK`: Login successful.
    ```json
    {
      "message": "User logged in successfully",
      "username": "string",
      "isMfaActive": true/false
    }
    ```

---

### 3. Auth Status

**GET** `/status`

- **Description:** Checks if the user is authenticated.
- **Responses:**
  - `200 OK`: User is authenticated.
    ```json
    {
      "message": "User logged in successfully",
      "username": "string",
      "isMfaActive": true/false
    }
    ```
  - `401 Unauthorized`: User is not authenticated.
    ```json
    { "message": "Unauthorized User" }
    ```

---

### 4. Logout User

**POST** `/logout`

- **Description:** Logs out the authenticated user, destroys the session, and clears the cookie.
- **Responses:**
  - `200 OK`: Logout successful.
    ```json
    { "message": "Logged out successfully" }
    ```
  - `401 Unauthorized`: User is not logged in.
    ```json
    { "message": "Unauthorized User" }
    ```

---

### 5. Setup 2FA

**POST** `/setup-2fa`

- **Description:** Generates a 2FA secret and QR code for the authenticated user.
- **Responses:**
  - `200 OK`: 2FA setup successful.
    ```json
    {
      "secret": "string",
      "qrCode": "data:image/png;base64,..."
    }
    ```
  - `500 Internal Server Error`: Setup failed.
    ```json
    { "error": "Error setting up 2FA", "message": "..." }
    ```

---

### 6. Verify 2FA

**POST** `/verify-2fa`

- **Description:** Verifies the user's 2FA token and returns a JWT if successful.
- **Request Body:**
  ```json
  {
    "token": "string"
  }
  ```
- **Responses:**
  - `200 OK`: 2FA verification successful.
    ```json
    { "message": "2FA Successfull", "token": "string" }
    ```
  - `400 Bad Request`: Invalid 2FA token.
    ```json
    { "message": "Invalid 2FA Token" }
    ```

---

### 7. Reset 2FA

**POST** `/reset-2fa`

- **Description:** Resets the user's 2FA secret and disables 2FA.
- **Responses:**
  - `200 OK`: 2FA reset successful.
    ```json
    { "message": "Reset 2FA Successfull" }
    ```
  - `500 Internal Server Error`: Reset failed.
    ```json
    { "error": "Error Reseting 2FA", "message": "..." }
    ```

---

## Notes
- All endpoints (except `/register` and `/login`) require the user to be authenticated (session/cookie).
- Data formats are JSON unless otherwise specified.
- For 2FA setup, the QR code is returned as a Data URL for easy rendering in frontend applications.

---

For further questions or integration details, please refer to the source code or contact the maintainer.
