// Usage: throw httpError(404, "Product not found")
export const httpError = (status, message) =>
    Object.assign(new Error(message), { status });
