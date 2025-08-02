const express = require("express");
const router = express.Router();
const {createUser , listUser , updateUser , deleteuser} = require("../controllers/UserController.js")

router.get("/" , (req,res)=>{
    res.send("Welcome to the User Management System API");
})


router.post("/add-user",createUser)

router.get("/list-user",listUser)

router.put("/update-user/:id",updateUser)

router.delete("/delete-user/:id",deleteuser);

module.exports = router;