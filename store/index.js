import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice";
import quizReducer from "./quizSlice";
import registerReducer from "./registerSlice";

export default configureStore({
  reducer: {
    app: appReducer,
    register: registerReducer,
    quiz: quizReducer,
  },
});
