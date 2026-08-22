import { lazy, Suspense } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import LoadingProduct from "../components/LoadingProduct";
import useInfinite from "../utils/useInfinite";
const ProductTemplate = lazy(() => import("../components/ProductTemplate"));

const Products = () => {
    const { products, hasMore, fetchlazyProducts } = useInfinite();

    return (
        <div>
            {/* Hero band — the mesh gradient is the whole decorative system */}
            <section className="relative isolate overflow-hidden rounded-lg bg-canvas px-6 py-16 shadow-l2 sm:px-12 sm:py-20">
                <div
                    aria-hidden="true"
                    className="v-mesh pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[70%] opacity-70"
                />
                <div className="mx-auto max-w-2xl text-center">
                    <span className="v-badge">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-link" />
                        Free shipping on every order
                    </span>
                    <h1 className="mt-5 text-[36px] leading-[38px] tracking-[-1.8px] text-ink sm:text-display-xl">
                        Everything you need, in one place.
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-body-lg text-body">
                        A curated catalogue of essentials. Browse the full
                        collection below and add anything to your cart in a
                        single click.
                    </p>
                </div>
            </section>

            <div className="mt-12 mb-5 flex items-end justify-between gap-4">
                <div>
                    <span className="v-eyebrow">Catalogue</span>
                    <h2 className="mt-1 text-display-md text-ink">
                        All products.
                    </h2>
                </div>
                <span className="v-badge">{products.length} loaded</span>
            </div>

            <InfiniteScroll
                dataLength={products.length}
                next={fetchlazyProducts}
                hasMore={hasMore}
                loader={
                    <div className="grid grid-cols-1 gap-5 pt-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        <LoadingProduct />
                        <LoadingProduct />
                        <LoadingProduct />
                        <LoadingProduct />
                    </div>
                }
                endMessage={
                    <p className="pt-10 text-center text-body-sm text-mute">
                        You&rsquo;ve reached the end of the catalogue.
                    </p>
                }
                style={{ overflow: "visible" }}
            >
                <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((p, i) => (
                        <Suspense key={p.id} fallback={<LoadingProduct />}>
                            <ProductTemplate p={p} />
                        </Suspense>
                    ))}
                </div>
            </InfiniteScroll>
        </div>
    );
};

export default Products;
