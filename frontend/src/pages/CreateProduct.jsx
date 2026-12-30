import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asynccreateproduct } from "../store/actions/productActions";
const CreateProduct = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const CreateProductHandler = async (product) => {
        if (await dispatch(asynccreateproduct(product))) navigate("/");
    };
    return (
        <div className="mx-auto w-full max-w-2xl">
            <div className="mb-8">
                <span className="v-eyebrow">Admin</span>
                <h1 className="mt-1 text-display-lg text-ink">
                    New product.
                </h1>
                <p className="mt-2 text-body-md text-body">
                    Add an item to the catalogue. It goes live immediately.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(CreateProductHandler)}
                className="w-full rounded-lg bg-canvas p-6 shadow-l2 sm:p-8"
            >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label className="v-label" htmlFor="create-image">
                            Product image URL
                        </label>
                        <input
                            id="create-image"
                            {...register("image")}
                            className="v-input"
                            type="url"
                            placeholder="Product Image URL"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="v-label" htmlFor="create-title">
                            Title
                        </label>
                        <input
                            id="create-title"
                            {...register("title")}
                            className="v-input"
                            type="text"
                            placeholder="Product Title"
                        />
                    </div>

                    <div>
                        <label className="v-label" htmlFor="create-price">
                            Price
                        </label>
                        <input
                            id="create-price"
                            {...register("price")}
                            className="v-input"
                            type="number"
                            min="0"
                            step="any"
                            placeholder="0.00"
                        />
                    </div>

                    <div>
                        <label className="v-label" htmlFor="create-category">
                            Category
                        </label>
                        <input
                            id="create-category"
                            {...register("category")}
                            className="v-input"
                            type="text"
                            placeholder="Product Category"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="v-label" htmlFor="create-description">
                            Description
                        </label>
                        <textarea
                            id="create-description"
                            {...register("description")}
                            className="v-input"
                            type="text"
                            placeholder="Product Description Here..."
                        ></textarea>
                    </div>
                </div>

                <div className="mt-8 border-t border-hairline pt-6">
                    <button className="v-btn v-btn-primary">
                        Create Product
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateProduct;
