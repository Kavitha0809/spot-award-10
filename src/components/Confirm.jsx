import React, { useState } from "react";
import styles from "../styles/Confirm.module.css";

// Confirm button implemented per the provided JSON spec
const Confirm = ({ label = "Confirm", onClick, disabled = false, type = "button" }) => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <button
      type={type}
      className={styles.button}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isPressed}
    >
      {/* Hidden left star icon (exists in spec but not shown) */}
      <span className={styles.hiddenIcon} aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 12.3333L3.30278 14.8193L4.20278 9.726L0.869446 6.18065L5.95111 5.44065L8 0.666626L10.0489 5.44065L15.1306 6.18065L11.7972 9.726L12.6972 14.8193L8 12.3333Z" stroke="#f5f5f5" strokeWidth="1.6"/>
        </svg>
      </span>
      <span className={styles.label}>{label}</span>
      {/* Hidden right X icon (exists in spec but not shown) */}
      <span className={styles.hiddenIcon} aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 4L4 12M4 4L12 12" stroke="#f5f5f5" strokeWidth="1.6"/>
        </svg>
      </span>
    </button>
  );
};

export default Confirm;


