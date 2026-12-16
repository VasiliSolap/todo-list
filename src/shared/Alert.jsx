import styles from "./Alert.module.css";

// Message box for errors and info, with optional action buttons
function Alert({ kind = "error", children, actions }) {
  return (
    <div
      className={`${styles.alert} ${styles[kind]}`}
      role={kind === "error" ? "alert" : "status"}
    >
      <p>{children}</p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

export default Alert;
