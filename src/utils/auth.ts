import { JWT_TOKEN_KEY } from "./constants";

// Mock user database for demo
const mockUsers: Record<string, { password: string; user: { id: string; email: string; name: string; role: string } }> = {};

// Simple JWT-like token generation (for demo purposes)
const generateToken = (payload: object): string => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = btoa(JSON.stringify({ ...payload, exp: Date.now() + 24 * 60 * 60 * 1000 }));
  const signature = btoa("mock_signature_" + Date.now());
  return `${header}.${body}.${signature}`;
};

// Decode JWT token
export const decodeToken = (token: string): { exp: number; [key: string]: unknown } | null => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    return JSON.parse(atob(parts[1]));
  } catch {
    return null;
  }
};

// Check if token is expired
export const isTokenExpired = (token: string): boolean => {
  const decoded = decodeToken(token);
  if (!decoded) return true;
  return decoded.exp < Date.now();
};

// Get token from localStorage
export const getStoredToken = (): string | null => {
  const token = localStorage.getItem(JWT_TOKEN_KEY);
  if (token && isTokenExpired(token)) {
    localStorage.removeItem(JWT_TOKEN_KEY);
    return null;
  }
  return token;
};

// Mock login function
export const mockLogin = async (
  email: string,
  password: string
): Promise<{ success: boolean; data?: { user: { id: string; email: string; name: string; role: string }; token: string }; error?: string }> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Check if user exists
  const existingUser = mockUsers[email];
  if (existingUser) {
    if (existingUser.password === password) {
      const token = generateToken({ userId: existingUser.user.id, email });
      return { success: true, data: { user: existingUser.user, token } };
    }
    return { success: false, error: "Invalid password" };
  }

  return { success: false, error: "User not found. Please register first." };
};

// Mock register function
export const mockRegister = async (
  email: string,
  password: string,
  name: string
): Promise<{ success: boolean; data?: { user: { id: string; email: string; name: string; role: string }; token: string }; error?: string }> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Check if user already exists
  if (mockUsers[email]) {
    return { success: false, error: "User already exists. Please login." };
  }

  // Create new user
  const user = {
    id: `user_${Date.now()}`,
    email,
    name,
    role: "user",
  };

  mockUsers[email] = { password, user };
  const token = generateToken({ userId: user.id, email });

  console.log("User registered:", user);
  return { success: true, data: { user, token } };
};

// Validate email format
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password strength
export const isValidPassword = (password: string): { valid: boolean; message: string } => {
  if (password.length < 6) {
    return { valid: false, message: "Password must be at least 6 characters" };
  }
  return { valid: true, message: "" };
};
