import { useAuth } from "../contexts/AuthContext.jsx";
import Navigation from "./Navigation.jsx";
import Logoff from "../features/Logoff.jsx";
import styles from "./Header.module.css";

function Header() {
  const { email, isAuthenticated } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>
          <span className={styles.logo} aria-hidden="true">
            ✓
          </span>
          Checkmate
        </h1>
        <Navigation />
        {isAuthenticated && (
          <div className={styles.user}>
            <span>{email}</span>
            <Logoff />
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
