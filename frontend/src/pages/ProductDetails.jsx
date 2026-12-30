import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios, { getErrorMessage } from "../api/config";
import {
    asyncdeleteproduct,
    asyncupdateproduct,
} from "../store/actions/productActions";
import { formatPrice } from "../utils/formatPrice";
import useAddToCart from "../utils/useAddToCart";
import PageNotFound from "./PageNotFound";

const ProductDetails = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useSelector((state) => state.userReducer);
    const { addToCart, adding } = useAddToCart();

    // Get the product from the API, so this page also works after a refresh
    // or from a shared link.
    const [product, setProduct] = useState(null);
    const [notFound, setNotFound] = useState(false);
    useEffect(() => {
        axios
            .get(`/products/${id}`)
            .then(({ data }) => setProduct(data))
            .catch((error) => {
                // 400 = not a valid id, 404 = no such product
                if ([400, 404].includes(error.response?.status)) setNotFound(true);
                else toast.error(getErrorMessage(error));
            });
    }, [id]);

    const { register, handleSubmit } = useForm({
        // "values" fills the form again when the product arrives.
        values: {
            image: product?.image,
            title: product?.title,
            price: product?.price,
            category: product?.category,
            description: product?.description,
        },
    });

    const UpdateProductHandler = async (updatedProduct) => {
        const saved = await dispatch(asyncupdateproduct(id, updatedProduct));
        if (saved) setProduct(saved);
    };
    const DeleteHandler = async () => {
        if (!window.confirm("Delete this product?")) return;
        if (await dispatch(asyncdeleteproduct(id))) navigate("/");
    };

    if (notFound) return <PageNotFound />;
    if (!product) return null;

    return (
        <div className="w-full">
            {/* Product panel */}
            <div
                key={product?.id}
                className="grid w-full grid-cols-1 gap-8 overflow-hidden rounded-lg bg-canvas p-6 shadow-l2 lg:grid-cols-2 lg:gap-12 lg:p-10"
            >
                <div className="flex aspect-square w-full items-center justify-center rounded-md bg-canvas-soft-2 p-8">
                    <img
                        className="max-h-full max-w-full object-contain"
                        src={product?.image}
                        alt=""
                    />
                </div>

                <div className="flex flex-col justify-center">
                    {product?.category && (
                        <span className="v-eyebrow">{product?.category}</span>
                    )}

                    <h1 className="mt-3 text-[28px] leading-[34px] tracking-[-1.12px] text-ink sm:text-display-lg">
                        {product?.title}
                    </h1>

                    <p className="mt-3 text-display-lg tabular-nums text-ink">
                        ₹ {formatPrice(product.price)}
                    </p>

                    <div className="my-6 h-px w-full bg-hairline" />

                    <p className="text-body-md text-body">
                        {product?.description}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => addToCart(product.id)}
                            disabled={adding}
                            className="v-btn v-btn-lg v-btn-primary"
                        >
                            Add to cart
                        </button>
                        <span className="v-badge">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-link" />
                            In stock
                        </span>
                    </div>
                </div>
            </div>

            {/*  */}
            {user?.isAdmin && (
                <form
                    onSubmit={handleSubmit(UpdateProductHandler)}
                    className="mt-8 w-full rounded-lg bg-canvas p-6 shadow-l2 sm:p-8"
                >
                    <span className="v-eyebrow">Admin</span>
                    <h2 className="mt-1 text-display-sm text-ink">
                        Edit this product.
                    </h2>
                    <p className="mt-1 text-body-sm text-body">
                        Changes are saved to the catalogue immediately.
                    </p>

                    <div className="my-6 h-px w-full bg-hairline" />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className="v-label" htmlFor="edit-image">
                                Product image URL
                            </label>
                            <input
                                id="edit-image"
                                {...register("image")}
                                className="v-input"
                                type="url"
                                placeholder="Product Image URL"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="v-label" htmlFor="edit-title">
                                Title
                            </label>
                            <input
                                id="edit-title"
                                {...register("title")}
                                className="v-input"
                                type="text"
                                placeholder="Product Title"
                            />
                        </div>

                        <div>
                            <label className="v-label" htmlFor="edit-price">
                                Price
                            </label>
                            <input
                                id="edit-price"
                                {...register("price")}
                                className="v-input"
                                type="number"
                                min="0"
                                step="any"
                                placeholder="0.00"
                            />
                        </div>

                        <div>
                            <label className="v-label" htmlFor="edit-category">
                                Category
                            </label>
                            <input
                                id="edit-category"
                                {...register("category")}
                                className="v-input"
                                type="text"
                                placeholder="Product Category"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label
                                className="v-label"
                                htmlFor="edit-description"
                            >
                                Description
                            </label>
                            <textarea
                                id="edit-description"
                                {...register("description")}
                                className="v-input"
                                type="text"
                                placeholder="Product Description Here..."
                            ></textarea>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
                        <button className="v-btn v-btn-primary">
                            Update Product
                        </button>
                        <button
                            onClick={DeleteHandler}
                            type="button"
                            className="v-btn v-btn-ghost-danger"
                        >
                            Delete Product
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default ProductDetails;
