import { useSelector } from "react-redux";

export const useProductList = () => {
  const product = useSelector((state) => state.product.list);
  return product;
};

export const useProductDetail = () => {
  const productDetail = useSelector((state) => state.product.detail);
  return productDetail;
};
