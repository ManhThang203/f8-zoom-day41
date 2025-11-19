import Button from "@/components/Button";
import styles from "./Home.module.scss";
function Home() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.heading}>E-commerce App with Redux</h1>
      <Button outline size="large">
        Go to Products
      </Button>
    </div>
  );
}
export default Home;
