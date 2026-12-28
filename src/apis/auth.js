// src/apis/auth.js
import http from "./http";

// ---- ADMIN LOGIN ONLY ----
// POST /api/admin/login
// Body: { adminId, password }
// Response: { message, admin, token }
export const adminLogin = async ({ adminId, password, panelType = "admin" }) => {
  const { data } = await http.post("/api/admin/login", {
    adminId,
    password,
    panelType,
  });

  return data; // { message, admin, token }
};

export const updateMyAdminCredentialsApi = async ({
  currentPassword,
  newAdminId,
  newPassword,
}) => {
  const { data } = await http.put("/api/admin/me/credentials", {
    currentPassword,
    newAdminId,
    newPassword,
  });
  return data;
};

export const getUserPanelLockKeyApi = async () => {
  const { data } = await http.get("/api/admin/user-panel-lock-key");
  return data;
};

export const updateUserPanelLockKeyApi = async (lockKey) => {
  const { data } = await http.put("/api/admin/user-panel-lock-key", { lockKey });
  return data;
};
