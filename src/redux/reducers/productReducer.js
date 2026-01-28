import { ActionsTypes } from "../constants/actions-types";

const initialState = {
    products: [
    //   {
    //     id: 1,
    //     title: "Gabriel",
    //     category: "programmer"
    // }
  ] ,
}

export const productReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ActionsTypes.SET_PRODUCTS:
      return {
        ...state,
        products: payload, 
      };
    default:
      return state;
  }
}  

export const selectedProductReducer = (state={}, {type, payload}) => {
  switch (type) {
    case ActionsTypes.SELECTED_PRODUCT:
      return {
        ...state,
        ... payload,
      };
    case ActionsTypes.REMOVE_SELECTED_PRODUCT:
      return {}  
    default:
      return state;
  }
}
