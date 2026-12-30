// 143990 -> "1,43,990"
export const formatPrice = (price) => Number(price ?? 0).toLocaleString("en-IN");
