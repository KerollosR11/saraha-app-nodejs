import connectDB from "./DB/connection.js";
import { authRouter, messageRouter, userRouter } from "./Modules/index.js";
import { globalErrorHandler, NotFoundException } from "./Utils/Response/error.response.js";

const bootstrap = async (app, express)=>{

    app.use(express.json());

    await connectDB();

    app.use("/api/v1/auth", authRouter);
    app.use("/api/v1/message", messageRouter);
    app.use("/api/v1/user", userRouter);


    app.all("/*dummy", (req, res)=>{
        // return res.status(404).json({message: "Error, Page Not Found"})
        NotFoundException("Error, Page Not Found");
    });

    app.use(globalErrorHandler);

};

export default bootstrap;