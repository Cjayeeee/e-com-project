import { Link } from "react-router-dom";

const PageNotFound = () => {
    return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <div className="flex w-full max-w-lg flex-col items-center rounded-lg bg-canvas-soft px-6 py-16 text-center shadow-l1">
                <span className="v-eyebrow">Error 404</span>
                <h1 className="mt-3 text-display-lg text-ink">
                    This page could not be found.
                </h1>
                <p className="mt-3 max-w-sm text-body-md text-body">
                    The link may be broken, or the page may have been moved.
                </p>
                <Link to="/" className="v-btn v-btn-primary mt-8">
                    Back to products
                </Link>
            </div>
        </div>
    );
};

export default PageNotFound;
