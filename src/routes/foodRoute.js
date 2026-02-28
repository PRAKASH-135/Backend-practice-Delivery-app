const express = require("express");
const foodController = require("../../controllers/foodController");
const authMiddleware = require("../../middleware/authmiddleware");
const multer = require("multer");

const upload = multer({
    storage : multer.memoryStorage(),
})



const router = express.Router();

router.post("/",authMiddleware.authfoodmiddleware,upload.single("video"),foodController.createfood);
router.get("/",authMiddleware.authusermiddleware,foodController.getFoodItems);

module.exports = router;