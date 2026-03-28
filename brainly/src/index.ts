import express from 'express';
import { UserModel } from './db.js';
import { ContentModel } from './db.js';
import jwt from "jsonwebtoken";
import { JWT_SECRET } from './config.js';
import { handleUser, type AuthReq } from './middleware.js';

const app = express()

const router = express.Router()


app.use(express.json())

app.use("/api/v1", router);


router.post("/register", async (req, res)=>{


    const username = req.body.username;
    const password = req.body.password;
    try {

        await UserModel.insertOne({ username: username, password: password });

        return res.status(201).json({ message: "User register success" });


    }
    catch(e) {
        return res.status(411).json({message : `${e}`})

    }
})


router.post("/signin", async (req, res)=>{

    const username = req.body.username;
    const password = req.body.password;

    const user = await UserModel.findOne({username : username, password : password});


    if(user) {

        const token = jwt.sign({id : user._id}, JWT_SECRET);

        res.status(200).json({token : token});
    }
    else{
        res.status(403).json({message: "Inavlid Credentials"});
    }

});

router.post("/content",  handleUser, async (req : AuthReq, res)=> {

    const title = req.body.title;
    const link = req.body.link;


    try{
        await ContentModel.insertOne({ title: title, link: link, userId: req.userId })

    }
    catch (e) {
        return res.status(403).json({message : `Error encountered ${e}`})
    }

});

app.listen(3000, ()=> {
    console.log("Server listening on 3000")
})