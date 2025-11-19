// Components
import Button from "@/components/Button";
// Scss
import styles from "./Home.module.scss";
function Home() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.heading}>E-commerce App with Redux</h1>
      <Button outline size="large" href="/f8-zoom-day41/#/products">
        Go to Products
      </Button>
    </div>
  );
}
export default Home;
