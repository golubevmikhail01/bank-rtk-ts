// import {putQuote} from "../quote/quoteSlice.ts";
// import type {AppDispatch} from "../../app/store.ts";
//
// export const fetchQuote = () => {
//     return (dispatch: AppDispatch) => {
//         dispatch(putQuote('Loading...'))
//         fetch('https://api.gameofthronesquotes.xyz/v1/random')
//             .then(response => response.json())
//             .then(data => dispatch(putQuote(data.sentence)))
//             .catch(error => {
//                 console.log(error)
//                 dispatch(putQuote('Failed to fetch quote. Please try again later.'))
//             })
//     }
// }

import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchQuote = createAsyncThunk(
    'quote/fetch',
    async () => {
        const response = await fetch('https://api.gameofthronesquotes.xyz/v1/random');
        const data = await response.json();
        return data.sentence;
    }
)