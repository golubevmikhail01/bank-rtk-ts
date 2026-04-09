import {configureStore} from "@reduxjs/toolkit";
import quote from "../features/quote/quoteSlice.ts";
import balance from "../features/balance/balanceSlice.ts";

export const store = configureStore({
    reducer: {
        quote, balance
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;