import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asyncupdateuser } from "../store/actions/userActions";

const Cart = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.userReducer);

    const IncreaseQuantity = (index) => {
        const copyUser = { ...user, cart: [...user.cart] };
        copyUser.cart[index] = {
            ...copyUser.cart[index],
            quantity: copyUser.cart[index].quantity + 1,
        };
        dispatch(asyncupdateuser(user.id, copyUser));
    };

    const DecreaseQuantity = (index) => {
        const copyUser = { ...user, cart: [...user.cart] };

        if (copyUser.cart[index].quantity == 1) {
            copyUser.cart.splice(index, 1);
        } else {
            copyUser.cart[index] = {
                ...copyUser.cart[index],
                quantity: copyUser.cart[index].quantity - 1,
            };
        }
        dispatch(asyncupdateuser(user.id, copyUser));
    };

    // Display-only totals derived from the cart already in state.
    // Prices arrive as locale-formatted strings ("1,43,990"), so strip
    // separators before adding them up.
    const toAmount = (v) => {
        const n = Number(String(v ?? "").replace(/[^0-9.]/g, ""));
        return Number.isFinite(n) ? n : 0;
    };
    const itemCount = user.cart.reduce((ac, cv) => ac + cv.quantity, 0);
    const subtotal = user.cart.reduce(
        (ac, cv) => ac + toAmount(cv.product.price) * cv.quantity,
        0
    );

    return (
        <div>
            <div className="mb-6">
                <span className="v-eyebrow">Cart</span>
                <h1 className="mt-1 text-display-lg text-ink">Your cart.</h1>
            </div>

            {user.cart.length === 0 ? (
                <div className="flex flex-col items-center rounded-lg bg-canvas-soft px-6 py-16 text-center shadow-l1">
                    <span
                        aria-hidden="true"
                        className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-canvas shadow-l2"
                    >
                        <i className="ri-shopping-bag-line text-[20px] text-mute" />
                    </span>
                    <h2 className="text-display-sm text-ink">
                        Your cart is empty.
                    </h2>
                    <p className="mt-2 max-w-sm text-body-md text-body">
                        Browse the catalogue and add something you like.
                    </p>
                    <Link to="/" className="v-btn v-btn-primary mt-6">
                        Browse products
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
                    {/* Line items */}
                    <div className="overflow-hidden rounded-lg bg-canvas shadow-l1">
                        {user.cart.map((ci, i) => {
                            return (
                                <div
                                    className="flex items-center gap-4 border-b border-hairline p-4 last:border-b-0 sm:gap-5 sm:p-5"
                                    key={i}
                                >
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-canvas-soft-2 p-2 sm:h-24 sm:w-24">
                                        <img
                                            className="max-h-full max-w-full object-contain"
                                            src={ci.product.image}
                                            alt=""
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        {ci.product.category && (
                                            <span className="v-eyebrow v-clamp-1">
                                                {ci.product.category}
                                            </span>
                                        )}
                                        <h2 className="v-clamp-2 mt-1 text-body-md font-medium tracking-[-0.32px] text-ink">
                                            {ci.product.title}
                                        </h2>
                                        <h3 className="mt-1 text-body-sm tabular-nums text-body">
                                            ₹ {ci.product.price}
                                        </h3>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-1 rounded-sm bg-canvas-soft p-1 shadow-l1">
                                        <button
                                            onClick={() => DecreaseQuantity(i)}
                                            aria-label="Decrease quantity"
                                            className="v-icon-btn"
                                        >
                                            &minus;
                                        </button>
                                        <span className="w-7 text-center text-body-sm tabular-nums font-medium text-ink">
                                            {ci.quantity}
                                        </span>
                                        <button
                                            onClick={() => IncreaseQuantity(i)}
                                            aria-label="Increase quantity"
                                            className="v-icon-btn"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Summary */}
                    <aside className="rounded-lg bg-canvas p-6 shadow-l2 lg:sticky lg:top-24">
                        <span className="v-eyebrow">Summary</span>
                        <h2 className="mt-1 text-display-sm text-ink">
                            Order total.
                        </h2>

                        <div className="my-5 h-px w-full bg-hairline" />

                        <dl className="flex flex-col gap-3 text-body-sm">
                            <div className="flex items-center justify-between">
                                <dt className="text-body">Items</dt>
                                <dd className="tabular-nums text-ink">
                                    {itemCount}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-body">Shipping</dt>
                                <dd className="text-ink">Free</dd>
                            </div>
                        </dl>

                        <div className="my-5 h-px w-full bg-hairline" />

                        <div className="flex items-baseline justify-between">
                            <span className="text-body-sm text-body">
                                Subtotal
                            </span>
                            <span className="text-display-md tabular-nums text-ink">
                                ₹ {subtotal.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <p className="mt-4 text-caption text-mute">
                            Taxes calculated at checkout.
                        </p>
                    </aside>
                </div>
            )}
        </div>
    );
};

export default Cart;
