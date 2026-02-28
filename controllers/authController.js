const userModel = require("../models/user");
const foodpartnermodel = require("../models/foodpartner")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// userAuthControllers
async function register(req, res) {
    console.log('REGISTER payload:', req.body);
    const { email, password } = req.body;
    const fullname = req.body.fullname || req.body.name;

    const isuseralreadyexist = await userModel.findOne({
        email,
    })

    if (isuseralreadyexist) {
        return res.status(409).json({
            message: `user already exists for email: ${email}`
        })
    }
    
    const hashpassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullname,
        email,
        password: hashpassword
    })

    const token = jwt.sign({
        id: user._id
    }, process.env.jwt)

    res.cookie("token", token);

    res.status(200).json({
        message: "user is created",
        user: {
            id: user._id,
            fullname: user.fullname,
            email: user.email,

        }
    })
}

async function login(req,res)
{
    const {email,password} = req.body;
     
    const user = await userModel.findOne({
        email
    })

    if(!user)
    {
        return res.status(401).json({
            message : "user not found"
        })
    }

    const validpassword = await bcrypt.compare(password , user.password);

    if(!validpassword)
    {
        return res.status(401).json({
            message : "password incorrect"
        })
    }

    const token = jwt.sign({
        id : user._id,
    },process.env.jwt)

    res.cookie("token",token);

    res.status(200).json({
        message : "user successfully logined",
        user:{
            id : user._id,
            fullname : user.fullname,
            email : user.email,

        }
    })

    

}

async function logout(req,res)
{
    res.clearCookie("token");
   res.status(200).json({
    message : "user logout successfully"
   })
}

// foodAuthControllers
async function partnerregister(req,res)
{
    const{fullname,email,password} = req.body;

    const ispartnerregistered = await foodpartnermodel.findOne({
        email
    })

    if(ispartnerregistered)
    {
        return res.status(409).json({
            message : "partner already exisits"
        })
    }

    const hashpassword = await bcrypt.hash(password,10);

    const partner = await foodpartnermodel.create({
        fullname,email,password:hashpassword
    })

    const token = jwt.sign({
        id : partner._id,
    },process.env.jwt)

    res.cookie("token",token);

    res.status(200).json({
        message : "foodpartner registered successfully",
       partner:{
            id : partner._id,
            fullname:partner.fullname,
            email:partner.email
        }
    })

}

async function partnerlogin(req,res)
{
    const{email,password} = req.body;
     
    const partner = await foodpartnermodel.findOne({
        email
    })

    if(!partner)
    {
        return res.status(401).json({
            message : "food partner not exists"
        })
    }

    const validpassword = await bcrypt.compare(password, partner.password);

    if(!validpassword)
    {
        return res.status(401).json({
            message : "invalid user id and password"
        })
    }

    const token = jwt.sign({
        id : partner._id,
    },process.env.jwt);

    res.cookie("token",token);

    res.status(200).json({
        message:"partner logined successfully",
        partner:
        {
            id : partner._id,
            fullname:partner.fullname,
            email:partner.email,
        }
    })




}

async function partnerlogout(req,res)
{
    res.clearCookie("token");
    res.status(200).json({
        message:"partner successfully logout"
    })
}


module.exports = { register,login,logout,partnerregister,partnerlogin,partnerlogout};