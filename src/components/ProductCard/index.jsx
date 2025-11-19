import Button from "../Button";
import styles from "./ProductCard.module.scss";
function ProductCard({ product = {} }) {
  const {
    title,
    thumbnail,
    price,
    discountPercentage,
    rating,
    brand,
    category,
  } = product;

  const priceAfter =
    discountPercentage > 0 ? (price * (100 - discountPercentage)) / 100 : price;
  return (
    <div className={styles.card}>
      <div className={styles.thumbnail}>
        <img className={styles.thumb} src={thumbnail} alt={title} />
        {discountPercentage > 0 && (
          <span className={styles.badge}>- {discountPercentage} %</span>
        )}
      </div>
      <div className={styles.main}>
        <h3 className={styles.title} title={title}>
          {title}
        </h3>
        <div className={styles.meta}>
          <span className={styles.brand}>{brand}</span>
          <span className={styles.dot}>•</span>
          <span className={styles.category}>{category}</span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.priceAfter}>${priceAfter.toFixed(2)}</span>
          {discountPercentage > 0 && (
            <span className={styles.priceBefore}>${price.toFixed(2)}</span>
          )}
        </div>
        <div className={styles.bottomRow}>
          <div className={styles.rating}>
            <span className={styles.star}>★</span>
            <span>{rating.toFixed(1)}</span>
          </div>
          <div className={styles.btn}>
            <Button outline size="large">
              View Detail
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductCard;
