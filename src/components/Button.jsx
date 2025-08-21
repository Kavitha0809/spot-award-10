import React from "react";
import styles from "../styles/Button.module.css";

const Button = ({ label = "Submit", onClick, disabled = false }) => {
  return (
    <button className={styles.button} onClick={onClick} disabled={disabled}>
      <span className={styles.hiddenIcon} aria-hidden="true">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 12.3333L3.30278 14.8193L4.20278 9.726L0.869446 6.18065L5.95111 5.44065L8 0.666626L10.0489 5.44065L15.1306 6.18065L11.7972 9.726L12.6972 14.8193L8 12.3333Z"
            stroke="#f5f5f5"
            strokeWidth="1.6"
          />
        </svg>
      </span>
      {label}
      <span className={styles.hiddenIcon} aria-hidden="true">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 4L4 12M4 4L12 12" stroke="#f5f5f5" strokeWidth="1.6" />
        </svg>
      </span>
    </button>
  );
};

export default Button;