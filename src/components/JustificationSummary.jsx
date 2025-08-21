import React from "react";
import styles from "../../styles/JustificationSummary.module.css";

// Read-only justification display per provided JSON spec
const JustificationSummary = ({
  label = "Justification For Nomination",
  text = "test",
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.label}>{label}</div>
      <div className={styles.inputFrame}>
        <div className={styles.text}>{text}</div>
        <div className={styles.leftContent} aria-hidden />
        <div className={styles.rightContent} aria-hidden />
      </div>
    </div>
  );
};

export default JustificationSummary;


