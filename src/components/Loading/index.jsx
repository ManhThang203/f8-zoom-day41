import clsx from "clsx";
// Scss
import styles from "./Loading.module.scss";
function Loading() {
  return (
    <div className={styles.wrapper}>
      <span className={clsx(styles.loader)}></span>
      <span className={styles.title}>Loading...</span>
    </div>
  );
}
export default Loading;
