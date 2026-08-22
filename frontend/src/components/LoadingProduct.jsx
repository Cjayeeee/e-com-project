const LoadingProduct = () => {
    return (
        <div
            role="status"
            aria-label="Loading..."
            className="flex h-full flex-col overflow-hidden rounded-md bg-canvas shadow-l1"
        >
            <div className="v-skeleton aspect-[4/3] w-full" />

            <div className="flex flex-1 flex-col gap-2.5 p-4">
                <div className="v-skeleton h-3 w-20 rounded-xs" />
                <div className="v-skeleton h-4 w-4/5 rounded-xs" />
                <div className="v-skeleton h-3 w-full rounded-xs" />
                <div className="v-skeleton h-3 w-11/12 rounded-xs" />
                <div className="v-skeleton mt-auto h-6 w-24 rounded-xs" />
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-hairline p-3">
                <div className="v-skeleton h-8 w-24 rounded-sm" />
                <div className="v-skeleton h-8 w-28 rounded-sm" />
            </div>
        </div>
    );
};

export default LoadingProduct;
