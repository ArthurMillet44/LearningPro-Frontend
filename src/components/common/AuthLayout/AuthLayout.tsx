import type { FC, ReactNode } from "react";
import styles from "./AuthLayout.module.css";

interface AuthLayoutProps {
  left: ReactNode;
  children: ReactNode;
}

const AuthLayout: FC<AuthLayoutProps> = ({ left, children }) => (
  <div className={styles.page}>
    <div className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.leftCol}>{left}</div>
        <div className={styles.rightCol}>
          <div className={styles.card}>{children}</div>
        </div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
