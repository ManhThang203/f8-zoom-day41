import clsx from "clsx";
// Scss
import styles from "./Loading.module.scss";
import { useLoading } from "@/store/ui";
function Loading() {
  const isLoading = useLoading();
  if (!isLoading) return null;
  return (
    <div className={styles.wrapper}>
      <span className={clsx(styles.loader)}></span>
      <span className={styles.title}>Loading...</span>
    </div>
  );
}
export default Loading;
