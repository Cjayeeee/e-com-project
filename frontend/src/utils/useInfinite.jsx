import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncloadnextpage } from "../store/actions/productActions";

const useInfinite = () => {
    const dispatch = useDispatch();
    const { products, page, hasMore } = useSelector(
        (state) => state.productReducer
    );
    const fetchlazyProducts = () => dispatch(asyncloadnextpage());

    useEffect(() => {
        // Load page 1 only if nothing is loaded yet. Coming back to this
        // page from another one keeps the products we already have.
        if (page === 0) dispatch(asyncloadnextpage());
    }, [page, dispatch]);

    return { products, hasMore, fetchlazyProducts };
};

export default useInfinite;
