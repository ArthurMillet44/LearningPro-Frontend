import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import styles from "./DetailBreadcrumb.module.css";

interface Props {
  backTo: string;
  backLabel: string;
  current: string;
}

const DetailBreadcrumb = ({ backTo, backLabel, current }: Props) => (
  <div className={styles.breadcrumb}>
    <div className={styles.container}>
      <Link to={backTo} className={styles.backLink}>
        <ArrowLeft size={14} />
        {backLabel}
      </Link>
      <span className={styles.sep}>/</span>
      <span className={styles.current}>{current}</span>
    </div>
  </div>
);

export default DetailBreadcrumb;
