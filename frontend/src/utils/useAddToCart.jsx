import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { asyncaddtocart } from "../store/actions/cartActions";

// Shared by the product card and the product page.
const useAddToCart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.userReducer);
    const [adding, setAdding] = useState(false);

    const addToCart = async (productId) => {
        if (!user) {
            toast.info("Please sign in to add items to your cart");
            navigate("/signin");
            return;
        }
        setAdding(true);
        if (await dispatch(asyncaddtocart(productId))) {
            toast.success("Added to cart");
        }
        setAdding(false);
    };

    return { addToCart, adding };
};

export default useAddToCart;
