const usermodel = require("../models/user");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const sinup = async (req, res) => {
   try{
    const {username, email, password} = req.body;
    const user = await usermodel.findOne({$or: [{username}, {email}]});
    if(user){
        return res.status(400).send({message: 'Username or Email already exists'});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new usermodel({username, email, password: hashedPassword});
    await newUser.save();
    res.status(201).send({message: 'User registered successfully'});
   } catch (error) {
         res.status(500).send({message: 'Internal Server Error'});
    }
};

const login = async (req, res) => {
    try{
     const {email, password} = req.body;
     
     if (!email || !password) {
         return res.status(400).send({message: 'Email and password are required'});
     }
     
     const user = await usermodel.findOne({email});
     const errormsg = 'Email or Password does not match';
     
     if(!user){
         return res.status(400).send({message: errormsg});
     }
     
     const ispasswordvalid = await bcrypt.compare(password, user.password);
     if(!ispasswordvalid){
         return res.status(400).send({message: errormsg});
     }
     
     const token = jwt.sign(
         {email: user.email, id: user._id},
         process.env.JWT_SECRET,
         {expiresIn: '1h'}
     );
     res.status(200).send({message: 'Login Successful', token: token, username: user.username, email: user.email});
    } catch (error) {
          res.status(500).send({message: 'Internal Server Error'});
     }
};

module.exports = {
    sinup,
    login
};