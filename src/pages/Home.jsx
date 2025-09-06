import { Link } from "react-router-dom";
import styles from "./../style/home.module.css"
import { FaInfoCircle, FaStickyNote } from "react-icons/fa";
const Home = () => {
  return (
    <div className={styles.Home}>
        <div className={`${styles.navItem} ${styles.active}`}>
        <FaStickyNote className={styles.icon} />
        <Link to="/notes">Notes</Link>
      </div>

      <div className={styles.navItem}>
        <FaInfoCircle className={styles.icon} />
        <Link to="/about">About</Link>
      </div>
    </div>
  );
};

export default Home;