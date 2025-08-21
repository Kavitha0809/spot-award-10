import React from "react";
import styles from "../../styles/CommentField.module.css";

const CommentField = ({ comment, onCommentChange, maxChars = 500 }) => {
  const handleCommentChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      if (onCommentChange) {
        onCommentChange(value);
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.label}>Comment (Max {maxChars} Chars)</div>
      <div className={styles.inputContainer}>
        <div className={styles.inputFrame}>
          <textarea
            className={styles.textarea}
            placeholder="Enter your comment here..."
            value={comment}
            onChange={handleCommentChange}
            maxLength={maxChars}
            aria-label="Comment"
          />
        </div>
      </div>
    </div>
  );
};

export default CommentField;


