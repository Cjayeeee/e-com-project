import { toast } from "react-toastify";
import axios, { getErrorMessage } from "../../api/config";
import { lazyloadproduct, resetproducts } from "../reducers/productSlice";

const PAGE_SIZE = 6;

export const asyncloadnextpage = () => async (dispatch, getState) => {
    try {
        const { page } = getState().productReducer;
        const { data } = await axios.get("/products", {
            params: { page: page + 1, limit: PAGE_SIZE },
        });
        dispatch(lazyloadproduct(data));
    } catch (error) {
        toast.error(getErrorMessage(error));
    }
};

// The actions below return true when they worked, so the page knows
// if it should move on or stay and let the user try again.

export const asynccreateproduct = (product) => async (dispatch) => {
    try {
        await axios.post("/products", product);
        dispatch(resetproducts());
        toast.success("Product created");
        return true;
    } catch (error) {
        toast.error(getErrorMessage(error));
        return false;
    }
};

export const asyncupdateproduct = (id, product) => async (dispatch) => {
    try {
        const { data } = await axios.patch(`/products/${id}`, product);
        dispatch(resetproducts());
        toast.success("Product updated");
        return data;
    } catch (error) {
        toast.error(getErrorMessage(error));
        return false;
    }
};

export const asyncdeleteproduct = (id) => async (dispatch) => {
    try {
        await axios.delete(`/products/${id}`);
        dispatch(resetproducts());
        toast.success("Product deleted");
        return true;
    } catch (error) {
        toast.error(getErrorMessage(error));
        return false;
    }
};
