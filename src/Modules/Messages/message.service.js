export const home = (req, res)=>{
    return res.status(200).json({message: "Welcome from message router"});
};