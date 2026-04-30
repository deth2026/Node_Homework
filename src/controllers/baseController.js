export class BaseController{
    success( res,statusCode=200,message,data=null){
        return res.status(statusCode).json({
            success:true,
            message,
            data,

        })
    }
    error(res,statusCode,message){
        return res.status(statusCode).json({
            success:false,
            message:message,
        })

    }
}