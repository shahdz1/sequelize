import { NODE_ENV } from "../config.js";

export const globalErrorHandler = (err, req, res, next) => {
    let status = err.cause?.status;
    if (err.name.includes("Sequelize")) {
        status = 400
    }
    res.status(status || 500).json({
        message: err.message || "internal server error",
        status,
        error: NODE_ENV === "development" ? err : undefined,
        stack: NODE_ENV === "development" ? err.stack : undefined
    })
}