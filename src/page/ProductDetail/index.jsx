// React
import { useParams } from "react-router";
import { useEffect } from "react";
import { getProductDetail, useProductDetail } from "@/store/product";
import { useDispatch } from "react-redux";
// Components
import Button from "@/components/Button";
// Scss
import styles from "./ProductDetail.module.scss";
// Icon
import { GoArrowLeft } from "react-icons/go";
function ProductDetail() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const productDetail = useProductDetail();
  console.log(productDetail);
  useEffect(() => {
    dispatch(getProductDetail(slug));
  }, [dispatch, slug]);
  const priceAfter =
    productDetail?.discountPercentage > 0
      ? (productDetail?.price * (100 - productDetail?.discountPercentage)) / 100
      : productDetail?.price;
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.btnWrapper}>
          <Button
            href="/f8-zoom-day41/#/products"
            outline
            size="large"
            className={styles.btn}
          >
            <GoArrowLeft className={styles.icon} />
            Back to Products
          </Button>
        </div>
        <div className={styles.main}>
          <div className={styles.thumbnail}>
            <img className={styles.thumd} src={productDetail?.thumbnail} />
            {productDetail?.discountPercentage > 0 && (
              <span className={styles.badge}>
                - {productDetail?.discountPercentage} %
              </span>
            )}
          </div>
          <div className={styles.header}>
            <h3 className={styles.title} title={productDetail?.title}>
              {productDetail?.title}
            </h3>
            <div className={styles.meta}>
              <span className={styles.brand}>{productDetail?.brand}</span>
              <span className={styles.dot}>•</span>
              <span className={styles.category}>{productDetail?.category}</span>
            </div>
            <div className={styles.priceRow}>
              <span className={styles.priceAfter}>
                ${priceAfter?.toFixed(2)}
              </span>
              {productDetail?.discountPercentage > 0 && (
                <span className={styles.priceBefore}>
                  ${productDetail?.price.toFixed(2)}
                </span>
              )}
              <div className={styles.rating}>
                <span className={styles.star}>★ </span>
                <span className={styles.rating}>
                  {productDetail?.rating?.toFixed(1)}
                </span>
                <span className={styles.stock}>
                  - In stock: {productDetail?.stock}
                </span>
              </div>
            </div>
            <div className={styles.caption}>
              <p className={styles.subtitle}>{productDetail?.description}</p>
            </div>
            <div className={styles.btnWrapper}>
              <Button outline size="large" className={styles.btnAdd}>
                Add to Card
              </Button>
            </div>
            <ul className={styles.list}>
              <li className={styles.item}>
                Minimum order: {productDetail?.minimumOrderQuantity}
              </li>
              <li className={styles.item}>Weight: {productDetail?.weight}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductDetail;
