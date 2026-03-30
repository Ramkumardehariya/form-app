import { configureStore } from "@reduxjs/toolkit";
import FormSlice from "./slices/FormSlice";

export const store = configureStore({
    reducer:{
        form: FormSlice
    }
})