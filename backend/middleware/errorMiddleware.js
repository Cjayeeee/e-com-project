import { httpError } from "./httpError.js";

export const notFound = (req, res, next) =>
    next(httpError(404, `Route not found: ${req.method} ${req.path}`));

// Every error in the app ends up here. Express 5 also sends errors from
// async route handlers here, so controllers don't need try/catch.
export const errorHandler = (err, req, res, next) => {
    if (res.headersSent) return next(err);

    let status = err.status || 500;
    let message = err.message;

    if (err.name === "ValidationError") {
        status = 400;
        message = Object.values(err.errors)
            .map((e) => (e.name === "CastError" ? `${e.path} is not valid` : e.message))
            .join(". ");
    } else if (err.name === "CastError") {
        status = 400;
        message = `${err.path} is not valid`;
    } else if (err.code === 11000) {
        // MongoDB's code for a duplicate value in a unique field
        status = 409;
        message = "This email is already registered";
    }

    if (status >= 500) {
        console.error(err);
        message = "Something went wrong on the server";
    }

    res.status(status).json({ message });
};
