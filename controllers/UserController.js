const userModel = require("../model/usermodel.js");

exports.createUser = async (req, res) => {
  try {
    const userdata = req.body;
    if (!userdata.name || !userdata.age) {
      return res.json({ message: "enter valid details" });
    }
    await userModel.collection.insertOne(userdata);
    return res.json({ message: " data added successfully" });
  } catch (e) {
    return res.json({ message: ERROR });
  }
};

exports.listUser = async (req, res) => {
  try {
    const user = await userModel.find();
    return res.json(user);
  } catch (e) {
    return res.json({ mmessage: Error });
  }
};

exports.updateUser = async (req,res)=>{
   try{
      const {id} = req.params;
   const updateddata = req.body;
   if(!id || !updateddata.name || !updateddata.age ){
      res.json({message:"enter a valid id"});
      return;
   }
   await userModel.findByIdAndUpdate(id,updateddata);
   return res.status(200).json({message:"updated  successfully"})
   }catch(e){
      return res.json({message:Error});
   }
}


exports.deleteuser = async (req,res)=>{
   try{
         const {id} = req.params;
         if(!id){
            return res.json({message:"enter valid id"})
         }

        const deletedUser = await userModel.findByIdAndDelete(id);
      if (!deletedUser) {
         return res.status(404).json({ message: "User not found" });
      }
         return res.json({message:"user deleted"});
   }catch(e){
      return res.json({message:ERROR})
   }
}