import { createSlice } from "@reduxjs/toolkit";


export const FormSlice = createSlice({
    name:"form",
    initialState:{
        formData:{
            fullName:"",
            email:"",
            zip:"",
            location:""
        },
    },
    reducers:{
        updateField:(state,actions) => {
            const {name, value} = actions.payload;
            state.formData[name] = value;
        },
    }
})

export const {updateField, addUser} = FormSlice.actions;
export default FormSlice.reducer;