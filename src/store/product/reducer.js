import {
  GET_PRODUCT_DETAIL,
  GET_PRODUCT_LIST,
  SET_PRODUCT_DETAIL,
  SET_PRODUCT_LIST,
} from "./contans";

const innitialState = {
  list: [],
  detail: null,
};
const reducer = (state = innitialState, action) => {
  switch (action.type) {
    case GET_PRODUCT_LIST:
      return {
        ...state,
        detail: [],
      };
    case SET_PRODUCT_LIST:
      return {
        ...state,
        list: action.payload,
      };
    case GET_PRODUCT_DETAIL:
      return {
        ...state,
        detail: null,
      };
    case SET_PRODUCT_DETAIL:
      return {
        ...state,
        detail: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
