import { configureStore } from "@reduxjs/toolkit";
import reducer from "./Slice";

const Store = configureStore({
  reducer: {
    books: reducer,
  },
});

export default Store;