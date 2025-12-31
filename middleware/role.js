
const roleMiddleware=(role)=>(req,res,next)=>{
    if(req.user.role!==role){
        res.status(403).json({message:'Access denied'});
    }
}
module.exports=roleMiddleware;