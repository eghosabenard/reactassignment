import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./reducers/CounterSlice";



const store = configureStore({
  reducer: {
    // add your reducers here
    counter: counterReducer,
  },
}); 
export default store;