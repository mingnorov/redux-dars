import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
  total: 0
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state) => {
      state.count += 1;
      state.total += 10;
    },
    removeItem: (state) => {
      if (state.count > 0) {
        state.count -= 1;
        state.total -= 10;
      }
    },
    reset: (state) => {
      state.count = 0;
      state.total = 0;
    }
  }
});

export const { addItem, removeItem, reset } = cartSlice.actions;
export default cartSlice.reducer;
