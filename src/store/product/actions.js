// Utils
import http from "@/utils/http";
// Contans
import {
  GET_PRODUCT_DETAIL,
  GET_PRODUCT_LIST,
  SET_PRODUCT_DETAIL,
  SET_PRODUCT_LIST,
} from "./contans";
// Ui
import { hideLoading, showLoading } from "../ui";

export const setProductList = (payload) => {
  return {
    type: SET_PRODUCT_LIST,
    payload,
  };
};

export const setProductDetail = (payload) => {
  return {
    type: SET_PRODUCT_DETAIL,
    payload,
  };
};

export const getProductList = () => {
  return async (dispatch) => {
    dispatch({
      type: GET_PRODUCT_LIST,
    });
    dispatch(showLoading());
    try {
      const response = await http.get("/products");
      dispatch(setProductList(response.data.items));
    } catch (error) {
      console.log(error);
    } finally {
      dispatch(hideLoading());
    }
  };
};

export const getProductDetail = (slug) => {
  return async (dispatch) => {
    dispatch({
      type: GET_PRODUCT_DETAIL,
    });
    dispatch(showLoading());

    try {
      const response = await http.get(`/products/${slug}`);
      dispatch(setProductDetail(response.data));
    } catch (error) {
      console.log(error);
    } finally {
      dispatch(hideLoading());
    }
  };
};
