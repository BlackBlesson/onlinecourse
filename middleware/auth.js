const jwt= require('jsonwebtoken');

const auth=(req,res,next)=>{
    const token=req.header.authorization?.split(" ")[1];
    if(!token){
        res.status(401).json({message:'Token not provided'});
    }
    try{
        req.user=jwt.verify(token,process.env.JWT_SECRET_KEY);
        next()
    }catch(err){
        res.status(401).json({message:'Invalid Token'});
    }
}

module.exports=auth;