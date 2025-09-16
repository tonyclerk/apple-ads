import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: {
    spend: [27425, 29425, 28425, 27425, 26425, 28425, 29425],
    dates: ["Jul 5", "Jul 6", "Jul 7", "Jul 8", "Jul 9", "Jul 10", "Jul 11"],
    topList: [
      { name: "Discovery (LOC)", spend: 6109.89, installs: 44, conversion: "0%" },
      { name: "Competitor (LOC)", spend: 6109.89, installs: 121, conversion: "0%" },
      { name: "Today tab (LOC)", spend: 6109.89, installs: 44, conversion: "0%" },
      { name: "Branding (LOC)", spend: 6109.89, installs: 44, conversion: "0%" },
    ],
    changes: [
      { name: "Discovery (LOC)", amount: "$6,109.89" },
      { name: "Competitor (LOC)", amount: "$6,109.89" },
      { name: "Today tab (LOC)", amount: "$6,109.89" },
      { name: "Branding (LOC)", amount: "$6,109.89" },
    ]
  },
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    updateSpend(state, action) {
      state.data.spend = action.payload;
    },
  },
});

export const { updateSpend } = dashboardSlice.actions;
export default dashboardSlice.reducer;
