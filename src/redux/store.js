import { createStore } from "redux";
// import { configureStore } from "@reduxjs/toolkit";
import { reducers } from "./reducers/INDEX.JS";


const store = createStore(reducers, {}, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__())

export default store 