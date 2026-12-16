import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import Button from "../shared/Button.jsx";
import Alert from "../shared/Alert.jsx";
import styles from "./Page.module.css";

const MAX_EMAIL_LENGTH = 254;
const MAX_PASSWORD_LENGTH = 128;

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Go back to the page the user wanted, or to /todos by default
  const from = location.state?.from?.pathname || "/todos";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  // Redirect if already authenticated (also runs right after a successful login)
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSubmit(event) {
    event.preventDefault();
    // Check required fields before sending anything to the server
    if (!email.trim() || !password) {
      setAuthError("Please enter your email and password.");
      return;
    }
    setAuthError("");
    setIsLoggingOn(true);
    const result = await login(email.trim(), password);
    if (!result.success) {
      setAuthError(result.error);
      setIsLoggingOn(false);
    }
    // On success the useEffect above handles the redirect
  }

  return (
    <main className={`${styles.card} ${styles.narrow}`}>
      <h2>Log In</h2>
      <p className={styles.muted}>Log in to see and manage your todos.</p>
      {authError && <Alert>{authError}</Alert>}
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            maxLength={MAX_EMAIL_LENGTH}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            maxLength={MAX_PASSWORD_LENGTH}
            required
          />
        </div>
        <Button type="submit" disabled={isLoggingOn}>
          {isLoggingOn ? "Logging in..." : "Log On"}
        </Button>
      </form>
    </main>
  );
}

export default LoginPage;
