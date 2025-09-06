import React, { useState } from "react";
import styles from "../../style/card.module.css";
import imag from "../../assets/computer.jpg"

const Card = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={styles.content_card}>
    <div
      className={`${styles.card} ${isDark ? styles.cardDark : styles.cardLight}`}
    >
      <img
        className={styles.image}
        src={imag}
        alt="Sample"
      />
      <div className={styles.content}>
        <h2 className={styles.title}>Card Title</h2>
        <p className={styles.description}>
          This is a sample description of the card. You can customize it as
          needed.
        </p>
        <button onClick={toggleDarkMode} className={styles.button}>
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </div>
    </div>
  );
};

export default Card;
