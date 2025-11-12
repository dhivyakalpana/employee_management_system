import express from "express"
import { body , validationResult } from "express-validator"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
const router = express.Router();
import User from "../models/User"

//register 
router.post ('/register' , 
    [ body('name').notEmpty(),
        body('email').isEmail(),
        body('password').isLength({ min : 6})
    ],

    async(req , res) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json ({ errors : errors.array()});
        }
        const { name , email , password ,role } = req.body;

        try {
            let user = await User.findOne ({ email });

            if(user) {
                return res.status(400).json({ msg : 'User already exists'});    
            }
            user = new User ({ name , email , password , role : role || 'user'});
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
            await user.save();


            const payload = { user : { id : user.id , role : user.role , name : user.name}};
            jwt.sign(payload, process.env.JWT_SECRET, { expiresIn : '8h'}, (err,token) => {
                if(err){
                    throw err;
                }
                res.json ({ token , user : { id : user.id , name : user.name , email : user.email , role : user.role}});

            })
           
        }
        catch(err){
            console.error(err);
            res.status(500).send('Server error');
        }
    }
);

//login
router.post ('/login' , [ body('email').isEmail() , body('password').exists()], async(req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({ errors : errors.array() });
    }

    const { email , password } = req.body;

    try {
        const user = await User.findOne ({ email });
        if(!user){
            return res.status(400).json({ msg : 'Invalid credentails'});
        }


        const isMatch = await bcrypt.compare(password , user.password);
        if(!isMatch){
            return res.status(400).json({ msg : 'Invalid credentails'});  
        }

        const payload = { user : { id: user.id , role : user.role , name : user.name}};
        jwt.sign(payload , process.env.JWT_SECRET, { expiresIn : '8h'}, (err,token) => {
            if(err){
                throw err;
            }
            res.json({ token , user : { id : user.id , name : user.name , email : user.email, role : user.role}});

        })
    }
    catch(err){
        console.error (err);
        res.status(500).send("server error");
    }
})

export default router;




