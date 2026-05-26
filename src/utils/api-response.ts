import {Response} from 'express';

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
}

export const sendSuccess = <T>(
    res: Response,
    statusCode: number,
    message: string,
    data?: T,
) => {
    const payload: ApiResponse<T> = {
        success: true,
        message,
    };

    if (data !== undefined) {
        payload.data = data;
    }

    return res.status(statusCode).json(payload);
};

export const sendError = (
    res: Response,
    statusCode: number,
    message: string,
) => {
    const payload: ApiResponse<never> = {
        success: false,
        message,
    };

    return res.status(statusCode).json(payload);
};