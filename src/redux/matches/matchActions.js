import {
  FETCH_MATCHES_REQUEST,
  FETCH_MATCHES_SUCCESS,
  FETCH_MATCHES_FAILURE,
  TOGGLE_FAVORITE,
  SET_SEARCH,
  SET_OUTCOME,
  SET_YEAR,
} from "./matchTypes";
import { fetchFootballMatches } from "../../api";
import { buildMatchId } from "../../utils";

// Async: fetch list
export const getMatches = () => async (dispatch) => {
  try {
    dispatch({ type: FETCH_MATCHES_REQUEST });
    const payload = await fetchFootballMatches(2); // as per assignment
    const rows = payload?.data || [];

    // normalize + add id
    const normalized = rows.map((m, idx) => ({
      ...m,
      id: buildMatchId(m, idx),
      // derive outcome in a consistent way:
      team1Goals: Number(m.team1goals ?? m.team1Goals ?? 0),
      team2Goals: Number(m.team2goals ?? m.team2Goals ?? 0),
      outcome:
        Number(m.team1goals ?? 0) === Number(m.team2goals ?? 0)
          ? "draw"
          : Number(m.team1goals ?? 0) > Number(m.team2goals ?? 0)
          ? "team1"
          : "team2",
    }));

    dispatch({ type: FETCH_MATCHES_SUCCESS, payload: normalized });
  } catch (e) {
    dispatch({ type: FETCH_MATCHES_FAILURE, error: true });
  }
};

// Favorites
export const toggleFavorite = (matchId) => ({
  type: TOGGLE_FAVORITE,
  payload: matchId,
});

// Filters
export const setSearch = (text) => ({ type: SET_SEARCH, payload: text });
export const setOutcome = (value) => ({ type: SET_OUTCOME, payload: value }); // all|team1|team2|draw
export const setYear = (value) => ({ type: SET_YEAR, payload: value }); // "" or a year string/number
