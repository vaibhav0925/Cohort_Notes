const express = require("express");
const app = express();
const bcrypt = require("bcrypt")
const JWT = require("jsonwebtoken");
const jwt_secret = "vaibhavlovetoeatcholebhatule";
const {UserModel, TodoModel } = require("./db");
const { default: mongoose } = require("mongoose");
const {z} = require("zod");


mongoose.connect("mongodb+srv://veenashukla646:SU2P2Q7QLXS9BMr4@cluster0.g5prjcx.mongodb.net/todo-vaibhav-0001");


app.use(express.json());



app.post("/signup", async function(req, res) {
    const requiredBody = z.object({
        email: z.string().min(5).max(100).email(),
        password: z.string().min(8).max(50),
        name: z.string().min(3).max(80)
    })
    /*
    const parseData = requiredBody.parse(req.body);
    */
    const parseDataWithSuccess = requiredBody.safeParse(req.body)
    
    if(!parseDataWithSuccess) {
        res.json({
            message: "Incorrect format",
            error: parseDataWithSuccess.error
        })
        return
    }

    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;

    let errorThron = true
    try {
        const hashedPassword = await bcrypt.hash(password, 5)
        console.log(hashedPassword);

        await UserModel.create({
            email: email,
            password: hashedPassword,
            name: name
        })

       // throw new error("User already exist")
    
    }catch(e){
        console.log("User already exist")
        errorThron = false
    }

    if(!errorThron) {
        res.json({
        message: "You are logged In"
        })
    }
    
}); 

app.post("/signin", async function(req, res){
    const email = req.body.email;
    const password = req.body.password;

    const response = await UserModel.findOne({
        email: email
    })

    if(!response){
        res.status(403).json({
            "message": "User already exist in our database"
        })
        return
    }


    const passwordMatch = await bcrypt.compare(password, response.password)

    if(passwordMatch) {
        const token = JWT.sign({
            id: response._id.toString()
        }, jwt_secret)
        res.json({
            token: token
        });
    } else{
        res.status(403).send({
            msg: "Invalid Credentials"
        })
    }
});


app.post("/todo", auth, async function(req, res){
    const userId = req.userId;
    const tittle = req.body.tittle;
    const done = req.body.done;

    await TodoModel.create({
        tittle,
        userId,
        done
    })

    res.json({
        msg: "To do Created"
    })
});


app.get("/todo", auth, async function(req, res){
    const userId = req.id;

    const todos = await TodoModel.find({
        userId : userId
    })


    res.json({
        todos: todos
    })
});


function auth(req, res, next){
    const token = req.headers.token;

    const decodedData = JWT.verify(token, jwt_secret);

    if(decodedData) {
        req.userId = decodedData.id;
        next();
    } else{
        res.status(403).send({
            msg: "Incorrect Credentials"
        })
    }
}


app.listen(3000);