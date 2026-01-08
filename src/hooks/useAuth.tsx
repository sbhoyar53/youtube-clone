import { useEffect, useState } from "react";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token); // "!!" converts any value into boolean; token is always true/false not string or null
    setLoading(false);
  }, []);

  return { isAuthenticated, loading };
}
