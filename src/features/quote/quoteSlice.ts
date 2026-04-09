import {createSlice} from "@reduxjs/toolkit";
import {fetchQuote} from "../api/quoteAction.ts";

const quoteSlice= createSlice({
    name: 'quote',
    initialState: 'Winter is coming...',
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchQuote.pending, () => 'Loading...')
            .addCase(fetchQuote.rejected, () => 'Failed to fetch quote. Please try again later.')
            .addCase(fetchQuote.fulfilled, (_state, action) => action.payload)
    }
})

export default quoteSlice.reducer;