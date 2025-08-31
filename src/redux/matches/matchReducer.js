import {
  FETCH_MATCHES_REQUEST,
  FETCH_MATCHES_SUCCESS,
  FETCH_MATCHES_FAILURE,
  TOGGLE_FAVORITE,
  SET_SEARCH,
  SET_OUTCOME,
  SET_YEAR,
} from "./matchTypes";

const initialState = {
  isLoading: false,
  isError: false,
  footballMatches: [],
  favorites: [], // store match ids
  filters: {
    search: "",
    outcome: "all", // all | team1 | team2 | draw
    year: "", // all years
  },
};

export const matchReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_MATCHES_REQUEST:
      return { ...state, isLoading: true, isError: false };
    case FETCH_MATCHES_SUCCESS:
      return { ...state, isLoading: false, footballMatches: action.payload };
    case FETCH_MATCHES_FAILURE:
      return { ...state, isLoading: false, isError: true };
    case TOGGLE_FAVORITE: {
      const exists = state.favorites.includes(action.payload);
      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((id) => id !== action.payload)
          : [...state.favorites, action.payload],
      };
    }
    case SET_SEARCH:
      return { ...state, filters: { ...state.filters, search: action.payload } };
    case SET_OUTCOME:
      return { ...state, filters: { ...state.filters, outcome: action.payload } };
    case SET_YEAR:
      return { ...state, filters: { ...state.filters, year: action.payload } };
    default:
      return state;
  }
};
