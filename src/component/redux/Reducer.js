// reducers/productReducer.js
const initialState = {
    products: [],
  };
  
  export const Reducer = (state = initialState, action) => {
    switch (action.type) {
      case "SET_PRODUCTS":
        return { ...state, products: action.payload };
      default:
        return state;
    }
  };
  