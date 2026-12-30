import { toast } from "react-toastify";
import axios, { getErrorMessage } from "../../api/config";
import { setcart } from "../reducers/userSlice";

// Every cart route replies with the full updated cart.
const updatecart = (request) => async (dispatch) => {
    try {
        const { data } = await request();
        dispatch(setcart(data));
        return true;
    } catch (error) {
        toast.error(getErrorMessage(error));
        return false;
    }
};

export const asyncaddtocart = (productId) =>
    updatecart(() => axios.post("/cart", { productId }));

export const asyncsetquantity = (productId, quantity) =>
    updatecart(() =>
        quantity < 1
            ? axios.delete(`/cart/${productId}`)
            : axios.patch(`/cart/${productId}`, { quantity })
    );
