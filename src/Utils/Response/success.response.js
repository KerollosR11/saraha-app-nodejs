export const successResponse = ({
    res, 
    statusCode , 
    resMessage, 
    data = {}
})=>{
    return res.status(statusCode).json({message: resMessage, Data: data});
}