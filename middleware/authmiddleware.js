const foodpartnermodel = require("../models/foodpartner");
const usermodel = require("../models/user");
const jwt = require("jsonwebtoken");

async function authfoodmiddleware (req,res,next)
{
    const token = req.cookies.token;

    if(!token)
    {
        return res.status(401).json({
            message:"u need to login first"
        })
    }

    try
    {
         const decode = jwt.verify(token,process.env.jwt);

         const foodPartner = await foodpartnermodel.findById(decode.id);

         req.foodPartner = foodPartner

         next()
    }
    catch(err)
    {
        return res.status(401).json({
            message : "invalid token"
        })

    }
}

async function authusermiddleware(req,res,next)
{
    const token = req.cookies.token;

    if(!token)
    {
        return res.status(401).json({
            message:"you should login first"
        })
    }

    try
    {
        const decode = jwt.verify(token,process.env.jwt);

        const user = await usermodel.findById(decode.id);

        req.user = user;
        next();
    }
    catch(err)
    {
        return res.status(401).json({
            message:"invalid msg"
        })
    }
}


module.exports = {authfoodmiddleware,authusermiddleware};