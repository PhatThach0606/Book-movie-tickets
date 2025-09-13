import data from "../Movie/data.json";
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  listSeat: data,
};
const TheaterMovie = createSlice({
  name: "TheaterMovie",
  initialState,
  reducers: {},
});
export default TheaterMovie.reducer;
