import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";

import rootSaga from "./modules/rootSaga";
import exampleSlice from "./modules/example/exSlice";

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    example: exampleSlice,
  },

  middleware: (defaultMiddleware) =>
    defaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;
