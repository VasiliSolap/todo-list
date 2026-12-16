import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import Alert from "../shared/Alert.jsx";
import {
  getFriendlyErrorMessage,
  throwIfNotOk,
} from "../utils/errorMessages.js";
import styles from "./Page.module.css";

function ProfilePage() {
  const { email, token, isAuthenticated } = useAuth();
  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError("");

        const options = {
          method: "GET",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        };

        const response = await fetch("/api/tasks", options);

        throwIfNotOk(response);

        const todos = await response.json();

        const total = todos.tasks.length;
        const completed = todos.tasks.filter((todo) => todo.isCompleted).length;
        const active = total - completed;

        setTodoStats({ total, completed, active });
      } catch (err) {
        setError(getFriendlyErrorMessage("load your statistics", err.status));
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const completionPercent =
    todoStats.total > 0
      ? Math.round((todoStats.completed / todoStats.total) * 100)
      : 0;

  return (
    <main className={styles.card}>
      <h2>Profile</h2>

      <section className={styles.section}>
        <h3>Account</h3>
        <p>Name: {email}</p>
        <p>Status: {isAuthenticated ? "Logged in" : "Logged out"}</p>
      </section>

      <section className={styles.section}>
        <h3>Todo Statistics</h3>
        {loading && (
          <p className={styles.muted} role="status">
            Loading statistics...
          </p>
        )}
        {!loading && error && <Alert>{error}</Alert>}
        {!loading && !error && (
          <>
            <ul className={styles.stats}>
              <li className={styles.stat}>
                <span className={styles.statValue}>{todoStats.total}</span>
                <span className={styles.statLabel}>Total todos</span>
              </li>
              <li className={styles.stat}>
                <span className={styles.statValue}>{todoStats.completed}</span>
                <span className={styles.statLabel}>Completed</span>
              </li>
              <li className={styles.stat}>
                <span className={styles.statValue}>{todoStats.active}</span>
                <span className={styles.statLabel}>Active</span>
              </li>
            </ul>
            {todoStats.total > 0 ? (
              <>
                <p>You have completed {completionPercent}% of your todos.</p>
                <div
                  className={styles.progress}
                  role="progressbar"
                  aria-valuenow={completionPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Completed todos"
                >
                  <div
                    className={styles.progressBar}
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </>
            ) : (
              <p className={styles.muted}>You have no todos yet.</p>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default ProfilePage;
