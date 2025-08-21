import React from "react";
import styles from "../../styles/AwardReceivedQuestion.module.css";

const AwardReceivedQuestion = ({ selectedOption, onSelectionChange }) => {
  const handleOptionChange = (option) => {
    if (onSelectionChange) {
      onSelectionChange(option);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.question}>
        Have you received the spot award requested for?
      </div>
      <div className={styles.optionsContainer}>
        <div
          className={styles.option}
          onClick={() => handleOptionChange("yes")}
        >
          <svg
            className={`${styles.radioIcon} ${selectedOption === "yes" ? styles.selected : styles.unselected}`}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="10" cy="10" r="9" stroke={selectedOption === "yes" ? "#838383" : "#a9a8aa"} strokeWidth="2" fill={selectedOption === "yes" ? "#838383" : "transparent"} />
            {selectedOption === "yes" && <circle cx="10" cy="10" r="4" fill="white" />}
          </svg>
          <span className={`${styles.optionText} ${selectedOption === "yes" ? styles.selected : styles.unselected}`}>
            Yes
          </span>
        </div>
        <div
          className={styles.option}
          onClick={() => handleOptionChange("no")}
        >
          <svg
            className={`${styles.radioIcon} ${selectedOption === "no" ? styles.selected : styles.unselected}`}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="10" cy="10" r="9" stroke={selectedOption === "no" ? "#838383" : "#a9a8aa"} strokeWidth="2" fill={selectedOption === "no" ? "#838383" : "transparent"} />
            {selectedOption === "no" && <circle cx="10" cy="10" r="4" fill="white" />}
          </svg>
          <span className={`${styles.optionText} ${selectedOption === "no" ? styles.selected : styles.unselected}`}>
            No
          </span>
        </div>
      </div>
    </div>
  );
};

export default AwardReceivedQuestion;


