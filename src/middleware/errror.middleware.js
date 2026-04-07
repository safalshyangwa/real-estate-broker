import ApiError from '../utils/ApiError.js';

export const errorHandler = (err, req, res, next) => {
    // Log error in dev
    console.error(err);

    // If it's a custom ApiError
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors || null,
        });
    }

    // Default: Internal Server Error
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        errors: err.message || null,
    });
};


