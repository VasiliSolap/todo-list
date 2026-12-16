import { Link } from "react-router";
import styles from "./Page.module.css";

function NotFoundPage() {
  return (
    <main className={styles.card}>
      <h2>404 - Page Not Found</h2>
      <p className={styles.muted}>
        Sorry, the page you are looking for does not exist.
      </p>
      <ul className={styles.links}>
        <li>
          <Link to="/">Go to Home</Link>
        </li>
        <li>
          <Link to="/todos">Go to Todos</Link>
        </li>
        <li>
          <Link to="/about">Go to About</Link>
        </li>
      </ul>
    </main>
  );
}

export default NotFoundPage;
