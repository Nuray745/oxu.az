import { createSlice } from "@reduxjs/toolkit";

export const searchSlice = createSlice({
    name: "search",
    initialState: {
        result: [],
    },
    reducers: {
        add: (state, action) => {
            state.result = action.payload
        }
    }
})

const search = searchSlice.reducer;

export default search;

export const {add} = searchSlice.actions