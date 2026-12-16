import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import styles from "./Navigation.module.css";

// NavLink calls this function and passes { isActive } for the current URL
function navLinkStyle({ isActive }) {
  return isActive
    ? {
        fontWeight: "bold",
        textDecoration: "underline",
        color: "var(--color-primary)",
      }
    : { fontWeight: "normal", textDecoration: "none" };
}

function Navigation() {
  const { isAuthenticated } = useAuth();

  return (
    <nav aria-label="Main">
      <ul className={styles.list}>
        <li>
          <NavLink to="/about" className={styles.link} style={navLinkStyle}>
            About
          </NavLink>
        </li>
        {isAuthenticated ? (
          <>
            <li>
              <NavLink to="/todos" className={styles.link} style={navLinkStyle}>
                Todos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/profile"
                className={styles.link}
                style={navLinkStyle}
              >
                Profile
              </NavLink>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/login" className={styles.link} style={navLinkStyle}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
