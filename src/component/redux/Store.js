// store.js
import {legacy_createStore as createStore, combineReducers } from "redux";
import { Reducer } from "./Reducer";
import { authReducer } from "./AuthReducer";

const rootReducer = combineReducers({
  product:Reducer,
  auth:authReducer
});

const store = createStore(rootReducer);

export default store;
