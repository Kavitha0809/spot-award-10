import React from "react";
import styles from "../../styles/EmployeeAndJustification.module.css";

const EmployeeAndJustification = ({ 
  employeeName, 
  justification, 
  onEmployeeNameChange, 
  onJustificationChange,
  employeeError,
  justificationError,
}) => {
  const handleEmployeeNameChange = (e) => {
    const value = e.target.value;
    if (onEmployeeNameChange) {
      onEmployeeNameChange(value);
    }
  };

  const handleJustificationChange = (e) => {
    const value = e.target.value;
    if (onJustificationChange) {
      onJustificationChange(value);
    }
  };

  return (
    <div className={styles.container}>
      {/* Left Section - Employee Name */}
      <div className={styles.leftSection}>
        <div className={styles.label}>Employee Name</div>
        <div className={styles.inputContainer}>
          <div className={`${styles.inputFrame} ${styles.narrow}`}>
            <input
              className={styles.input}
              type="text"
              placeholder="Enter Employee Name"
              value={employeeName}
              onChange={handleEmployeeNameChange}
              aria-label="Employee Name"
            />
          </div>
          {employeeError ? (
            <div className={styles.errorMessage + " visible"}>{employeeError}</div>
          ) : null}
        </div>
      </div>

      {/* Right Section - Justification For Nomination */}
      <div className={styles.rightSection}>
        <div className={styles.label}>Justification For Nomination</div>
        <div className={styles.inputContainer}>
          <div className={styles.textareaFrame}>
            <textarea
              className={styles.textarea}
              placeholder="Enter justification..."
              value={justification}
              onChange={handleJustificationChange}
              aria-label="Justification"
            />
          </div>
          {justificationError ? (
            <div className={styles.errorMessage + " visible"}>{justificationError}</div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default EmployeeAndJustification;


