import styles from "./Button.module.css";

// One button style for the whole app: primary, secondary or danger
function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${className}`}
      {...props}
    />
  );
}

export default Button;
