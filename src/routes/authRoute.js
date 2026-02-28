const express = require("express");
const authController = require("../../controllers/authController")

const route = express.Router();

route.post("/user/register",authController.register)
route.post("/user/login",authController.login)
route.get("/user/logout",authController.logout)

route.post("/partner/register",authController.partnerregister)
route.post("/partner/login",authController.partnerlogin)
route.get("/partner/logout",authController.partnerlogout)

module.exports = route;