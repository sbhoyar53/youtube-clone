import { useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { loginStart, loginSuccess, loginFailure, clearError } from "../store/authSlice";
import type { AppDispatch, RootState } from "../store/store";
import { mockLogin, mockRegister, isValidEmail, isValidPassword } from "../utils/auth";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [formError, setFormError] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { isLoading, error } = useSelector((state: RootState) => state.auth);
  const from = location.state?.from?.pathname || "/";

  const validateForm = (): boolean => {
    setFormError("");

    if (!isValidEmail(email)) {
      setFormError("Please enter a valid email address");
      return false;
    }

    const passwordValidation = isValidPassword(password);
    if (!passwordValidation.valid) {
      setFormError(passwordValidation.message);
      return false;
    }

    if (!isLogin && !name.trim()) {
      setFormError("Please enter your name");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    dispatch(clearError());

    if (!validateForm()) return;

    dispatch(loginStart());

    try {
      const result = isLogin
        ? await mockLogin(email, password)
        : await mockRegister(email, password, name);

      if (result.success && result.data) {
        dispatch(loginSuccess(result.data));
        console.log("Auth successful:", result.data.user);
        navigate(from, { replace: true });
      } else {
        dispatch(loginFailure(result.error || "Authentication failed"));
      }
    } catch (err) {
      dispatch(loginFailure("An unexpected error occurred"));
      console.error("Auth error:", err);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormError("");
    dispatch(clearError());
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <div className="w-full max-w-md bg-background rounded-lg shadow-lg p-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">▶</span>
            </div>
            <span className="text-xl font-bold">YouTube Clone</span>
          </Link>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-semibold text-center mb-6">
          {isLogin ? "Welcome back" : "Create account"}
        </h1>

        {/* Error Display */}
        {(error || formError) && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
            {error || formError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="auth-input"
                placeholder="Enter your name"
                disabled={isLoading}
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="auth-input"
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1.5">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="auth-input"
              placeholder="Enter your password"
              disabled={isLoading}
            />
          </div>

          <button type="submit" className="auth-btn mt-6" disabled={isLoading}>
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                {isLogin ? "Signing in..." : "Creating account..."}
              </span>
            ) : (
              <span>{isLogin ? "Sign in" : "Create account"}</span>
            )}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center mt-6 text-muted-foreground">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={toggleMode}
            className="text-blue-600 hover:underline font-medium"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
