import React from "react";
import styles from "../../styles/ViewPolicies.module.css";
import ViewPoliciesIcon from "../../assets/svg/viewpolice.svg";

const ViewPolicies = ({ onClick }) => {
  return (
    <button type="button" className={styles.container} onClick={onClick}>
      <img src={ViewPoliciesIcon} alt="View Policies" width="20" height="20" />
      <span className={styles.label}>View Policies</span>
    </button>
  );
};

export default ViewPolicies;



