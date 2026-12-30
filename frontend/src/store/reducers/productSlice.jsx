import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products: [],
    page: 0, // last page loaded
    hasMore: true,
};

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        lazyloadproduct: (state, action) => {
            const { products, page, hasMore } = action.payload;
            // Skip products we already have. This can happen when an admin
            // adds a product while someone is scrolling.
            const loadedIds = new Set(state.products.map((p) => p.id));
            state.products.push(...products.filter((p) => !loadedIds.has(p.id)));
            state.page = page;
            state.hasMore = hasMore;
        },
        // Clears the list, so the next visit loads it again from page 1.
        resetproducts: () => initialState,
    },
});
export default productSlice.reducer;
export const { lazyloadproduct, resetproducts } = productSlice.actions;
