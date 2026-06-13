export const errorResponse = ({
    message = "Error", // string || Error message.message
    statusCode = 400, 
    extra = undefined 
})=>{

    const error = new Error(
        typeof message === "string"? message : message?.message
    );

    error.statusCode = statusCode;
    error.extra = extra;
    throw error;
};

export const BadRequestException = (message = "BadRequestException", extra = undefined)=>{
    return errorResponse({message,statusCode:400, extra});
};

export const ConflictException = (message = "ConflictException", extra = undefined)=>{
    return errorResponse({message,statusCode:409, extra});
};

export const NotFoundException = (message = "NotFoundException", extra = undefined)=>{
    return errorResponse({message,statusCode:404, extra});
};

export const UnauthorizedException = (message = "UnauthorizedException", extra = undefined)=>{
    return errorResponse({message,statusCode:401, extra});
};

export const ForbiddenException = (message = "ForbiddenException", extra = undefined)=>{
    return errorResponse({message,statusCode:403, extra});
}

export const TooManyRequestsException = (message = "TooManyRequestsException", extra = undefined)=>{
    return errorResponse({message,statusCode:429, extra});
}




export const globalErrorHandler = (err, req, res, next)=>{
    const status = err.status ?? 500;
    return res.status(status).json({message: err.message, stack: err.stack})
}