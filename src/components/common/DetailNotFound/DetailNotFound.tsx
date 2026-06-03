import { Link } from "react-router-dom";
import styles from "./DetailNotFound.module.css";

interface Props {
  title: string;
  description: string;
  backTo: string;
  backLabel: string;
}

const DetailNotFound = ({ title, description, backTo, backLabel }: Props) => (
  <div className={styles.wrapper}>
    <p className={styles.code}>404</p>
    <h1 className={styles.title}>{title}</h1>
    <p className={styles.desc}>{description}</p>
    <Link to={backTo} className={styles.link}>← {backLabel}</Link>
  </div>
);

export default DetailNotFound;
