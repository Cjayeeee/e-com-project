import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asyncupdateuser } from "../store/actions/userActions";

const ProductTemplate = ({ p }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.userReducer);
    const AddtoCartHandler = () => {
        const copyUser = { ...user, cart: [...user.cart] };
        const index = user.cart.findIndex((ci) => ci.product.id == p.id);
        if (index == -1) {
            copyUser.cart.push({ product: p, quantity: 1 });
        } else {
            copyUser.cart[index] = {
                ...copyUser.cart[index],
                quantity: copyUser.cart[index].quantity + 1,
            };
        }
        dispatch(asyncupdateuser(user.id, copyUser));
    };

    return (
        <article
            key={p.id}
            className="group flex h-full flex-col overflow-hidden rounded-md bg-canvas shadow-l1 transition-shadow duration-200 hover:shadow-l3"
        >
            {/* Thumbnail — 4:3 frame on the inset surface */}
            <Link
                to={`/update-product/${p.id}`}
                className="block aspect-[4/3] w-full bg-canvas-soft-2 p-6"
            >
                <img
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    src={p.image}
                    alt=""
                    loading="lazy"
                />
            </Link>

            <div className="flex flex-1 flex-col gap-2 p-4">
                {p.category && (
                    <span className="v-eyebrow v-clamp-1">{p.category}</span>
                )}

                <h3 className="v-clamp-2 text-body-md font-medium tracking-[-0.32px] text-ink">
                    {p.title}
                </h3>

                <p className="v-clamp-3 text-body-sm text-body">
                    {p.description}
                </p>

                <p className="mt-auto pt-3 text-display-sm text-ink">
                    ₹ {p.price}
                </p>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-hairline p-3">
                <Link
                    to={`/update-product/${p.id}`}
                    className="v-btn v-btn-sm v-btn-secondary"
                >
                    More Info
                </Link>
                <button
                    onClick={AddtoCartHandler}
                    className="v-btn v-btn-sm v-btn-primary"
                >
                    Add to cart
                </button>
            </div>
        </article>
    );
};

export default ProductTemplate;
