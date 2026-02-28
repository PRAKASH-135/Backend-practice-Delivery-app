const foodmodel = require("../models/food");
const storage = require("../src/services/storage_service");
const { v4:uuid } = require("uuid");


async function createfood(req,res)
{ 
    const  fileresultcheck = await storage.uploadFile(req.file.buffer,uuid())

   const foodata = await foodmodel.create({
    name:req.body.name,
    description:req.body.description,
    video:fileresultcheck.url,
    foodPartner : req.foodPartner._id,

   })
   res.status(200).json({
    message:"food created successfully",
    food:foodata
   })
}

async function getFoodItems(req,res)
{
   const fooditems = await foodmodel.find({})
      res.status(200).json({
         message : "food item fetched successfully",
         fooditems:fooditems
      })
   
}


module.exports = {createfood,getFoodItems};