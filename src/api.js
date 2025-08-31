import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonmock.hackerrank.com/api",
  timeout: 12000,
});

export const fetchFootballMatches = async (page = 2) => {
  // The assignment specifies page=2
  const res = await API.get(`/football_matches?page=${page}`);
  // res.data.data is the array of matches
  return res.data;
};
