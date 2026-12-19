import { configureStore, createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
    name: "app",
    initialState: {},
    reducers: {},
});

export function makeStore() {
    return configureStore({ reducer: { app: appSlice.reducer } });
}
