import { HIDE_LOADING, SHOW_LOADING } from "./contans";

const innitialState = {
  loading: false,
};

const reducer = (state = innitialState, action) => {
  switch (action.type) {
    case SHOW_LOADING:
      return {
        ...state,
        loading: true,
      };
    case HIDE_LOADING:
      return {
        ...state,
        loading: false,
      };
    default:
      return state;
  }
};

export default reducer;
