export const ROLES = {
  User: "user",
  Creator: "creator",
  Admin: "admin",
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];
