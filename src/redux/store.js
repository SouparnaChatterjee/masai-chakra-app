import { applyMiddleware, combineReducers, compose, createStore } from "redux";
import thunk from "redux-thunk";
import { matchReducer } from "./matches/matchReducer";

const rootReducer = combineReducers({
  matches: matchReducer,
});

// Redux DevTools
const composeEnhancers =
  (typeof window !== "undefined" &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

export const store = createStore(rootReducer, composeEnhancers(applyMiddleware(thunk)));
