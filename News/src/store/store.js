import { configureStore } from "@reduxjs/toolkit";
import search from "./search.slice";

export const store = configureStore({
    reducer: {
        search: search
    }
})