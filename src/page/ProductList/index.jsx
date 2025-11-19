// React
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router";
// Store
import { getProductList, useProductList } from "@/store/product";
// Components
import ProductCard from "@/components/ProductCard";
// Scss
import styles from "./ProductList.module.scss";

function ProductList() {
  const dispatch = useDispatch();
  const products = useProductList();
  console.log(products);
  useEffect(() => {
    dispatch(getProductList());
  }, [dispatch]);
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h2 className={styles.heading}>Product List</h2>
      </header>
      <main>
        <div className={styles.grid}>
          {products.map((product) => (
            <Link to={`/products/${product.slug}`} key={product.id}>
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default ProductList;
