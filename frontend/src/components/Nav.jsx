import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
    isActive ? "v-nav-link v-nav-link-active" : "v-nav-link";

const Nav = () => {
    const { user } = useSelector((state) => state.userReducer);
    const cartCount = user?.cart?.length || 0;

    return (
        <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/85 backdrop-blur-md">
            <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center gap-3 px-4 sm:gap-4 sm:px-6">
                {/* Mark + wordmark */}
                <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
                    
                    <span className="text-body-md font-semibold tracking-[-0.6px] text-ink sm:text-body-lg">
                        CjayeTech
                    </span>
                </NavLink>

                <span
                    aria-hidden="true"
                    className="hidden h-5 w-px shrink-0 rotate-[18deg] bg-hairline sm:block"
                />

                {/* Primary link row */}
                <nav className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <NavLink className={linkClass} to="/">
                        Home
                    </NavLink>

                    {user ? (
                        <>
                            <NavLink className={linkClass} to="/settings">
                                User Settings
                            </NavLink>
                            {user?.isAdmin && (
                                <NavLink
                                    className={linkClass}
                                    to="/create-product"
                                >
                                    Create Product
                                </NavLink>
                            )}
                        </>
                    ) : null}

                    <NavLink className={linkClass} to="/about">
                        About
                    </NavLink>
                </nav>

                {/* CTA cluster */}
                <div className="flex shrink-0 items-center gap-2">
                    {user ? (
                        <NavLink
                            to="/cart"
                            aria-label="Carts"
                            className={({ isActive }) =>
                                `v-btn v-btn-sm ${
                                    isActive
                                        ? "v-btn-primary"
                                        : "v-btn-secondary"
                                }`
                            }
                        >
                            <i className="ri-shopping-bag-line text-[15px]" />
                            <span className="hidden sm:inline">Carts</span>
                            {cartCount > 0 && (
                                <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-canvas-soft-2 px-1 text-[11px] leading-none font-medium text-ink">
                                    {cartCount}
                                </span>
                            )}
                        </NavLink>
                    ) : (
                        <NavLink
                            to="/signin"
                            className="v-btn v-btn-sm v-btn-primary"
                        >
                            Signin
                        </NavLink>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Nav;
