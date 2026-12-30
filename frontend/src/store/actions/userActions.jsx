import { toast } from "react-toastify";
import axios, { getErrorMessage } from "../../api/config";
import { loginuser, logoutuser } from "../reducers/userSlice";

// Runs once when the app opens. Uses the saved token to get the user back.
export const asynccurrentuser = () => async (dispatch) => {
    if (!localStorage.getItem("token")) {
        dispatch(logoutuser());
        return;
    }
    try {
        const { data } = await axios.get("/auth/me");
        dispatch(loginuser(data));
    } catch (error) {
        // Remove the token only when the server says it is not valid.
        // If the server is just down, keep it for next time.
        if (error.response?.status === 401) localStorage.removeItem("token");
        else toast.error(getErrorMessage(error));
        dispatch(logoutuser());
    }
};

// Sign in and sign up get the same reply: { token, user }
const startsession = (url, body) => async (dispatch) => {
    try {
        const { data } = await axios.post(url, body);
        localStorage.setItem("token", data.token);
        dispatch(loginuser(data.user));
        return true;
    } catch (error) {
        toast.error(getErrorMessage(error));
        return false;
    }
};

export const asyncsigninuser = (user) => startsession("/auth/login", user);
export const asyncsignupuser = (user) => startsession("/auth/register", user);

export const asyncupdateuser = (user) => async (dispatch) => {
    try {
        const { data } = await axios.patch("/users/me", user);
        dispatch(loginuser(data));
        toast.success("Profile updated");
        return true;
    } catch (error) {
        toast.error(getErrorMessage(error));
        return false;
    }
};

export const asynclogoutuser = () => (dispatch) => {
    localStorage.removeItem("token");
    dispatch(logoutuser());
};

export const asyncdeleteuser = () => async (dispatch) => {
    try {
        await axios.delete("/users/me");
        dispatch(asynclogoutuser());
        toast.success("Account deleted");
    } catch (error) {
        toast.error(getErrorMessage(error));
    }
};
