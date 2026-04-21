import type { FC } from "react";
import styles from "./LoadingScreen.module.css";

interface Props {
  text?: string;
}

const LoadingScreen: FC<Props> = ({ text = "Loading..." }) => {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.loader} />
      <div className={styles.loaderText}>{text}</div>
    </div>
  );
};

export default LoadingScreen;
