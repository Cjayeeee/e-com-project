import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    // False until we know if the saved token is valid. Route guards wait for
    // this, so refreshing /cart doesn't send a signed-in user to /signin.
    sessionChecked: false,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loginuser: (state, action) => {
            state.user = action.payload;
            state.sessionChecked = true;
        },
        logoutuser: (state) => {
            state.user = null;
            state.sessionChecked = true;
        },
        setcart: (state, action) => {
            if (state.user) state.user.cart = action.payload;
        },
    },
});
export default userSlice.reducer;
export const { loginuser, logoutuser, setcart } = userSlice.actions;
