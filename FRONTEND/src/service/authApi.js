import api from "./api";

// Register Auth API
export const registerUser = async (username, password) => {
  return await api.post("/auth/register", {
    username,
    password,
  });
};

// Login Auth API
export const loginUser = async (username, password) => {
  return await api.post(
    "/auth/login",
    {
      username,
      password,
    },
    {
      withCredentials: true,
    }
  );
};

// Auth Status API
export const authStatus = async () => {
  return await api.get("/auth/status", {
    withCredentials: true,
  });
};

// Logout Auth API
export const logoutUser = async () => {
  return await api.post(
    "/auth/logout",
    {},
    {
      withCredentials: true,
    }
  );
};

// 2FA Setup API
export const setup2FA = async () => {
  return await api.post(
    "/auth/2fa/setup",
    {},
    {
      withCredentials: true,
    }
  );
};

// 2FA Verify API
export const verify2FA = async (token) => {
  return await api.post(
    "/auth/2fa/setup",
    {
      token,
    },
    {
      withCredentials: true,
    }
  );
};

// 2FA Reset API
export const reset2FA = async () => {
  return await api.post(
    "/auth/2fa/setup",
    {},
    {
      withCredentials: true,
    }
  );
};
